import os
import json
import random
from openai import OpenAI
from dotenv import load_dotenv

# Load environment variables
load_dotenv()
client = OpenAI(api_key=os.getenv("OPENAI_API"))

def generate_mcq(topic, num_questions=5):
    """
    Generate multiple-choice questions (MCQs) about a given topic.
    Returns a JSON list with: question, options, correct_index, explanation.
    """

    random_id = random.randint(1, 100000)

    prompt = f"""
    Generate {num_questions} unique multiple-choice questions about "{topic}".
    Each question must include:
    - "question": a clear question string
    - "options": an array of exactly 4 answer options
    - "correct_index": the index (0–3) of the correct option
    - "explanation": a short explanation (1–2 sentences)
    Respond ONLY with a valid JSON array of questions — no text before or after.
    Random ID: {random_id}
    """

    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.6,
            response_format={"type": "json_object"}  # ✅ Forces proper JSON
        )

        text = response.choices[0].message.content.strip()
        print("✅ OpenAI raw response:\n", text)

        # Parse JSON safely
        data = json.loads(text)

        if isinstance(data, dict) and "questions" in data:
            return data["questions"]
        elif isinstance(data, list):
            return data
        else:
            print("⚠️ Unexpected response format:", type(data))
            return []

    except Exception as e:
        print("❌ Error calling OpenAI API:", e)
        return []
