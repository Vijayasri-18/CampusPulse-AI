import unittest

from insights import analyze_feedback, identify_aspect


class AspectIdentificationTests(unittest.TestCase):
    def test_teaching_synonyms(self):
        examples = (
            "The faculty members are helpful.",
            "Supportive staff explained the grading criteria.",
            "My mentors gave useful advice.",
            "The explanation of difficult topics was clear.",
            "Teaching methods need to be more interactive.",
            "Assignments are returned promptly.",
            "Examinations need clearer instructions.",
            "Academic support is available after class.",
        )

        for feedback in examples:
            with self.subTest(feedback=feedback):
                self.assertEqual(identify_aspect(feedback), "Teaching")

    def test_infrastructure_synonyms_and_sentence_structures(self):
        examples = (
            "Wi-Fi is unreliable.",
            "Connectivity drops frequently.",
            "We had no electricity in the evening.",
            "The campus roads need repairs.",
            "The campus buildings need better maintenance.",
            "Our network is unavailable.",
        )

        for feedback in examples:
            with self.subTest(feedback=feedback):
                self.assertEqual(identify_aspect(feedback), "Infrastructure")

    def test_event_synonyms(self):
        examples = (
            "The symposium brought students together.",
            "Our hackathon was well organized.",
            "Cultural programs are held every semester.",
            "Students can join several competitions.",
            "Workshops and seminars provide useful practice.",
        )

        for feedback in examples:
            with self.subTest(feedback=feedback):
                self.assertEqual(identify_aspect(feedback), "Events")

    def test_facilities_synonyms(self):
        examples = (
            "The canteen food is affordable.",
            "Drinking water is not available on this floor.",
            "The washrooms are clean.",
            "Library resources are useful for independent study.",
            "Lab equipment needs regular maintenance.",
            "Transport to campus is unreliable.",
            "There is not enough seating in the study area.",
        )

        for feedback in examples:
            with self.subTest(feedback=feedback):
                self.assertEqual(identify_aspect(feedback), "Facilities")

    def test_multiple_aspects_are_returned_in_consistent_order(self):
        feedback = (
            "Faculty explanations were clear, Wi-Fi was unreliable, "
            "the hackathon was useful, and the canteen needs more seating."
        )

        self.assertEqual(
            identify_aspect(feedback),
            "Teaching and Infrastructure and Events and Facilities",
        )
        self.assertEqual(
            identify_aspect("Wi-Fi is unreliable in the library."),
            "Infrastructure and Facilities",
        )

    def test_general_feedback_and_non_aspect_word_matches(self):
        examples = (
            "I have a few thoughts to share.",
            "The classical performance helped build confidence.",
            "The networking group shared food for thought.",
            "We are building a roadmap for student success.",
            "Of course, I appreciate the feedback.",
        )

        for feedback in examples:
            with self.subTest(feedback=feedback):
                self.assertEqual(identify_aspect(feedback), "General")

    def test_analysis_response_fields_and_insight_are_preserved(self):
        result = analyze_feedback("The canteen food is affordable.")

        self.assertEqual(set(result), {"aspect", "insight"})
        self.assertEqual(result["aspect"], "Facilities")
        self.assertEqual(
            result["insight"],
            "Facilities: The canteen food is affordable.",
        )


if __name__ == "__main__":
    unittest.main()
