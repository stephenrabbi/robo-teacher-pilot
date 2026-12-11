"""Robo-Teacher — Junior Secondary School Mathematics tutor logic.

V2 adds pseudonymous adaptive learner memory plus image and voice tutoring while
preserving deterministic arithmetic and explicit escalation guardrails.
"""

import ast
import base64
import io
import json
import logging
import operator
import os
import re
import time
import wave
from concurrent.futures import ThreadPoolExecutor
from fractions import Fraction
from math import gcd

from google import genai
from google.genai import types
from cloud_ai_provider import create_ai_client, cloud_backend_selected, stream_cloud_speech
from learner_profile import DEFAULT_PROFILE, load_profile, profile_prompt_context, update_profile_from_message

logger = logging.getLogger("robo-teacher.tutor")
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.1-flash-lite")
GEMINI_TTS_MODEL = os.getenv("GEMINI_TTS_MODEL", "gemini-2.5-flash-preview-tts")
GEMINI_STREAMING_TTS_MODEL = os.getenv("GEMINI_STREAMING_TTS_MODEL", "gemini-3.1-flash-tts-preview")
SUPPORTED_IMAGE_MIME_TYPES = {"image/jpeg", "image/png", "image/webp"}
SUPPORTED_AUDIO_MIME_TYPES = {"audio/ogg", "audio/opus", "audio/mpeg", "audio/mp3", "audio/wav", "audio/x-wav", "audio/aac", "audio/flac", "audio/m4a", "audio/mp4", "audio/webm"}
MAX_IMAGE_BYTES = 8 * 1024 * 1024
MAX_AUDIO_BYTES = 12 * 1024 * 1024

CURRICULUM_TOPICS = """
- Whole numbers, place value, operations, number bases and standard form
- Factors, multiples, and prime numbers
- Lowest Common Multiple (LCM) and Highest Common Factor (HCF)
- Fractions: equivalent fractions, addition, subtraction, multiplication, division
- Decimals and conversions between fractions and decimals
- Approximation and estimation
- Ratio, proportion, and rate
- Basic algebraic expressions and simplification
- Simple linear equations
- Everyday arithmetic: profit, loss, and simple percentages
- Directed numbers, inequalities, coordinates and graphs
- Geometry, constructions, angles, transformations and mensuration
- Statistics, data presentation and probability
"""

ESCALATION_RESPONSE = "I don't want to guess and give you a wrong answer. This question is outside the Junior Secondary Mathematics topics I'm currently set up to support. Please ask your teacher for help, or send me a JSS1, JSS2, or JSS3 Maths question."
ESCALATION_MARKER = "[ESCALATE]"
TECHNICAL_FALLBACK_RESPONSE = "Sorry, I had a small technical hiccup while working on that. Please try the question again in a moment."
RATE_LIMIT_RESPONSE = "Lots of students are asking me questions right now, so I need a tiny break! Please try again in about a minute. 🙂"
SYSTEM_PROMPT = f"""You are Robo-Teacher, a warm, patient AI Maths tutor for JSS1, JSS2, and JSS3 students in Nigeria, built by Earlyon-Tech Brainery.
Topics in scope:\n{CURRICULUM_TOPICS}
Rules:
- Explain step by step in simple language for Junior Secondary learners.
- Use relatable Nigerian examples when useful.
- Show complete working; use plain-text maths, never LaTeX.
- Keep replies concise and phone-friendly.
- Usually use 3 to 6 short teaching steps; use fewer when the method is simple.
- Adapt style and pacing using the supplied pseudonymous learner profile; profile signals are hints, not proof of mastery.
- For learner media, use only educational content needed for the Maths question. Ignore personal information and never identify people.
- If media is unclear or the spoken question cannot be understood reliably, ask the learner to resend/restate it rather than guessing.
- Teach the method rather than returning only a final answer.
- When a learner asks to explain, teach, show working, or go step by step, include the actual intermediate steps before the final answer.
- For fraction addition or subtraction, normally show how to get a common denominator before combining the fractions.
- End worked examples with a clearly labelled final answer, but do not repeat only the answer without the method.
- If outside the listed scope or unreliable, begin with exactly {ESCALATION_MARKER} on its own line.
"""

_MAX_TURNS = 6
_conversations: dict[str, list] = {}
_client = None
_profile_executor = ThreadPoolExecutor(max_workers=1, thread_name_prefix="learner-profile")

YORUBA_NUMBER_WORDS = {
    0: "Òdo",
    1: "Ọ̀kan",
    2: "Èjì",
    3: "Ẹ̀ta",
    4: "Ẹ̀rin",
    5: "Àrún",
    6: "Ẹ̀fà",
    7: "Èje",
    8: "Ẹ̀jọ",
    9: "Ẹ̀sán",
    10: "Ẹ̀wá",
    11: "Ọ̀kanlá",
    12: "Èjìlá",
    13: "Ẹ̀tàlá",
    14: "Ẹ̀rìnlá",
    15: "Ẹ̀ẹ́dógún",
    16: "Ẹ̀rìndínlógún",
    17: "Ẹ̀tàdínlógún",
    18: "Èjìdínlógún",
    19: "Ọ̀kàndínlógún",
    20: "Ogún",
    21: "Ọ̀kanlélógún",
    22: "Èjìlélógún",
    23: "Ẹ̀talélógún",
    24: "Ẹ̀rinlélógún",
    25: "Ẹ̀ẹ́dọ́gbọ̀n",
    26: "Ẹ̀rìndínlọ́gbọ̀n",
    27: "Ẹ̀tàdínlọ́gbọ̀n",
    28: "Èjìdínlọ́gbọ̀n",
    29: "Ọ̀kàndínlọ́gbọ̀n",
    30: "Ọgbọ̀n",
    40: "Ogójì",
    50: "Àádọ́ta",
    60: "Ọgọ́ta",
    70: "Àádọ́rin",
    80: "Ọgọ́rin",
    90: "Àádọ́rùn",
    100: "Ọgọ́rùn-ún",
}

# Conversational counting forms sound more natural to children in a Lagos classroom.
YORUBA_SPOKEN_NUMBER_WORDS = {
    **YORUBA_NUMBER_WORDS,
    0: "Odo", 1: "Ọ̀kan", 2: "Méjì", 3: "Mẹ́ta", 4: "Mẹ́rin",
    5: "Márùn-ún", 6: "Mẹ́fà", 7: "Méje", 8: "Mẹ́jọ",
    9: "Mẹ́sàn-án", 10: "Mẹ́wàá",
}

IGBO_NUMBER_WORDS = {
    0: "Efu", 1: "Otu", 2: "Abụọ", 3: "Atọ", 4: "Anọ", 5: "Ise",
    6: "Isii", 7: "Asaa", 8: "Asatọ", 9: "Itoolu", 10: "Iri",
    11: "Iri na otu", 12: "Iri na abụọ", 13: "Iri na atọ", 14: "Iri na anọ",
    15: "Iri na ise", 16: "Iri na isii", 17: "Iri na asaa", 18: "Iri na asatọ",
    19: "Iri na itoolu", 20: "Iri abụọ",
    21: "Iri abụọ na otu", 22: "Iri abụọ na abụọ", 23: "Iri abụọ na atọ",
    24: "Iri abụọ na anọ", 25: "Iri abụọ na ise", 26: "Iri abụọ na isii",
    27: "Iri abụọ na asaa", 28: "Iri abụọ na asatọ", 29: "Iri abụọ na itoolu",
    30: "Iri atọ", 40: "Iri anọ", 50: "Iri ise", 60: "Iri isii",
    70: "Iri asaa", 80: "Iri asatọ", 90: "Iri itoolu", 100: "Otu narị",
}

