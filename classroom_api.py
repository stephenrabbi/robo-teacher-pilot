"""Browser API for the Robo-Teacher V2.5 classroom.

The browser receives a short-lived signed pseudonymous session. No Gemini key or
provider credential is ever exposed to JavaScript. The server reuses the same
Robo-Teacher tutoring engine used by the messaging channels.
"""
import base64
import binascii
import hashlib
import logging
import hmac
import os
import secrets
import time
from topic_video_context import video_question_reference
from collections import defaultdict, deque
from itertools import chain
from typing import Literal

from fastapi import APIRouter, BackgroundTasks, File, Form, HTTPException, Request, UploadFile
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field
from maths_mouth_cues import prepared_maths_narration
from curriculum import ALL_TOPICS, CLASS_TOPICS, CURRICULUM
from diagnostic import answer_diagnostic, change_diagnostic_language, next_diagnostic, start_diagnostic
from diagnostic_progress import save_diagnostic_result
from learner_codes import generate_codes, list_codes, replace_code, validate_code
from practice import answer_practice, change_practice_language, next_question, start_practice
from practice_progress import build_dashboard, build_teacher_dashboard, recommend_difficulty_for_topic, save_result
from misconceptions import classify_misconception

from tutor import (
    RATE_LIMIT_RESPONSE,
    TECHNICAL_FALLBACK_RESPONSE,
    MAX_AUDIO_BYTES,
    MAX_IMAGE_BYTES,
    SUPPORTED_AUDIO_MIME_TYPES,
    SUPPORTED_IMAGE_MIME_TYPES,
    get_tutor_audio_reply,
    get_tutor_image_reply,
    get_tutor_reply,
    generate_understanding_check,
    fallback_understanding_check,
    fallback_visual_aid,
    generate_visual_aid,
    select_lesson_media,
    stream_stable_tutor_speech,
    stream_tutor_speech,
    simplify_tutor_text,
    translate_tutor_steps,
    translate_tutor_text,
)

router = APIRouter(prefix="/api/classroom", tags=["classroom"])
_logger = logging.getLogger("robo_teacher.classroom")
_SESSION_TTL_SECONDS = 60 * 60 * 4
_RATE_WINDOW_SECONDS = 60
_RATE_MAX_REQUESTS = 12
_SESSION_KEY = os.getenv("CLASSROOM_SESSION_SECRET", "").encode() or secrets.token_bytes(32)
_request_times: dict[str, deque] = defaultdict(deque)
_classroom_profiles: dict[str, dict[str, str]] = {}
_understanding_checks: dict[str, dict] = {}
SupportedLanguage = Literal["English", "Yoruba", "Igbo", "Hausa"]


class VideoQuestionContext(BaseModel):
    model_config = {"extra": "forbid"}
    id: Literal["rounding-nearest-ten", "adding-unlike-fractions", "adding-directed-numbers"]
    time: float = Field(ge=0, le=3600, allow_inf_nan=False)


class ClassroomQuestion(BaseModel):
    message: str = Field(min_length=1, max_length=1200)
    session_token: str = Field(min_length=20, max_length=300)
    language: SupportedLanguage = "English"
    video_context: VideoQuestionContext | None = None


class ClassroomSessionRequest(BaseModel):
    learner_key: str | None = Field(default=None, min_length=32, max_length=64, pattern=r"^[a-f0-9]+$")
    learner_code: str = Field(default="", max_length=24, pattern=r"^(?:[A-Za-z0-9][A-Za-z0-9-]{3,23})?$")
    nickname: str = Field(default="Learner", min_length=2, max_length=30, pattern=r"^[^<>\r\n]+$")
    class_level: Literal["JSS1", "JSS2", "JSS3"] = "JSS2"


class ClassroomWhiteboard(BaseModel):
    image_data: str = Field(min_length=30, max_length=MAX_IMAGE_BYTES * 2)
    session_token: str = Field(min_length=20, max_length=300)
    caption: str = Field(default="", max_length=500)
    language: SupportedLanguage = "English"


class ClassroomSpeech(BaseModel):
    text: str = Field(min_length=1, max_length=6000)
    session_token: str = Field(min_length=20, max_length=300)
    language: SupportedLanguage = "English"
    voice_gender: Literal["female", "male"] = "female"
    pace: Literal["slower", "normal", "faster"] = "normal"
    mouth_cues: bool = False


