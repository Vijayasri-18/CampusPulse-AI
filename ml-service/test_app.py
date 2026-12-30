import unittest

from app import app


class PredictionApiTests(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()

    def test_classifies_required_examples(self):
        examples = (
            ("The workshop was very useful.", "Positive"),
            ("The class was okay.", "Neutral"),
            ("The event was poorly organized.", "Negative"),
            (
                "The teaching was excellent, but classroom facilities need improvement.",
                "Neutral",
            ),
        )

        for feedback, expected_mood in examples:
            with self.subTest(feedback=feedback):
                response = self.client.post(
                    "/predict",
                    json={"feedback": feedback},
                )
                self.assertEqual(response.status_code, 200)
                self.assertEqual(response.get_json()["mood"], expected_mood)

    def test_identifies_multiple_aspects_and_returns_a_short_insight(self):
        response = self.client.post(
            "/predict",
            json={
                "feedback": (
                    "The teaching was excellent, but classroom facilities "
                    "need improvement."
                )
            },
        )

        self.assertEqual(response.status_code, 200)
        result = response.get_json()
        self.assertEqual(result["mood"], "Neutral")
        self.assertEqual(result["aspect"], "Teaching and Facilities")
        self.assertIn("excellent", result["insight"])
        self.assertIn("need improvement", result["insight"])

    def test_uses_general_aspect_when_no_known_aspect_is_mentioned(self):
        response = self.client.post(
            "/predict",
            json={"feedback": "I have a few thoughts to share."},
        )

        self.assertEqual(response.get_json()["aspect"], "General")

    def test_keeps_insight_within_the_short_summary_limit(self):
        feedback = "The instructor explained the lesson clearly. " * 30
        response = self.client.post(
            "/predict",
            json={"feedback": feedback},
        )

        self.assertLessEqual(len(response.get_json()["insight"]), 220)

    def test_rejects_empty_and_oversized_feedback(self):
        empty_response = self.client.post("/predict", json={"feedback": "  "})
        oversized_response = self.client.post(
            "/predict",
            json={"feedback": "x" * 2001},
        )

        self.assertEqual(empty_response.status_code, 400)
        self.assertEqual(oversized_response.status_code, 400)


if __name__ == "__main__":
    unittest.main()