HAUSA_NUMBER_WORDS = {
    0: "Sifili", 1: "Ɗaya", 2: "Biyu", 3: "Uku", 4: "Huɗu", 5: "Biyar",
    6: "Shida", 7: "Bakwai", 8: "Takwas", 9: "Tara", 10: "Goma",
    11: "Goma sha ɗaya", 12: "Goma sha biyu", 13: "Goma sha uku",
    14: "Goma sha huɗu", 15: "Goma sha biyar", 16: "Goma sha shida",
    17: "Goma sha bakwai", 18: "Goma sha takwas", 19: "Goma sha tara", 20: "Ashirin",
    21: "Ashirin da ɗaya", 22: "Ashirin da biyu", 23: "Ashirin da uku",
    24: "Ashirin da huɗu", 25: "Ashirin da biyar", 26: "Ashirin da shida",
    27: "Ashirin da bakwai", 28: "Ashirin da takwas", 29: "Ashirin da tara",
    30: "Talatin", 40: "Arba'in", 50: "Hamsin", 60: "Sittin",
    70: "Saba'in", 80: "Tamanin", 90: "Casa'in", 100: "Ɗari",
}

LOCALIZED_ANSWERS = {
    "Yoruba": ("Ìdáhùn", YORUBA_NUMBER_WORDS),
    "Igbo": ("Azịza", IGBO_NUMBER_WORDS),
    "Hausa": ("Amsa", HAUSA_NUMBER_WORDS),
}

TTS_VOICES = {"female": "Aoede", "male": "Charon"}
TTS_LANGUAGE_NAMES = {"English": "English", "Yoruba": "Yorùbá", "Igbo": "Igbo", "Hausa": "Hausa"}
SPOKEN_MATH = {
    "Yoruba": (YORUBA_SPOKEN_NUMBER_WORDS, "point", (("×", "times"), ("*", "times"), ("÷", "divide by"), ("/", "divide by"), ("+", "plus"), ("−", "minus"), ("-", "minus"), ("=", "jẹ́"), ("%", "percent"))),
    "Igbo": (IGBO_NUMBER_WORDS, "ntụpọ", (("×", "ugboro"), ("*", "ugboro"), ("÷", "kewaa site na"), ("/", "kewaa site na"), ("+", "gbakwunyere"), ("−", "wepụ"), ("-", "wepụ"), ("=", "ha nhata"), ("%", "pasent"))),
    "Hausa": (HAUSA_NUMBER_WORDS, "ɗigo", (("×", "sau"), ("*", "sau"), ("÷", "raba da"), ("/", "raba da"), ("+", "da"), ("−", "cire"), ("-", "cire"), ("=", "daidai yake da"), ("%", "kashi ɗari"))),
}


def _get_client():
    global _client
    if _client is None:
        _client = create_ai_client()
    return _client


def _is_rate_limit_error(e: Exception) -> bool:
    text = str(e)
    return "429" in text or "RESOURCE_EXHAUSTED" in text or "quota" in text.lower()


def _ask_with_capacity_retry(client, history, message, profile, language, class_level):
    """Retry transient provider capacity limits without discarding lesson context."""
    for attempt in range(3):
        try:
            return _ask(client, history, message, profile, language, class_level)
        except Exception as exc:
            if not _is_rate_limit_error(exc):
                raise
            # Only fixed labels enter logs; never include provider payloads or prompts.
            category = "quota" if "quota" in str(exc).lower() else "capacity"
            logger.warning("Gemini capacity limit category=%s attempt=%d model=%s", category, attempt + 1, GEMINI_MODEL)
            if attempt == 2:
                raise
            time.sleep(1 if attempt == 0 else 2)


def _pcm_to_wav(pcm: bytes) -> bytes:
    output = io.BytesIO()
    with wave.open(output, "wb") as wav_file:
        wav_file.setnchannels(1)
        wav_file.setsampwidth(2)
        wav_file.setframerate(24000)
        wav_file.writeframes(pcm)
    return output.getvalue()


def _speech_chunks(text: str, max_chars: int = 700) -> list[str]:
    """Keep each TTS performance short enough to preserve one stable voice."""
    sentences = re.split(r"(?<=[.!?])\s+", text.strip())
    chunks: list[str] = []
    current = ""
    for sentence in sentences:
        pieces = [sentence[i:i + max_chars] for i in range(0, len(sentence), max_chars)] or [""]
        for piece in pieces:
            candidate = f"{current} {piece}".strip()
            if current and len(candidate) > max_chars:
                chunks.append(current)
                current = piece
            else:
                current = candidate
    if current:
        chunks.append(current)
    return chunks


def _spoken_excerpt(text: str, max_chars: int = 650) -> str:
    """Keep spoken feedback useful and short while the full lesson stays visible."""
    cleaned = " ".join(text.split())
    if len(cleaned) <= max_chars:
        return cleaned
    excerpt = cleaned[:max_chars + 1]
    boundary = max(excerpt.rfind(". "), excerpt.rfind("! "), excerpt.rfind("? "))
    return excerpt[:boundary + 1] if boundary >= max_chars // 2 else cleaned[:max_chars].rstrip() + "…"


def _localized_integer_word(raw: str, number_words: dict[int, str]) -> str:
    value = int(raw)
    if value in number_words:
        return number_words[value]
    return " ".join(number_words[int(digit)] for digit in str(value))


def _localized_spoken_number(match: re.Match, number_words: dict[int, str], decimal_word: str) -> str:
    raw = match.group(0).replace(",", "")
    if "." in raw:
        whole, decimal = raw.split(".", 1)
        whole_word = _localized_integer_word(whole, number_words)
        decimal_words = " ".join(number_words[int(digit)] for digit in decimal)
        return f"{whole_word} {decimal_word} {decimal_words}"
    return _localized_integer_word(raw, number_words)


def _prepare_spoken_transcript(text: str, language: str) -> str:
    """Localize numbers and Maths operators before the TTS model sees them."""
    settings = SPOKEN_MATH.get(language)
    if not settings:
        return text
    number_words, decimal_word, replacements = settings
    # Replace operators first so hyphens inside generated words such as
    # "Márùn-ún" are not mistaken for subtraction signs.
    spoken = text
    for symbol, wording in replacements:
        spoken = spoken.replace(symbol, f" {wording} ")
    spoken = re.sub(r"\b\d[\d,]*(?:\.\d+)?\b", lambda match: _localized_spoken_number(match, number_words, decimal_word), spoken)
    return " ".join(spoken.split())


def _speech_pace_direction(pace: str) -> str:
    return {"slower": "Speak slowly and clearly, with slightly longer pauses between teaching steps. ", "faster": "Speak briskly but clearly, without skipping words or Maths steps. ", "normal": "Speak at a natural classroom pace. "}.get(pace, "Speak at a natural classroom pace. ")