class PracticeStart(BaseModel):
    session_token: str = Field(min_length=20, max_length=300)
    topic: str = Field(min_length=2, max_length=80)
    difficulty: Literal["Auto", "Easy", "Medium", "Challenge"] = "Auto"
    question_count: Literal[5, 10, 20] = 5
    class_level: Literal["JSS1", "JSS2", "JSS3"] = "JSS2"
    language: SupportedLanguage = "English"


class PracticeAnswer(BaseModel):
    session_token: str = Field(min_length=20, max_length=300)
    answer: str = Field(min_length=1, max_length=100)


class PracticeNext(BaseModel):
    session_token: str = Field(min_length=20, max_length=300)


class PracticeLanguage(PracticeNext):
    language: SupportedLanguage = "English"


class ClassroomTranslation(BaseModel):
    session_token: str = Field(min_length=20, max_length=300)
    text: str = Field(min_length=1, max_length=6000)
    language: SupportedLanguage
    steps: list[str] | None = Field(default=None, min_length=1, max_length=6)


class UnderstandingAnswer(BaseModel):
    session_token: str = Field(min_length=20, max_length=300)
    check_id: str = Field(min_length=16, max_length=64, pattern=r"^[a-f0-9]+$")
    choice_index: Literal[0, 1, 2]


class UnderstandingStart(ClassroomTranslation):
    previous_check_id: str | None = Field(default=None, min_length=16, max_length=64, pattern=r"^[a-f0-9]+$")


class DiagnosticStart(BaseModel):
    session_token: str = Field(min_length=20, max_length=300)
    class_level: Literal["JSS1", "JSS2", "JSS3"]
    term: Literal["First Term", "Second Term", "Third Term"]
    language: SupportedLanguage = "English"


class PracticeProgress(PracticeNext):
    class_level: Literal["JSS1", "JSS2", "JSS3"] = "JSS2"


class TeacherDashboardRequest(BaseModel):
    access_key: str = Field(min_length=16, max_length=200)
    class_level: Literal["JSS1", "JSS2", "JSS3"] = "JSS2"


class TeacherCodesRequest(TeacherDashboardRequest):
    action: Literal["list", "generate", "replace"] = "list"
    prefix: str = Field(default="ISE", min_length=2, max_length=8, pattern=r"^[A-Za-z0-9][A-Za-z0-9-]*$")
    count: int = Field(default=10, ge=1, le=100)
    learner_code: str = Field(default="", max_length=24, pattern=r"^(?:[A-Za-z0-9][A-Za-z0-9-]{3,23})?$")


def _sign(payload: str) -> str:
    return hmac.new(_SESSION_KEY, payload.encode(), hashlib.sha256).hexdigest()


def _verify_teacher(request: TeacherDashboardRequest) -> None:
    configured = os.getenv("TEACHER_DASHBOARD_KEY", "")
    if len(configured) < 16:
        raise HTTPException(status_code=503, detail="Teacher dashboard access is not configured")
    if not hmac.compare_digest(request.access_key, configured):
        raise HTTPException(status_code=403, detail="Incorrect teacher access key")


def _new_session(learner_key: str | None = None, learner_code: str = "") -> tuple[str, str]:
    learner_code = learner_code.strip().upper()
    if learner_code:
        student_id = f"WEB-{hmac.new(_SESSION_KEY, learner_code.encode(), hashlib.sha256).hexdigest()[:16]}"
    elif learner_key:
        student_id = f"WEB-{hashlib.sha256(learner_key.encode()).hexdigest()[:16]}"
    else:
        student_id = f"WEB-{secrets.token_hex(8)}"
    issued = str(int(time.time()))
    payload = f"{student_id}.{issued}"
    return student_id, f"{payload}.{_sign(payload)}"


def _verify_session(token: str) -> str:
    try:
        student_id, issued, signature = token.split(".", 2)
        issued_int = int(issued)
    except (ValueError, TypeError):
        raise HTTPException(status_code=401, detail="Invalid classroom session")
    payload = f"{student_id}.{issued}"
    if not hmac.compare_digest(signature, _sign(payload)):
        raise HTTPException(status_code=401, detail="Invalid classroom session")
    now = int(time.time())
    if issued_int > now + 60 or now - issued_int > _SESSION_TTL_SECONDS:
        raise HTTPException(status_code=401, detail="Classroom session expired")
    if not student_id.startswith("WEB-"):
        raise HTTPException(status_code=401, detail="Invalid classroom session")
    return student_id


