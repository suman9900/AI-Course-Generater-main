from flask import Flask, request, jsonify
from flask_cors import CORS
from openai_utils import generate_mcq
from youtube_utils import search_youtube
import random
import time
import traceback

app = Flask(__name__)
CORS(app)

# -----------------------------
# ROUTE: Generate MCQ questions
# -----------------------------
@app.route("/api/generate", methods=["POST"])
def generate():
    data = request.json
    topic = data.get("topic")
    if not topic:
        return jsonify({"error": "Topic is required"}), 400

    try:
        print(f"📘 Generating questions for topic: {topic}")
        questions = generate_mcq(topic)

        if not questions:
            raise ValueError("No questions returned from OpenAI")

        # Assign IDs to each question
        for idx, q in enumerate(questions):
            q["id"] = idx

        print(f"✅ Generated {len(questions)} questions successfully.")
        return jsonify({"questions": questions})

    except Exception as e:
        print("❌ ERROR in /api/generate:", e)
        traceback.print_exc()  # Shows detailed Python error in terminal
        return jsonify({"error": str(e)}), 500


# -----------------------------
# ROUTE: Evaluate submitted answers
# -----------------------------
@app.route("/api/evaluate", methods=["POST"])
def evaluate():
    data = request.json
    topic = data.get("topic", "")
    questions = data.get("questions", [])
    answers = data.get("answers", {})

    wrong = []
    results = []
    correct_count = 0

    for i, q in enumerate(questions):
        correct = q.get("correct_index")
        chosen = answers.get(str(i)) or answers.get(i)

        try:
            chosen = int(chosen)
        except:
            chosen = None

        # Store each question result
        is_correct = chosen == correct
        results.append({
            "question": q.get("question"),
            "options": q.get("options"),
            "correct_index": correct,
            "chosen_index": chosen,
            "explanation": q.get("explanation", ""),
            "is_correct": is_correct
        })

        if is_correct:
            correct_count += 1
        else:
            query = f"{topic} {q.get('question')} explanation"
            videos = search_youtube(query)
            wrong.append({
                "question": q.get("question"),
                "correct_index": correct,
                "explanation": q.get("explanation", ""),
                "videos": videos
            })

    total = len(questions)
    result = {
        "correct_count": correct_count,
        "wrong_count": len(wrong),
        "total": total,
        "results": results,  # ✅ full question-by-question breakdown
        "wrong": wrong
    }
    return jsonify(result)


# -----------------------------
# Run Flask
# -----------------------------
if __name__ == "__main__":
    app.run(debug=True, port=5000)