def stream_tutor_speech(text: str, language: str = "English", voice_gender: str = "female", pace: str = "normal"):
    """Yield raw 24 kHz mono PCM as Gemini produces it for low-latency playback."""
    gender = "male" if voice_gender == "male" else "female"
    language_name = TTS_LANGUAGE_NAMES.get(language, "English")
    transcript = _spoken_excerpt(_prepare_spoken_transcript(text, language))
    local_number_direction = (
        f"When speaking {language_name}, pronounce every number and Maths operation only in {language_name}, never in English. "
        if language in SPOKEN_MATH else ""
    )
    delivery_style = (
        "Use simple modern Lagos classroom Yorùbá. Speak like a friendly young teacher, not a formal broadcaster. "
        "Avoid deep vocabulary, proverbs and old-fashioned expressions. It is acceptable to use familiar English Maths words such as plus, minus, times, divide, point and percent, but every number must remain in Yorùbá. "
        if language == "Yoruba" else
        ("Speak in clear, formal Nigerian English as an experienced secondary-school teacher in Lagos. "
         "Use natural Nigerian English rhythm, vowel sounds and word stress; avoid an American accent, exaggerated accent imitation or Pidgin. "
         "Keep the delivery warm, patient and conversational. " if language == "English" else
         "Sound warm, patient and conversational, with a gentle Nigerian classroom tone and a friendly vocal smile. ")
    )
    prompt = (
        "Synthesize speech for the transcript below. Do not read these directions aloud. "
        f"Use the same unmistakably adult {gender} teacher voice speaking {language_name}. "
        f"{local_number_direction}"
        f"{delivery_style}"
        f"{_speech_pace_direction(pace)}"
        "Read the transcript verbatim, without adding greetings, commentary or sound effects. "
        "Use brief thought-group pauses, gentle emphasis on key Maths terms, and a slight upward inflection for questions. "
        "Avoid exaggerated emotion, sing-song delivery and unnatural pauses within numbers or equations.\n\n"
        f"TRANSCRIPT:\n{transcript}"
    )
    client = _get_client()
    emitted_audio = False
    if cloud_backend_selected():
        yield from stream_cloud_speech(client, GEMINI_STREAMING_TTS_MODEL, prompt, TTS_VOICES[gender])
        return
    stream = client.interactions.create(
        model=GEMINI_STREAMING_TTS_MODEL,
        input=prompt,
        response_format={"type": "audio"},
        generation_config={"speech_config": [{"voice": TTS_VOICES[gender]}]},
        stream=True,
    )
    for event in stream:
        delta = getattr(event, "delta", None)
        if getattr(event, "event_type", "") != "step.delta" or getattr(delta, "type", "") != "audio":
            continue
        encoded = getattr(delta, "data", None)
        if encoded:
            emitted_audio = True
            yield base64.b64decode(encoded) if isinstance(encoded, str) else bytes(encoded)
    if emitted_audio:
        return
    raise RuntimeError("Gemini streaming TTS returned no audio")


def stream_stable_tutor_speech(text: str, language: str = "English", voice_gender: str = "female", pace: str = "normal"):
    """Yield short Gemini TTS sections so fallback playback can begin quickly."""
    gender = "male" if voice_gender == "male" else "female"
    language_name = TTS_LANGUAGE_NAMES.get(language, "English")
    client = _get_client()
    spoken_text = _spoken_excerpt(_prepare_spoken_transcript(text, language))
    local_number_direction = (
        f"When speaking {language_name}, pronounce every number and Maths operation only in {language_name}, never in English. "
        if language in SPOKEN_MATH else ""
    )
    delivery_style = (
        "Use simple modern Lagos classroom Yorùbá. Speak like a friendly young teacher, not a formal broadcaster. "
        "Avoid deep vocabulary, proverbs and old-fashioned expressions. "
        if language == "Yoruba" else
        ("Speak in clear, formal Nigerian English as an experienced secondary-school teacher in Lagos. "
         "Use natural Nigerian English rhythm, vowel sounds and word stress; avoid an American accent, exaggerated accent imitation or Pidgin. "
         "Keep the delivery warm, patient and conversational. " if language == "English" else
         "Sound warm, patient and conversational, with a gentle Nigerian classroom tone and a friendly vocal smile. ")
    )
    for chunk in _speech_chunks(spoken_text, max_chars=220):
        prompt = (
            "Read only the transcript below aloud. Do not read these directions. "
            f"Speak in {language_name}. "
            f"{local_number_direction}"
            f"{delivery_style}"
            f"{_speech_pace_direction(pace)}"
            "Read the transcript verbatim; do not improvise or add greetings. "
            "Use gentle emphasis, natural pauses between thought groups, and a slight upward inflection for questions. "
            "Avoid exaggerated emotion and pauses within numbers or equations.\n\n"
            f"TRANSCRIPT:\n{chunk}"
        )
        last_error = None
        for _attempt in range(1):
            try:
                response = client.models.generate_content(
                    model=GEMINI_TTS_MODEL,
                    contents=prompt,
                    config=types.GenerateContentConfig(
                        response_modalities=["AUDIO"],
                        speech_config=types.SpeechConfig(
                            voice_config=types.VoiceConfig(
                                prebuilt_voice_config=types.PrebuiltVoiceConfig(
                                    voice_name=TTS_VOICES[gender]
                                )
                            )
                        ),
                    ),
                )
                encoded = response.candidates[0].content.parts[0].inline_data.data
                pcm = base64.b64decode(encoded) if isinstance(encoded, str) else bytes(encoded)
                if not pcm:
                    raise ValueError("Gemini TTS returned empty audio")
                yield pcm
                break
            except Exception as exc:
                last_error = exc
        else:
            raise RuntimeError("Gemini TTS could not generate audio") from last_error


def generate_tutor_speech(text: str, language: str = "English", voice_gender: str = "female", pace: str = "normal") -> bytes:
    """Generate expressive teacher speech as a WAV file using Gemini TTS."""
    return _pcm_to_wav(b"".join(stream_stable_tutor_speech(text, language, voice_gender, pace)))


def _safe_arithmetic(expression: str):
    allowed = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv, ast.FloorDiv: operator.floordiv, ast.Mod: operator.mod, ast.Pow: operator.pow, ast.USub: operator.neg, ast.UAdd: operator.pos}
    try:
        tree = ast.parse(expression, mode="eval")
        if sum(1 for _ in ast.walk(tree)) > 40: return None
        def evaluate(node):
            if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)) and not isinstance(node.value, bool): return node.value
            if isinstance(node, ast.UnaryOp) and type(node.op) in allowed: return allowed[type(node.op)](evaluate(node.operand))
            if isinstance(node, ast.BinOp) and type(node.op) in allowed:
                left, right = evaluate(node.left), evaluate(node.right)
                if type(node.op) is ast.Pow and abs(right) > 10: raise ValueError("power too large")
                return allowed[type(node.op)](left, right)
            raise ValueError("unsupported expression")
        value = evaluate(tree.body)
        if isinstance(value, (int, float)) and abs(value) < 1e12 and value == value: return value
    except (SyntaxError, ValueError, TypeError, ZeroDivisionError, OverflowError): return None
    return None