def _enforce_rate_limit(student_id: str, scope: str = "tutor", max_requests: int = _RATE_MAX_REQUESTS) -> None:
    now = time.time()
    bucket = _request_times[f"{scope}:{student_id}"]
    while bucket and now - bucket[0] > _RATE_WINDOW_SECONDS:
        bucket.popleft()
    if len(bucket) >= max_requests:
        raise HTTPException(status_code=429, detail="Please wait a moment before asking another question")
    bucket.append(now)


@router.post("/session")
def create_classroom_session(request: ClassroomSessionRequest | None = None):
    learner_code = request.learner_code.strip().upper() if request else ""
    if request and learner_code and not validate_code(learner_code, request.class_level):
        raise HTTPException(status_code=403, detail="This learner code has been retired. Ask your teacher for the replacement code.")
    student_id, token = _new_session(request.learner_key if request else None, learner_code)
    profile = {
        "nickname": request.nickname if request else "Learner",
        "class_level": request.class_level if request else "JSS2",
        "learner_code": learner_code,
    }
    _classroom_profiles[student_id] = profile
    return {
        "session_token": token,
        "learner_id": student_id,
        **profile,
        "expires_in": _SESSION_TTL_SECONDS,
    }


@router.get("/practice/options")
def practice_options():
    return {
        "topics": list(ALL_TOPICS),
        "topics_by_class": {level: list(topics) for level, topics in CLASS_TOPICS.items()},
        "curriculum": {
            level: {term: list(topics) for term, topics in terms.items()}
            for level, terms in CURRICULUM.items()
        },
        "difficulties": ["Easy", "Medium", "Challenge"],
    }


@router.post("/practice/start")
def classroom_practice_start(selection: PracticeStart):
    student_id = _verify_session(selection.session_token)
    _enforce_rate_limit(student_id, "practice", 120)
    try:
        difficulty = selection.difficulty
        if difficulty == "Auto":
            difficulty = recommend_difficulty_for_topic(student_id, selection.class_level, selection.topic)
        result = start_practice(student_id, selection.topic, difficulty, selection.question_count, selection.class_level, selection.language)
        result["difficulty_was_automatic"] = selection.difficulty == "Auto"
        return result
    except ValueError as exc:
        raise HTTPException(status_code=422, detail="Choose a supported topic and difficulty") from exc


@router.post("/practice/answer")
def classroom_practice_answer(submission: PracticeAnswer, background_tasks: BackgroundTasks):
    student_id = _verify_session(submission.session_token)
    _enforce_rate_limit(student_id, "practice", 120)
    try:
        result = answer_practice(student_id, submission.answer)
        if result["completed"]:
            result["summary"]["learner_code"] = _classroom_profiles.get(student_id, {}).get("learner_code", "")
            background_tasks.add_task(save_result, student_id, result["summary"])
            result["progress_saving"] = True
        return result
    except LookupError as exc:
        raise HTTPException(status_code=404, detail="Start a practice session first") from exc
    except RuntimeError as exc:
        raise HTTPException(status_code=409, detail="Move to the next question before answering again") from exc


@router.post("/practice/next")
def classroom_practice_next(request: PracticeNext):
    student_id = _verify_session(request.session_token)
    _enforce_rate_limit(student_id, "practice", 120)
    try:
        return next_question(student_id)
    except LookupError as exc:
        raise HTTPException(status_code=404, detail="Start a practice session first") from exc
    except RuntimeError as exc:
        raise HTTPException(status_code=409, detail="Answer the current question first") from exc


@router.post("/practice/language")
def classroom_practice_language(request: PracticeLanguage):
    student_id = _verify_session(request.session_token)
    _enforce_rate_limit(student_id, "practice", 120)
    try:
        return change_practice_language(student_id, request.language)
    except LookupError as exc:
        raise HTTPException(status_code=404, detail="Start a practice session first") from exc


@router.post("/practice/progress")
def classroom_practice_progress(request: PracticeProgress):
    student_id = _verify_session(request.session_token)
    _enforce_rate_limit(student_id, "practice-progress", 30)
    return build_dashboard(student_id, request.class_level)


