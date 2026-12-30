import os
from pathlib import Path

import joblib
from flask import Flask, jsonify, request

from insights import analyze_feedback

MODEL_PATH = Path(__file__).resolve().parent / "model.joblib"

if not MODEL_PATH.exists():
    raise RuntimeError(
        "Trained model not found. Run `python train_model.py` in ml-service first."
    )

model = joblib.load(MODEL_PATH)
app = Flask(__name__)


@app.post("/predict")
def predict():
    payload = request.get_json(silent=True)
    feedback = payload.get("feedback") if isinstance(payload, dict) else None

    if not isinstance(feedback, str) or not feedback.strip():
        return jsonify(error="Feedback must be a non-empty string."), 400

    if len(feedback) > 2000:
        return jsonify(error="Feedback must be 2000 characters or fewer."), 400

    normalized_feedback = feedback.strip()
    mood = model.predict([normalized_feedback])[0]
    return jsonify(
        mood=mood,
        **analyze_feedback(normalized_feedback),
    )


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=int(os.environ.get("PORT", "5000")),
    )