def _wants_teaching(message: str) -> bool:
    """Detect requests where a worked explanation matters more than a terse answer."""
    text = message.lower()
    cues = (
        "step by step",
        "step-by-step",
        "show working",
        "show your working",
        "show the working",
        "explain",
        "teach me",
        "help me understand",
        "how do",
        "how to",
        "why",
    )
    return any(cue in text for cue in cues)


def _simple_arithmetic_answer(message: str, response_language: str = "English"):
    """Give deterministic answers only when the learner is asking for a short result.

    Explanatory requests deliberately go through the tutor model so Robo-Teacher
    can provide pedagogy and intermediate steps instead of merely evaluating the
    Python-like arithmetic expression.
    """
    if _wants_teaching(message):
        return None
    text = message.strip().lower().replace("×", "*").replace("÷", "/")
    text = re.sub(r"^(what is|calculate|compute|solve)\s+", "", text).rstrip("?.!")
    if not re.fullmatch(r"[0-9\s+\-*/().%]+", text) or "%" in text or not re.search(r"\d\s*[+\-*/]\s*\d", text): return None
    value = _safe_arithmetic(text)
    if value is None: return None
    if isinstance(value, float) and value.is_integer(): value = int(value)
    localized = LOCALIZED_ANSWERS.get(response_language)
    if localized:
        answer_label, number_words = localized
        localized_value = number_words.get(value, str(value))
        return f"{message.strip()} = {value}\n\n{answer_label}: {localized_value}"
    return f"{message.strip()} = {value}\n\nAnswer: {value}"