@router.post("/diagnostic/start")
def classroom_diagnostic_start(request: DiagnosticStart):
    student_id = _verify_session(request.session_token);_enforce_rate_limit(student_id, "diagnostic", 120)
    try: return start_diagnostic(student_id, request.class_level, request.term, request.language)
    except (ValueError, RuntimeError) as exc: raise HTTPException(status_code=422, detail="Unable to prepare that diagnostic") from exc


@router.post("/diagnostic/answer")
def classroom_diagnostic_answer(request: PracticeAnswer, background_tasks: BackgroundTasks):
    student_id = _verify_session(request.session_token);_enforce_rate_limit(student_id, "diagnostic", 120)
    try:
        result=answer_diagnostic(student_id, request.answer)
        if result["completed"]: background_tasks.add_task(save_diagnostic_result,student_id,result["summary"]);result["diagnostic_saving"]=True
        return result
    except LookupError as exc: raise HTTPException(status_code=404, detail="Start a diagnostic first") from exc
    except RuntimeError as exc: raise HTTPException(status_code=409, detail="Move to the next diagnostic question") from exc


@router.post("/diagnostic/next")
def classroom_diagnostic_next(request: PracticeNext):
    student_id = _verify_session(request.session_token);_enforce_rate_limit(student_id, "diagnostic", 120)
    try: return next_diagnostic(student_id)
    except LookupError as exc: raise HTTPException(status_code=404, detail="Start a diagnostic first") from exc
    except RuntimeError as exc: raise HTTPException(status_code=409, detail="Answer the current diagnostic question") from exc


@router.post("/diagnostic/language")
def classroom_diagnostic_language(request: PracticeLanguage):
    student_id = _verify_session(request.session_token);_enforce_rate_limit(student_id, "diagnostic", 120)
    try: return change_diagnostic_language(student_id, request.language)
    except LookupError as exc: raise HTTPException(status_code=404, detail="Start a diagnostic first") from exc


@router.post("/teacher/dashboard")
def classroom_teacher_dashboard(request: TeacherDashboardRequest):
    _verify_teacher(request)
    dashboard = build_teacher_dashboard(request.class_level)
    registered, registry_synced = list_codes(request.class_level)
    statuses = {item["code"]: item["status"] for item in registered}
    performance = {item["learner_code"]: item for item in dashboard["learner_rows"]}
    for row in dashboard["learner_rows"]:
        row["status"] = statuses.get(row["learner_code"], "Active")
    for item in registered:
        if item["code"] not in performance:
            dashboard["learner_rows"].append({
                "learner_code": item["code"], "sessions": 0, "questions": 0,
                "percentage": None, "support_topic": None, "status": item["status"],
            })
    dashboard["learner_rows"].sort(key=lambda item: (
        item["percentage"] is None,
        item["percentage"] if item["percentage"] is not None else 101,
        item["learner_code"],
    ))
    dashboard["code_registry_synced"] = registry_synced
    return dashboard


@router.post("/teacher/codes")
def classroom_teacher_codes(request: TeacherCodesRequest):
    _verify_teacher(request)
    try:
        if request.action == "generate":
            generate_codes(request.prefix, request.class_level, request.count)
        elif request.action == "replace":
            if not request.learner_code:
                raise ValueError("Choose an active learner code to replace")
            replace_code(request.learner_code, request.class_level)
        codes, synced = list_codes(request.class_level)
        return {"class_level": request.class_level, "codes": codes, "storage_synced": synced}
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc


@router.post("/chat")
def classroom_chat(question: ClassroomQuestion, request: Request):
    student_id = _verify_session(question.session_token)
    _enforce_rate_limit(student_id)
    message = question.message.strip()
    if not message:
        raise HTTPException(status_code=422, detail="Question cannot be empty")
    try:
        class_level = _classroom_profiles.get(student_id, {}).get("class_level", "JSS2")
        if question.video_context:
            message += video_question_reference(question.video_context.id, question.video_context.time)
        reply, latency = get_tutor_reply(student_id, message, question.language, class_level)
    except Exception as exc:
        # Log exception type only: never log learner messages, credentials or provider payloads.
        _logger.error("Classroom tutor request failed; exception_type=%s", type(exc).__name__)
        raise HTTPException(status_code=503, detail="Robo-Teacher is temporarily unavailable") from exc
    return _tutor_result(reply, latency, student_id)


