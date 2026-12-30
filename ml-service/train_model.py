from pathlib import Path

import joblib
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    precision_recall_fscore_support,
)
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline

DATA_PATH = Path(__file__).resolve().parent / "data" / "student_feedback.csv"
MODEL_PATH = Path(__file__).resolve().parent / "model.joblib"
MOODS = {"Positive", "Neutral", "Negative"}


def train_model(data_path=DATA_PATH, model_path=MODEL_PATH):
    data = pd.read_csv(data_path)
    if not {"feedback", "mood"}.issubset(data.columns):
        raise ValueError("Training CSV must have feedback and mood columns.")

    data = data.dropna(subset=["feedback", "mood"])
    data["feedback"] = data["feedback"].astype(str).str.strip()
    data["mood"] = data["mood"].astype(str).str.strip()
    data = data[data["feedback"] != ""]

    if set(data["mood"].unique()) != MOODS:
        raise ValueError("Training data must contain Positive, Neutral, and Negative labels.")

    features = data["feedback"]
    labels = data["mood"]
    train_feedback, test_feedback, train_moods, test_moods = train_test_split(
        features,
        labels,
        test_size=0.25,
        random_state=42,
        stratify=labels,
    )

    model = Pipeline(
        [
            (
                "tfidf",
                TfidfVectorizer(
                    lowercase=True,
                    ngram_range=(1, 2),
                    sublinear_tf=True,
                ),
            ),
            (
                "classifier",
                LogisticRegression(max_iter=1000, random_state=42),
            ),
        ]
    )
    model.fit(train_feedback, train_moods)
    predictions = model.predict(test_feedback)
    label_order = sorted(MOODS)
    precision, recall, f1_score, _ = precision_recall_fscore_support(
        test_moods,
        predictions,
        labels=label_order,
        average="macro",
        zero_division=0,
    )
    print(f"Training samples: {len(train_feedback)}")
    print(f"Testing samples: {len(test_feedback)}")
    print(f"Accuracy: {accuracy_score(test_moods, predictions):.4f}")
    print(f"Macro precision: {precision:.4f}")
    print(f"Macro recall: {recall:.4f}")
    print(f"Macro F1-score: {f1_score:.4f}")
    print("\nClassification report:")
    print(
        classification_report(
            test_moods,
            predictions,
            labels=label_order,
            zero_division=0,
        )
    )
    print(f"Confusion matrix (labels: {label_order}):")
    print(confusion_matrix(test_moods, predictions, labels=label_order))

    model.fit(features, labels)
    model_path.parent.mkdir(parents=True, exist_ok=True)
    joblib.dump(model, model_path)
    print(f"Trained model saved to {model_path}")
    return model


if __name__ == "__main__":
    train_model()