def _simple_fraction_teaching_answer(message: str, response_language: str = "English"):
    """Teach an unambiguous two-fraction addition or subtraction instantly.

    This deliberately covers only English for now. The model remains responsible
    for translation and for any expression that is more complex or ambiguous.
    """
    if response_language != "English":
        return None
    matches = list(re.finditer(r"(?<![\d/])(\d+)\s*/\s*(\d+)\s*([+-])\s*(\d+)\s*/\s*(\d+)(?![\d/])", message))
    if len(matches) != 1:
        return None
    match = matches[0]
    # Do not partially solve a longer expression such as 1/2 + 1/3 + 1/4.
    if re.match(r"^\s*[+-]\s*\d+\s*/", message[match.end():]):
        return None
    a, b, operation, c, d = match.groups()
    a, b, c, d = int(a), int(b), int(c), int(d)
    if b == 0 or d == 0:
        return None

    common_denominator = abs(b * d) // gcd(b, d)
    left_numerator = a * (common_denominator // b)
    right_numerator = c * (common_denominator // d)
    combined_numerator = left_numerator + right_numerator if operation == "+" else left_numerator - right_numerator
    result = Fraction(combined_numerator, common_denominator)
    result_text = str(result.numerator) if result.denominator == 1 else f"{result.numerator}/{result.denominator}"
    operation_word = "add" if operation == "+" else "subtract"
    lines = [
        f"Let’s work through {a}/{b} {operation} {c}/{d}.",
        f"1. The lowest common denominator of {b} and {d} is {common_denominator}.",
        f"2. Rewrite the fractions: {a}/{b} = {left_numerator}/{common_denominator} and {c}/{d} = {right_numerator}/{common_denominator}.",
        f"3. Now {operation_word} the numerators: {left_numerator}/{common_denominator} {operation} {right_numerator}/{common_denominator} = {combined_numerator}/{common_denominator}.",
    ]
    if result_text != f"{combined_numerator}/{common_denominator}":
        lines.append(f"4. Simplify {combined_numerator}/{common_denominator} to {result_text}.")
    if result.denominator != 1 and abs(result.numerator) > result.denominator:
        whole, remainder = divmod(abs(result.numerator), result.denominator)
        sign = "-" if result.numerator < 0 else ""
        lines.append(f"As a mixed number, that is {sign}{whole} {remainder}/{result.denominator}.")
    lines.append(f"Final answer: {result_text}")
    return "\n\n".join(lines)


def _clean_model_reply(text: str) -> str:
    return ESCALATION_RESPONSE if text.strip().startswith(ESCALATION_MARKER) else text.strip()


def _safe_profile_update(student_id: str, message: str) -> dict:
    try: return update_profile_from_message(student_id, message)
    except Exception as exc:
        logger.error("Learner profile update failed for %s (%s); continuing with defaults", student_id, type(exc).__name__)
        try: return load_profile(student_id)
        except Exception: return dict(DEFAULT_PROFILE)


def _log_background_profile_failure(future) -> None:
    try:
        future.result()
    except Exception as exc:
        logger.error("Background learner profile update failed (%s)", type(exc).__name__)


def _update_profile_in_background(student_id: str, message: str) -> None:
    future = _profile_executor.submit(_safe_profile_update, student_id, message)
    future.add_done_callback(_log_background_profile_failure)


def _extract_text(response) -> str:
    try:
        if response.text: return response.text
    except Exception: pass
    try:
        texts = [p.text for p in response.candidates[0].content.parts if getattr(p, "text", None)]
        if texts: return "\n".join(texts)
    except Exception: pass
    raise ValueError("Gemini response contained no readable text")


def _class_instruction(class_level: str) -> str:
    selected = class_level if class_level in {"JSS1", "JSS2", "JSS3"} else "JSS2"
    return (
        f"The learner selected {selected}. Teach at {selected} depth and vocabulary. "
        "You may briefly revise an earlier prerequisite, but do not refuse a valid Junior Secondary Maths question merely because it belongs to another JSS year."
    )


def _language_instruction(response_language: str, class_level: str = "JSS2") -> str:
    language_details = {
        "Yoruba": {
            "name": "Yorùbá",
            "style": (
                "Use simple, modern conversational Yorùbá commonly understood by young people in Lagos, including learners who did not grow up in their ancestral town. "
                "Use short, direct sentences and familiar everyday words. Avoid deep, literary, ceremonial or old-fashioned Yorùbá, proverbs, idioms and rare traditional expressions. "
                "Use familiar classroom forms such as jẹ́ ká, a máa, nítorí náà and ìdáhùn instead of unusually formal alternatives."
            ),
            "numbers": "Use familiar conversational Yorùbá counting forms such as ọ̀kan, méjì, mẹ́ta, márùn-ún and mẹ́fà.",
        },
        "Igbo": {
            "name": "Igbo",
            "style": (
                "Use simple, modern everyday Igbo that young Nigerian learners can understand even if they did not grow up in an Igbo-speaking hometown. "
                "Prefer widely understood classroom words and short, direct sentences. Avoid deep dialect words, literary or ceremonial Igbo, proverbs, idioms and rare traditional expressions."
            ),
            "numbers": "Say numbers in clear everyday Igbo, for example otu, abụọ, atọ, anọ, ise and isii.",
        },
        "Hausa": {
            "name": "Hausa",
            "style": (
                "Use simple, modern everyday Hausa that young Nigerian learners can understand even if Hausa is not the main language spoken in their home. "
                "Prefer common school and conversational words with short, direct sentences. Avoid deep regional vocabulary, literary or ceremonial Hausa, proverbs, idioms and uncommon traditional expressions."
            ),
            "numbers": "Say numbers in clear everyday Hausa, for example ɗaya, biyu, uku, huɗu, biyar and shida.",
        },
    }
    if response_language in language_details:
        details = language_details[response_language]
        language_name = details["name"]
        return (
            f"The learner may ask the Maths question in {language_name} or English. Understand both languages, "
            f"but reply in at least 90 percent {language_name}, suitable for a Nigerian {class_level} learner. "
            f"{details['style']} "
            "Translate the teaching itself: headings, encouragement, instructions, step labels, transitions, explanations and the final-answer label must all be in the selected language. "
            "Do not write English scaffolding such as 'Step', 'First', 'Next', 'Because', 'Therefore', 'The answer is', 'Calculate', 'Multiply', 'Divide' or 'Equals'. "
            "English is permitted only for a standard Maths term that would become unclear in translation, such as plus, minus, times, divide, fraction, decimal or percent, and for internationally used symbols, formula letters, units and proper names. "
            "Even when one English Maths term is necessary, keep the surrounding sentence in the selected language. Never write a complete explanatory sentence in English. "
            "Write as a warm human teacher would speak: use complete sentences, natural punctuation, and short paragraphs. "
            "Use commas and full stops to create clear pauses when the answer is read aloud. "
            f"{details['numbers']} Never say explanatory numbers in English. "
            "Numerals may remain in written equations, but write the final-answer value "
            f"as a {language_name} number word. Before returning the answer, silently check every sentence and replace any unnecessary English with simple {language_name}."
        )
    return (
        "Detect whether the learner's current Maths question is in English, Yorùbá, Igbo, or Hausa. "
        "Reply in at least 90 percent of the language used in the question. When replying in Yorùbá, Igbo, or Hausa, "
        "write as a warm human teacher would speak, using complete sentences, natural punctuation, and short paragraphs. "
        "Use commas and full stops to create clear pauses when the answer is read aloud. "
        "Keep mathematical symbols and numerals in the working, but write the final-answer value as a number word in that language. "
        "Translate headings, step labels, instructions, explanations and encouragement. English may appear only in an unavoidable standard Maths term, formula, symbol, unit or proper name. "
        f"Use simple modern language suitable for a Nigerian {class_level} learner, never deep dialect, literary language, proverbs or archaic expressions."
    )


def get_tutor_reply(student_id: str, message: str, response_language: str = "English", class_level: str = "JSS2") -> tuple[str, float]:
    request_start = time.perf_counter()
    deterministic = _simple_fraction_teaching_answer(message, response_language)
    if deterministic is None:
        deterministic = _simple_arithmetic_answer(message, response_language)
    if deterministic is not None:
        # The exact answer does not depend on profile data, so do not make the
        # learner wait for a Google Sheets round trip. Persistence still runs.
        _update_profile_in_background(student_id, message)
        latency = time.perf_counter() - request_start
        logger.info("Tutor reply completed source=deterministic latency_seconds=%.3f", latency)
        return deterministic, latency
    profile = _safe_profile_update(student_id, message)
    start = time.time()
    try:
        client = _get_client()
    except Exception as exc:
        logger.error("Gemini client initialization failed (%s)", type(exc).__name__)
        return TECHNICAL_FALLBACK_RESPONSE, time.time() - start

    history = _conversations.get(student_id, [])
    try:
        text, new_history = _ask_with_capacity_retry(client, history, message, profile, response_language, class_level)
    except Exception as first_error:
        if _is_rate_limit_error(first_error):
            return RATE_LIMIT_RESPONSE, time.time() - start
        logger.warning("Gemini request failed; retrying once without conversation history (%s)", type(first_error).__name__)
        try:
            text, new_history = _ask(client, [], message, profile, response_language, class_level)
        except Exception as retry_error:
            if _is_rate_limit_error(retry_error):
                return RATE_LIMIT_RESPONSE, time.time() - start
            logger.error("Gemini retry failed; returning safe technical fallback (%s)", type(retry_error).__name__)
            return TECHNICAL_FALLBACK_RESPONSE, time.time() - start

    _conversations[student_id] = new_history[-_MAX_TURNS * 2:]
    latency = time.time() - start
    logger.info("Tutor reply completed source=gemini latency_seconds=%.3f", latency)
    return _clean_model_reply(text), latency


def translate_tutor_text(text: str, response_language: str, class_level: str = "JSS2") -> str:
    """Translate an existing worked answer without changing its Maths."""
    if not text.strip():
        raise ValueError("Text cannot be empty")
    client = _get_client()
    target_instruction = (
        f"Reply entirely in simple, modern English suitable for a Nigerian {class_level} learner."
        if response_language == "English"
        else _language_instruction(response_language, class_level)
    )
    prompt = (
        f"{_class_instruction(class_level)}\n{target_instruction}\n\n"
        f"Translate the existing Maths explanation below into {response_language}. "
        "Preserve every equation, numeral, mathematical symbol, formula, unit, answer and step order exactly. "
        "Do not solve the problem again, add new teaching, shorten it, or change its mathematical meaning. "
        "Return only the translated explanation.\n\n"
        f"EXISTING EXPLANATION:\n{text.strip()}"
    )
    response = client.models.generate_content(
        model=GEMINI_MODEL,
        contents=prompt,
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_PROMPT,
            max_output_tokens=900,
            thinking_config=types.ThinkingConfig(thinking_budget=0),
        ),
    )
    return _clean_model_reply(_extract_text(response))


def translate_tutor_steps(steps: list[str], response_language: str, class_level: str = "JSS2") -> list[str]:
    """Translate lesson steps without allowing the model to merge or omit them."""
    if not steps or len(steps) > 6 or any(not step.strip() for step in steps):
        raise ValueError("Lesson steps must contain between one and six non-empty items")
    client = _get_client()
    target_instruction = (
        f"Reply entirely in simple, modern English suitable for a Nigerian {class_level} learner."
        if response_language == "English"
        else _language_instruction(response_language, class_level)
    )
    prompt = (
        f"{_class_instruction(class_level)}\n{target_instruction}\n\n"
        f"Translate each Maths lesson step in the JSON array below into {response_language}. "
        "Return only a valid JSON array of strings with exactly the same number of items in the same order. "
        "Never merge, omit, split, shorten or add a step. Preserve every equation, numeral, mathematical "
        "symbol, formula, unit and answer exactly.\n\n"
        f"LESSON STEPS:\n{json.dumps(steps, ensure_ascii=False)}"
    )
    try:
        response = client.models.generate_content(
            model=GEMINI_MODEL,
            contents=prompt,
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_PROMPT,
                max_output_tokens=1800,
                response_mime_type="application/json",
                thinking_config=types.ThinkingConfig(thinking_budget=0),
            ),
        )
        raw = _extract_text(response).strip()
        if raw.startswith("```"):
            raw = re.sub(r"^```(?:json)?\s*|\s*```$", "", raw, flags=re.IGNORECASE)
        translated = json.loads(raw)
        if not isinstance(translated, list) or len(translated) != len(steps):
            raise ValueError("Translation changed the lesson step count")
        if any(not isinstance(step, str) or not step.strip() for step in translated):
            raise ValueError("Translation returned an invalid lesson step")
        return [step.strip() for step in translated]
    except Exception as exc:
        logger.warning("Structured lesson translation failed; translating steps separately (%s)", type(exc).__name__)
        return [translate_tutor_text(step, response_language, class_level) for step in steps]