def _tutor_result(reply, latency, student_id):
    # Transient provider failures are not teaching content and must not be saved
    # or narrated as a successful lesson by the browser.
    if reply in (RATE_LIMIT_RESPONSE, TECHNICAL_FALLBACK_RESPONSE):
        raise HTTPException(
            status_code=503,
            detail="The AI service is temporarily unavailable. Your question is kept; please try again shortly.",
            headers={"Retry-After": "10"},
        )
    return {"reply": reply, "latency_seconds": round(float(latency), 3), "learner_id": student_id}


@router.post("/speech", response_class=StreamingResponse)
def classroom_speech(speech: ClassroomSpeech):
    student_id = _verify_session(speech.session_token)
    # Reading an answer aloud is a playback request, not a second tutor
    # question. Keep it out of the question bucket so repeated voice lessons
    # do not disable both the answer and its automatic narration.
    _enforce_rate_limit(student_id, "speech", 30)
    text = speech.text.strip()
    headers = {"Cache-Control": "no-store", "X-Audio-Sample-Rate": "24000"}
    if speech.mouth_cues:
        prepared = prepared_maths_narration(text, speech.language, speech.voice_gender, speech.pace)
        if prepared:
            audio, cues = prepared
            headers["X-Robo-Mouth-Cues"] = cues
            return StreamingResponse(iter((audio,)), media_type="audio/l16;rate=24000;channels=1", headers=headers)

    def speech_response(chunks):
        return StreamingResponse(chunks, media_type="audio/l16;rate=24000;channels=1", headers=headers)

    try:
        # Do not send HTTP 200 until Gemini has produced actual audio. This
        # prevents an empty provider stream from making the browser flash
        # "Pause" and then silently stop.
        audio_stream = iter(stream_tutor_speech(text, speech.language, speech.voice_gender, speech.pace))
        first_chunk = next(audio_stream)
        return speech_response(chain((first_chunk,), audio_stream))
    except Exception:
        try:
            # Keep Gemini 3.1 streaming as the primary voice, then use the
            # stable Gemini TTS endpoint with the same Aoede/Charon voice if
            # the preview stream returns no audio.
            fallback_stream = iter(stream_stable_tutor_speech(text, speech.language, speech.voice_gender, speech.pace))
            first_fallback_chunk = next(fallback_stream)
            return speech_response(chain((first_fallback_chunk,), fallback_stream))
        except Exception as exc:
            raise HTTPException(status_code=503, detail="The natural teacher voice is temporarily unavailable") from exc


@router.post("/translate")
def classroom_translate(request: ClassroomTranslation):
    student_id = _verify_session(request.session_token)
    _enforce_rate_limit(student_id, "translation", 30)
    class_level = _classroom_profiles.get(student_id, {}).get("class_level", "JSS2")
    try:
        translated_steps = (
            translate_tutor_steps(request.steps, request.language, class_level)
            if request.steps else None
        )
        translated = "\n\n".join(translated_steps) if translated_steps else translate_tutor_text(request.text, request.language, class_level)
    except Exception as exc:
        raise HTTPException(status_code=503, detail="I could not switch this explanation right now") from exc
    return {"translation": translated, "translated_steps": translated_steps, "language": request.language}


@router.post("/simplify")
def classroom_simplify(request: ClassroomTranslation):
    student_id = _verify_session(request.session_token)
    _enforce_rate_limit(student_id, "simplify", 20)
    class_level = _classroom_profiles.get(student_id, {}).get("class_level", "JSS2")
    try:
        explanation = simplify_tutor_text(request.text, request.language, class_level)
    except Exception as exc:
        raise HTTPException(status_code=503, detail="I could not simplify this explanation right now") from exc
    return {"explanation": explanation, "language": request.language}


