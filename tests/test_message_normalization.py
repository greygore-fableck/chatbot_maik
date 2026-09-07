import unittest

from app.routes import normalize_user_message


class MessageNormalizationTests(unittest.TestCase):
    def test_sozialwerk_questions_require_company_context(self):
        self.assertEqual(
            normalize_user_message("Welche Anwendungsfälle siehst du für KI?"),
            "Welche Anwendungsfälle siehst du für KI?",
        )
        self.assertEqual(
            normalize_user_message("Wie könnte man internes Wissen besser zugänglich machen?"),
            "Wie könnte man internes Wissen besser zugänglich machen?",
        )

    def test_sozialwerk_questions_route_with_company_context(self):
        self.assertEqual(
            normalize_user_message("Welche Anwendungsfälle siehst du für KI beim Sozialwerk?"),
            "/sozialwerk_ai_ideas",
        )
        self.assertEqual(
            normalize_user_message("Was findest du am Artikel über Dr. Bartels spannend?"),
            "/sozialwerk_bartels_context",
        )
        self.assertEqual(
            normalize_user_message("Was bringst du für das Sozialwerk mit?"),
            "/sozialwerk_learning_fit",
        )


if __name__ == "__main__":
    unittest.main()