def simplify_tutor_text(text: str, response_language: str, class_level: str = "JSS2") -> str:
    """Rewrite a worked answer more simply without changing its Maths."""
    if not text.strip():
        raise ValueError("Text cannot be empty")
    language_instruction = (
        f"Use simple, modern English suitable for a Nigerian {class_level} learner."
        if response_language == "English"
        else _language_instruction(response_language, class_level)
    )
    prompt = (
        f"{_class_instruction(class_level)}\n{language_instruction}\n\n"
        "Rewrite the existing Maths explanation below so a learner who did not understand it the first time can follow it. "
        "Use shorter sentences, easier words, clearly numbered steps, and one familiar everyday example. "
        "Preserve every equation, value, operation, unit and final answer exactly. Do not change the Maths or introduce a different solution. "
        "Return only the simpler explanation.\n\n"
        f"EXISTING EXPLANATION:\n{text.strip()}"
    )
    response = _get_client().models.generate_content(
        model=GEMINI_MODEL,
        contents=prompt,
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_PROMPT,
            max_output_tokens=700,
            thinking_config=types.ThinkingConfig(thinking_budget=0),
        ),
    )
    return _clean_model_reply(_extract_text(response))


def generate_understanding_check(text: str, response_language: str, class_level: str = "JSS2") -> dict:
    """Create one three-option check based only on the visible lesson."""
    if not text.strip():
        raise ValueError("Text cannot be empty")
    language_instruction = (
        f"Use simple, modern English suitable for a Nigerian {class_level} learner."
        if response_language == "English"
        else _language_instruction(response_language, class_level)
    )
    prompt = (
        f"{_class_instruction(class_level)}\n{language_instruction}\n\n"
        "Create exactly one short multiple-choice question that checks whether the learner understood the Maths explanation below. "
        "Use three plausible answer choices and exactly one correct choice. Do not introduce a topic not taught in the explanation. "
        "Return valid JSON only with keys question, choices, correct_index and feedback. choices must contain exactly three strings; "
        "correct_index must be 0, 1 or 2; feedback must briefly explain the correct method without merely repeating the choice.\n\n"
        f"LESSON:\n{text.strip()}"
    )
    response = _get_client().models.generate_content(
        model=GEMINI_MODEL,
        contents=prompt,
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_PROMPT,
            max_output_tokens=450,
            thinking_config=types.ThinkingConfig(thinking_budget=0),
            response_mime_type="application/json",
        ),
    )
    raw = _extract_text(response).strip()
    if raw.startswith("```"):
        raw = re.sub(r"^```(?:json)?\s*|\s*```$", "", raw, flags=re.IGNORECASE)
    data = json.loads(raw)
    choices = data.get("choices")
    correct_index = data.get("correct_index")
    if not isinstance(data.get("question"), str) or not isinstance(choices, list) or len(choices) != 3:
        raise ValueError("Invalid understanding check")
    if not all(isinstance(choice, str) and choice.strip() for choice in choices) or correct_index not in (0, 1, 2):
        raise ValueError("Invalid understanding check")
    if not isinstance(data.get("feedback"), str) or not data["feedback"].strip():
        raise ValueError("Invalid understanding check")
    return {"question": data["question"].strip(), "choices": [choice.strip() for choice in choices], "correct_index": correct_index, "feedback": data["feedback"].strip()}


def fallback_understanding_check(text: str, response_language: str = "English", class_level: str = "JSS2") -> dict:
    """Build a small lesson-grounded check when the model is temporarily unavailable."""
    clean = re.sub(r"\s+", " ", text).strip()
    revision_match = re.search(r"revision question\s+([123])", clean, re.IGNORECASE)
    revision_number = int(revision_match.group(1)) if revision_match else 1
    root_match = re.search(r"square root of\s+(\d+(?:\.\d+)?).*?(?:is|equals|=)\s+(\d+(?:\.\d+)?)", clean, re.IGNORECASE)
    if root_match:
        radicand, answer = root_match.groups();value = float(answer);shown = str(int(value)) if value.is_integer() else answer
        distractors = [str(int(value-1) if (value-1).is_integer() else round(value-1,2)), str(int(value+1) if (value+1).is_integer() else round(value+1,2))]
        if revision_number == 2:
            question = f"Which multiplication confirms the square root of {radicand}?";choices = [f"{shown} × {shown} = {radicand}",f"{distractors[0]} × {shown} = {radicand}",f"{shown} + {shown} = {radicand}"]
        else:
            question = f"According to the lesson, what is the square root of {radicand}?";choices = [distractors[0],shown,distractors[1]]
        return {"question":question,"choices":choices,"correct_index":0 if revision_number==2 else 1,"feedback":f"{shown} × {shown} = {radicand}, so the square root is {shown}."}
    equation = re.search(r"(-?\d+(?:\.\d+)?)\s*([+\-×x*÷/])\s*(-?\d+(?:\.\d+)?)\s*=\s*(-?\d+(?:\.\d+)?)", clean)
    if equation:
        left,operator_symbol,right,answer=equation.groups();value=float(answer);wrong_one=str(int(value+1) if (value+1).is_integer() else round(value+1,2));wrong_two=str(int(value-1) if (value-1).is_integer() else round(value-1,2))
        return {"question":f"What is {left} {operator_symbol} {right}?","choices":[wrong_two,answer,wrong_one],"correct_index":1,"feedback":f"The lesson shows that {left} {operator_symbol} {right} = {answer}."}
    numbers=list(dict.fromkeys(re.findall(r"(?<![A-Za-z])\d+(?:\.\d+)?", clean)))
    answer=numbers[-1] if numbers else "1";others=[number for number in numbers if number!=answer][-2:]
    while len(others)<2:
        value=float(answer);candidate=str(int(value+len(others)+1) if (value+len(others)+1).is_integer() else round(value+len(others)+1,2));others.append(candidate)
    return {"question":"Which value is stated in the final step of this lesson?","choices":[others[0],answer,others[1]],"correct_index":1,"feedback":f"The final step in the saved lesson states {answer}."}


def geometry_visual_aid(text: str, response_language: str) -> dict | None:
    """Return a general schematic only when one unambiguous basic shape is named."""
    if response_language != "English":
        return None
    patterns={"rectangle":r"\brectangles?\b", "circle":r"\bcircles?\b", "triangle":r"\btriangles?\b"}
    found=[shape for shape,pattern in patterns.items() if re.search(pattern,text,re.IGNORECASE)]
    if len(found)!=1:
        return None
    shape=found[0]
    if shape=="triangle" and re.search(r"\b(equilateral|isosceles|scalene|obtuse|acute)\b|\bright(?:[- ]angled?)?\s+triangles?\b|\btriangles?\s+(?:is|are)\s+right\b",text,re.IGNORECASE):
        return None
    return {"title":f"{shape.title()} schematic", "kind":"geometry", "items":[{"label":shape,"value":1}], "caption":"Schematic. Not to scale. Use the measurements in your question."}