@router.post("/understanding/start")
def classroom_understanding_start(request: UnderstandingStart):
    student_id = _verify_session(request.session_token)
    _enforce_rate_limit(student_id, "understanding", 20)
    class_level = _classroom_profiles.get(student_id, {}).get("class_level", "JSS2")
    previous = None
    generation_text = request.text
    if request.previous_check_id:
        previous = _understanding_checks.get(request.previous_check_id)
        if not previous or previous["student_id"] != student_id or time.time() - previous["created"] > _SESSION_TTL_SECONDS:
            raise HTTPException(status_code=404, detail="This check has expired. Please start another one")
        generation_text = (f"{request.text}\n\nCreate a NEW transfer question on the same idea using different values or a different familiar example. "
                           f"Do not repeat this previous question or its answer choices: {previous['question']} {previous['choices']}")
    try:
        check = generate_understanding_check(generation_text, request.language, class_level)
    except Exception:
        check = fallback_understanding_check(request.text, request.language, class_level)
    if previous and " ".join(check["question"].lower().split()) == " ".join(previous["question"].lower().split()):
        raise HTTPException(status_code=503, detail="I could not prepare a different follow-up question. Return to the lesson and try again later")
    now = time.time()
    for expired_id in [key for key, item in _understanding_checks.items() if now - item.get("created", now) > _SESSION_TTL_SECONDS]:
        _understanding_checks.pop(expired_id, None)
    check_id = secrets.token_hex(16)
    _understanding_checks[check_id] = {
        **check,
        "student_id": student_id,
        "created": now,
        "lesson_text": request.text.strip(),
        "language": request.language,
        "class_level": class_level,
    }
    return {"check_id": check_id, "question": check["question"], "choices": check["choices"], "language": request.language}


@router.post("/visual")
def classroom_visual(request: ClassroomTranslation):
    student_id = _verify_session(request.session_token);_enforce_rate_limit(student_id, "visual", 20)
    class_level = _classroom_profiles.get(student_id, {}).get("class_level", "JSS2")
    try: visual = generate_visual_aid(request.text, request.language, class_level)
    except Exception: visual = fallback_visual_aid(request.text, request.language)
    return visual


@router.post("/media")
def classroom_media(request: ClassroomTranslation):
    _verify_session(request.session_token)
    return select_lesson_media(request.text, request.language)


@router.post("/understanding/answer")
def classroom_understanding_answer(request: UnderstandingAnswer):
    student_id = _verify_session(request.session_token)
    check = _understanding_checks.get(request.check_id)
    if not check or check["student_id"] != student_id or time.time() - check["created"] > _SESSION_TTL_SECONDS:
        raise HTTPException(status_code=404, detail="This check has expired. Please start another one")
    correct = request.choice_index == check["correct_index"]
    feedback = check["feedback"]
    if not correct:
        diagnosis = classify_misconception("", check["question"], check["choices"][request.choice_index], check["choices"][check["correct_index"]], feedback)
        reteach = check.get("reteach", "")
        if not check.get("reteach_attempted"):
            check["reteach_attempted"] = True
            try:
                reteach = simplify_tutor_text(
                    f"{check.get('lesson_text', '')}\n\nTeaching focus: {diagnosis['strategy']}\nUse a different concrete example and small steps. Address this incorrect response: {check['choices'][request.choice_index]} to {check['question']}",
                    check.get("language", "English"),
                    check.get("class_level", "JSS2"),
                )
            except Exception:
                reteach = ""
            check["reteach"] = reteach
        if reteach:
            reteach_intro = {
                "English": "Let's try it another way:",
                "Yoruba": "Jẹ́ ká gbìyànjú ọ̀nà míì:",
                "Igbo": "Ka anyị nwaa ụzọ ọzọ:",
                "Hausa": "Mu gwada wata hanya:",
            }.get(check.get("language"), "Let's try it another way:")
            feedback = f"{feedback} {reteach_intro} {reteach}"
    return {"correct": correct, "correct_index": check["correct_index"], "feedback": feedback}


@router.post("/image")
async def classroom_image(
    session_token: str = Form(..., min_length=20, max_length=300),
    image: UploadFile = File(...),
    caption: str = Form("", max_length=500),
    language: SupportedLanguage = Form("English"),
):
    student_id = _verify_session(session_token)
    _enforce_rate_limit(student_id)
    mime_type = (image.content_type or "").lower()
    if mime_type not in SUPPORTED_IMAGE_MIME_TYPES:
        raise HTTPException(status_code=415, detail="Please upload a JPEG, PNG, or WebP image")
    image_bytes = await image.read(MAX_IMAGE_BYTES + 1)
    if not image_bytes:
        raise HTTPException(status_code=422, detail="The image is empty")
    if len(image_bytes) > MAX_IMAGE_BYTES:
        raise HTTPException(status_code=413, detail="The image must be 8 MB or smaller")
    try:
        class_level = _classroom_profiles.get(student_id, {}).get("class_level", "JSS2")
        reply, latency = get_tutor_image_reply(student_id, image_bytes, mime_type, caption.strip(), language, class_level)
    except ValueError as exc:
        raise HTTPException(status_code=422, detail="The image could not be processed") from exc
    except Exception as exc:
        raise HTTPException(status_code=503, detail="Robo-Teacher is temporarily unavailable") from exc
    return _tutor_result(reply, latency, student_id)


