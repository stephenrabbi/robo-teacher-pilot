"""Build a reproducible private worked-example catalogue, no AI or learner data.
Uses the existing practice generator and curriculum, not live assessment sessions.
"""
import json
import random
import re
import sys
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import curriculum
import practice_generator

OUTPUT = ROOT / "labs/free-avatar/curriculum-examples.json"


def build_catalogue():
    rows = []
    for level, terms in curriculum.CURRICULUM.items():
        for term, topics in terms.items():
            for topic in topics:
                key = f"{level}-{topic}"
                # Isolate deterministic randomness to this build's generator; real
                # practice generation and security/token RNG remain unmodified.
                rng = random.Random(key)
                with patch.object(practice_generator, "secrets", new=type(
                    "ExampleRandom", (), {"choice": staticmethod(rng.choice),
                                          "randbelow": staticmethod(rng.randrange)})()):
                    difficulty = "Challenge" if topic == "Estimation" else "Medium" if topic == "Approximation" else "Easy"
                    question, hint, answer, explanation = practice_generator.generate_question(topic, difficulty)
                lines = [line.strip() for line in explanation.splitlines() if line.strip()]
                steps = [{"title": "Understand the problem", "board": question, "explanation": hint}]
                for index, line in enumerate(lines, 1):
                    content = re.sub(r"^Step \d+:\s*", "", line)
                    steps.append({"title": f"Worked solution {index}", "board": question, "explanation": content})
                rows.append({
                    "id": "curriculum-" + re.sub(r"[^a-z0-9]+", "-", key.lower()).strip("-"),
                    "product": "school", "level": level, "subject": "Mathematics",
                    "topic": topic, "term": term, "source": "repository-practice-generator",
                    "steps": steps, "summary": explanation,
                    "questions": [{"aliases": ["What is the answer?", "What is the solution?"],
                                   "board": question, "text": explanation}],
                    "example": question,
                })
    return rows


def encoded():
    return json.dumps({"schema": 1, "lessons": build_catalogue()}, ensure_ascii=False, indent=2) + "\n"


if __name__ == "__main__":
    content = encoded()
    if "--check" in sys.argv:
        if not OUTPUT.exists() or OUTPUT.read_text(encoding="utf-8") != content:
            raise SystemExit("Curriculum catalogue is stale; regenerate it.")
    else:
        OUTPUT.write_text(content, encoding="utf-8")
    print(f"{len(build_catalogue())} curriculum-slot worked examples")