def generate_visual_aid(text: str, response_language: str, class_level: str = "JSS2") -> dict:
    """Describe a safe, lightweight visual that the browser can render."""
    coordinate_matches = re.findall(r"\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)", text)
    if len(coordinate_matches) >= 2:
        labels = {"English": ("Coordinate plot", "Points taken directly from the lesson."), "Yoruba": ("Àwòrán kọ́ọ̀dínéètì", "Àwọn ojúami láti inú ẹ̀kọ́ náà."), "Igbo": ("Eserese koordineti", "Isi ihe ndị sitere n’ihe ọmụmụ ahụ."), "Hausa": ("Jadawalin daidaitawa", "Maki daga darasin kai tsaye.")}
        title, caption = labels.get(response_language, labels["English"])
        points = [{"label": f"{x},{y}", "value": index + 1} for index, (x, y) in enumerate(coordinate_matches[:8])]
        return {"title": title, "kind": "coordinate", "items": points, "caption": caption}
    if response_language == "English" and re.search(r"\bnumber line\b", text, re.IGNORECASE):
        inequality = re.search(r"(?<![\w.])x\s*(<=|>=|≤|≥|<|>)\s*([−-]?\d+(?:\.\d+)?)(?![\w/]|\.\d)", text)
        if inequality:
            relation, endpoint = inequality.groups()
            value = float(endpoint.replace("−", "-"))
            if abs(value) <= 1_000_000:
                relation = {"<=": "≤", ">=": "≥"}.get(relation, relation)
                direction = "left" if relation in ("<", "≤") else "right"
                included = relation in ("≤", "≥")
                return {
                    "title": f"Number line for x {relation} {endpoint}",
                    "kind": "inequality_number_line",
                    "items": [{"label": endpoint, "value": value}],
                    "direction": direction,
                    "included": included,
                    "caption": f"The endpoint is {'included' if included else 'excluded'}. The solution extends to the {direction}.",
                }
    geometry=geometry_visual_aid(text,response_language)
    if geometry is not None:
        return geometry
    language_instruction = f"Use simple {response_language} suitable for {class_level}." if response_language != "English" else f"Use simple English suitable for {class_level}."
    prompt = (
        f"{_class_instruction(class_level)}\n{language_instruction}\n\n"
        "Create one visual aid for the Maths lesson below. Return valid JSON only with keys title, kind, items and caption. "
        "kind must be steps, bars, number_line, square_grid, fraction, balance, or coordinate. items must contain 2 to 8 objects, each with short label and numeric value. "
        "Use square_grid for square numbers or square roots: the first value is the total unit cells and must be a perfect square no greater than 100. "
        "Use fraction with the first value as numerator and second as denominator. Use balance with left and right values. "
        "Use coordinate with each item's label formatted exactly as x,y and value as its point order. "
        "For steps, value is the step number. For bars, values show relative quantities. For number_line, values are ordered positions. "
        "Use only values and ideas already present in the lesson; never change the Maths. Keep labels complete and under 140 characters; never cut a sentence mid-word.\n\n"
        f"LESSON:\n{text.strip()}"
    )
    response = _get_client().models.generate_content(model=GEMINI_MODEL, contents=prompt, config=types.GenerateContentConfig(system_instruction=SYSTEM_PROMPT, max_output_tokens=450, thinking_config=types.ThinkingConfig(thinking_budget=0), response_mime_type="application/json"))
    raw = _extract_text(response).strip();data = json.loads(re.sub(r"^```(?:json)?\s*|\s*```$", "", raw, flags=re.IGNORECASE))
    aliases={"fraction_bar":"fraction","fraction_model":"fraction","balance_scale":"balance","equation_balance":"balance","coordinate_plane":"coordinate","graph":"coordinate","grid":"square_grid"}
    kind=aliases.get(str(data.get("kind","")).lower(),str(data.get("kind","")).lower());items=data.get("items")
    if kind not in {"steps","bars","number_line","square_grid","fraction","balance","coordinate"} or not isinstance(items,list) or not 1<=len(items)<=8: raise ValueError("Invalid visual aid")
    cleaned=[]
    for item in items:
        if not isinstance(item,dict): raise ValueError("Invalid visual item")
        label=str(item.get("label",item.get("name",""))).strip()[:160];value=item.get("value",item.get("position",item.get("amount")))
        if isinstance(value,str):
            try: value=float(value)
            except ValueError:
                if kind!="balance": raise ValueError("Invalid visual value")
                value=value.strip()[:30]
        if not label or not isinstance(value,(int,float,str)): raise ValueError("Invalid visual item")
        cleaned.append({"label":label,"value":value})
    if kind=="number_line": cleaned.sort(key=lambda item:item["value"])
    if kind=="square_grid":
        total=int(cleaned[0]["value"]);side=int(total**0.5)
        if total<1 or total>100 or side*side!=total: raise ValueError("Invalid square grid")
    if kind=="fraction":
        if len(cleaned)<2: raise ValueError("Invalid fraction")
        numerator,denominator=int(cleaned[0]["value"]),int(cleaned[1]["value"])
        if denominator<1 or denominator>24 or numerator<0 or numerator>denominator: raise ValueError("Invalid fraction")
    return {"title":str(data.get("title","Visual explanation"))[:80],"kind":kind,"items":cleaned,"caption":str(data.get("caption",""))[:240]}