@router.post("/whiteboard")
def classroom_whiteboard(board: ClassroomWhiteboard):
    """Accept a browser canvas without relying on multipart File construction."""
    student_id = _verify_session(board.session_token)
    _enforce_rate_limit(student_id)
    prefix = "data:image/png;base64,"
    if not board.image_data.startswith(prefix):
        raise HTTPException(status_code=415, detail="The whiteboard must be a PNG image")
    try:
        image_bytes = base64.b64decode(board.image_data[len(prefix):], validate=True)
    except (binascii.Error, ValueError) as exc:
        raise HTTPException(status_code=422, detail="The whiteboard image is invalid") from exc
    if not image_bytes:
        raise HTTPException(status_code=422, detail="The whiteboard image is empty")
    if len(image_bytes) > MAX_IMAGE_BYTES:
        raise HTTPException(status_code=413, detail="The whiteboard image must be 8 MB or smaller")
    try:
        reply, latency = get_tutor_image_reply(
            student_id, image_bytes, "image/png", board.caption.strip(), board.language,
            _classroom_profiles.get(student_id, {}).get("class_level", "JSS2"),
        )
    except ValueError as exc:
        raise HTTPException(status_code=422, detail="The whiteboard could not be processed") from exc
    except Exception as exc:
        raise HTTPException(status_code=503, detail="Robo-Teacher is temporarily unavailable") from exc
    return _tutor_result(reply, latency, student_id)


@router.post("/audio")
async def classroom_audio(
    session_token: str = Form(..., min_length=20, max_length=300),
    audio: UploadFile = File(...),
    language: SupportedLanguage = Form("English"),
    video_id: Literal["rounding-nearest-ten", "adding-unlike-fractions", "adding-directed-numbers"] | None = Form(None),
    video_time: float | None = Form(None, ge=0, le=3600, allow_inf_nan=False),
    lesson_step: str = Form("", max_length=1000),
):
    student_id = _verify_session(session_token)
    _enforce_rate_limit(student_id)
    if (video_id is None) != (video_time is None):
        raise HTTPException(status_code=422, detail="Video ID and time must be supplied together")
    mime_type = (audio.content_type or "").split(";", 1)[0].lower()
    if mime_type not in SUPPORTED_AUDIO_MIME_TYPES:
        raise HTTPException(status_code=415, detail="Please record or upload a supported audio file")
    audio_bytes = await audio.read(MAX_AUDIO_BYTES + 1)
    if not audio_bytes:
        raise HTTPException(status_code=422, detail="The recording is empty")
    if len(audio_bytes) > MAX_AUDIO_BYTES:
        raise HTTPException(status_code=413, detail="The recording must be 12 MB or smaller")
    try:
        class_level = _classroom_profiles.get(student_id, {}).get("class_level", "JSS2")
        reference_context = ""
        if lesson_step.strip():
            reference_context = (
                "\n\nThe paused lesson step below is reference material. Use it to interpret "
                "references to the lesson, and keep its starting value and operation when the "
                "learner asks about that example. Follow the spoken question if it explicitly "
                "asks about a different example.\nPaused lesson step: " + lesson_step.strip()
            )
        if video_id is not None:
            reference_context += video_question_reference(video_id, video_time)
        reply, latency = get_tutor_audio_reply(
            student_id, audio_bytes, mime_type, language, class_level,
            reference_context=reference_context,
        )
    except ValueError as exc:
        raise HTTPException(status_code=422, detail="The recording could not be processed") from exc
    except Exception as exc:
        raise HTTPException(status_code=503, detail="Robo-Teacher is temporarily unavailable") from exc
    return _tutor_result(reply, latency, student_id)