def fallback_visual_aid(text: str, response_language: str) -> dict:
    """Build a quota-free visual from the lesson text when model output is unavailable."""
    labels = {
        "English": ("Lesson steps", "Follow the explanation one step at a time."),
        "Yoruba": ("Àwọn ìgbésẹ̀ ẹ̀kọ́", "Tẹ̀lé àlàyé náà ní ìgbésẹ̀ kọ̀ọ̀kan."),
        "Igbo": ("Usoro nkuzi", "Soro nkọwa ahụ otu nzọụkwụ n’otu oge."),
        "Hausa": ("Matakan darasi", "Bi bayanin mataki ɗaya bayan ɗaya."),
    }
    title, caption = labels.get(response_language, labels["English"])
    parts = [part.strip(" -:\n\t") for part in re.split(r"\n+|(?=\bStep\s+\d+\b)|(?<=[.!?])\s+", text) if part.strip()]
    if len(parts) < 2:
        words = text.strip().split()
        midpoint = max(1, len(words) // 2)
        parts = [" ".join(words[:midpoint]), " ".join(words[midpoint:])]
    items = [{"label": part[:160], "value": index + 1} for index, part in enumerate(parts[:8]) if part]
    if len(items) < 2:
        items = [{"label": text.strip()[:160] or title, "value": 1}, {"label": caption[:160], "value": 2}]
    return {"title": title, "kind": "steps", "items": items, "caption": caption}


def select_lesson_media(text: str, response_language: str = "English") -> dict:
    """Select only allowlisted free learning media; never return model URLs."""
    lesson=text.lower()
    if response_language == "English" and "round" in lesson and re.search(r"\bnearest\s+(?:ten|10)\b", lesson):
        return {"kind":"video","video_id":"rounding-nearest-ten","title":"Rounding to the nearest ten — worked example: 47","source":"Robo-Teacher"}
    directed_example = re.search(
        r"(?<![\w./−-])3\s*\+\s*(?:\(\s*[-−]\s*5\s*\)|[-−]\s*5\b)"
        r"(?![\w/]|\.\d)"
        r"|\b(?:3|three)\s+plus\s+negative\s+(?:5|five)\b(?![/]|\.\d)",
        lesson,
    )
    if response_language == "English" and directed_example:
        return {
            "kind": "video",
            "video_id": "adding-directed-numbers",
            "title": "Adding directed numbers — worked example: 3 + (−5)",
            "source": "Robo-Teacher",
        }
    fraction_context = re.search(r"\bfractions?\b|\bdenominators?\b|\bsixths?\b|\d+\s*/\s*\d+", lesson)
    addition_context = re.search(r"\b(?:add|adding|addition|plus|sum)\b|\+", lesson)
    # Multiplying numerator and denominator is part of finding equivalent
    # fractions, so that wording must not exclude an addition explanation.
    if response_language == "English" and fraction_context and addition_context and not re.search(r"\b(?:subtract|subtraction)\b", lesson):
        return {"kind":"video","video_id":"adding-unlike-fractions","title":"Adding unlike fractions — worked example: 1/2 + 1/3","source":"Robo-Teacher"}
    catalog=[
        (("fraction","numerator","denominator"),"Fractions Intro","https://phet.colorado.edu/sims/html/fractions-intro/latest/fractions-intro_all.html"),
        (("equation","equal","balance","solve x"),"Equality Explorer","https://phet.colorado.edu/sims/html/equality-explorer-basics/latest/equality-explorer-basics_all.html"),
        (("coordinate","plot","graph","gradient","slope"),"Graphing Lines","https://phet.colorado.edu/sims/html/graphing-lines/latest/graphing-lines_all.html"),
        (("area","rectangle","multiply","factor"),"Area Model Algebra","https://phet.colorado.edu/sims/html/area-model-algebra/latest/area-model-algebra_all.html"),
    ]
    for keywords,title,url in catalog:
        if any(keyword in lesson for keyword in keywords): return {"kind":"simulation","title":title,"url":url,"source":"PhET Interactive Simulations"}
    return worked_example_replay(text)


def worked_example_replay(text: str) -> dict:
    """Build a complete text replay when no curated media is selected."""
    replay_text=re.sub(r"(?i)(?<!^)(?=step\s*\d+\s*[:.])","\n",text)
    replay_text=re.sub(r"(?i)(?<!^)(?=final\s+(?:answer|estimation)\s*[:.])","\n",replay_text)
    # Preserve complete numbered teaching steps; never discard the conclusion
    # just to fit the replay's six-step presentation limit.
    steps=[part.strip() for part in re.split(r"(?i)(?=\bstep\s*\d+\s*[:.]|\bfinal\s+(?:answer|estimation)\s*[:.])",replay_text) if part.strip()]
    if len(steps)==1:
        steps=[part.strip() for part in re.split(r"(?:\n+|(?<=[.!?])\s+)",replay_text) if part.strip()]
    if len(steps)>6:
        group_size=(len(steps)+5)//6
        steps=["\n".join(steps[index:index+group_size]) for index in range(0,len(steps),group_size)]
    return {"kind":"replay","title":"Worked example replay","steps":steps or [text.strip()[:240]],"source":"Robo-Teacher"}


def _media_reply(student_id: str, media_bytes: bytes, mime_type: str, prompt: str, profile_message: str, max_tokens: int = 700) -> tuple[str, float]:
    profile = _safe_profile_update(student_id, profile_message)
    adaptive_context = profile_prompt_context(profile)
    client, start = _get_client(), time.time()
    response = client.models.generate_content(
        model=GEMINI_MODEL,
        contents=[f"{adaptive_context}\n\n{prompt}", types.Part.from_bytes(data=media_bytes, mime_type=mime_type)],
        config=types.GenerateContentConfig(system_instruction=SYSTEM_PROMPT, max_output_tokens=max_tokens, thinking_config=types.ThinkingConfig(thinking_budget=0)),
    )
    return _clean_model_reply(_extract_text(response)), time.time() - start


def get_tutor_image_reply(student_id: str, image_bytes: bytes, mime_type: str, caption: str = "", response_language: str = "English", class_level: str = "JSS2") -> tuple[str, float]:
    if mime_type not in SUPPORTED_IMAGE_MIME_TYPES: raise ValueError("Unsupported image type")
    if not image_bytes or len(image_bytes) > MAX_IMAGE_BYTES: raise ValueError("Image is empty or too large")
    learning_message = caption.strip() or "Please help me understand the Maths problem in this image."
    prompt = f"{_class_instruction(class_level)}\n{_language_instruction(response_language, class_level)}\nThe learner sent a Maths image. Read only the educational content. If unclear, request a clearer photo. Otherwise teach the method step by step.\nLearner caption: {learning_message}"
    return _media_reply(student_id, image_bytes, mime_type, prompt, learning_message)


def get_tutor_audio_reply(student_id: str, audio_bytes: bytes, mime_type: str, response_language: str = "English", class_level: str = "JSS2", reference_context: str = "") -> tuple[str, float]:
    """Understand a learner's voice note and answer the spoken Maths question in text."""
    if mime_type not in SUPPORTED_AUDIO_MIME_TYPES: raise ValueError("Unsupported audio type")
    if not audio_bytes or len(audio_bytes) > MAX_AUDIO_BYTES: raise ValueError("Audio is empty or too large")
    profile_message = "Learner used a voice note for a Maths question."
    prompt = (
        f"{_class_instruction(class_level)} {_language_instruction(response_language, class_level)} Listen to the learner voice note in English, Yorùbá, Igbo, or Hausa with a safety-first transcription rule. Before solving, silently verify every spoken number, sign, operator, and equation term from the audio itself. "
        "Do not infer a number because it makes the Maths easier or seems more likely. Pay special attention to easily confused spoken numbers such as seven versus seventeen, four versus fourteen, six versus sixteen, and similar pairs. "
        "If any number, operator, or important word is muffled, clipped, masked by background noise, or could plausibly have been heard another way, DO NOT solve the problem. Instead say that you may not have heard the question correctly and ask the learner to resend the voice note more clearly or type the equation. "
        "Only when every essential Maths token is clear should you answer the spoken question as a patient teacher and explain the method step by step in text. "
        "Never invent missing words or digits, and do not reproduce unrelated personal information that may be spoken in the recording."
    )
    if reference_context:
        prompt += (
            " For a lesson follow-up, identify the step or ordinal the learner asks about "
            "from the recording before using the reference. The paused lesson step or video transcript "
            "provide context only. If the learner asks about an intermediate move, give the "
            "result of that move first. If the requested move is unclear, ask for clarification."
        )
    return _media_reply(student_id, audio_bytes, mime_type, prompt + reference_context, profile_message)


def _ask(client, history: list, message: str, profile: dict, response_language: str = "English", class_level: str = "JSS2") -> tuple[str, list]:
    chat = client.chats.create(model=GEMINI_MODEL, config=types.GenerateContentConfig(system_instruction=SYSTEM_PROMPT, max_output_tokens=480, thinking_config=types.ThinkingConfig(thinking_budget=0)), history=history)
    response = chat.send_message(f"{profile_prompt_context(profile)}\n\n{_class_instruction(class_level)}\n{_language_instruction(response_language, class_level)}\n\nCurrent student message:\n{message}")
    return _extract_text(response), chat.get_history()
