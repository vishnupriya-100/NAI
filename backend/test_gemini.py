
import os
import json

from dotenv import load_dotenv
from app.jobs.ai_analyzer import analyze_notification


# Load API key from backend/.env
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
load_dotenv(os.path.join(BASE_DIR, ".env"))


def test_gemini():

    print("\nChecking Gemini API configuration...")

    if not os.getenv("GEMINI_API_KEY"):
        print("Error: Gemini API key not configured.")
        return

    print("Gemini API key found.")
    print("Starting AI notification analysis...\n")

    sample_text = """
    STAFF SELECTION COMMISSION

    Recruitment: Combined Graduate Level Examination

    Educational Qualification: Bachelor's Degree.

    Age Limit: As specified in the official notification.

    Application Fee: Refer to official notification.

    Selection Process: Computer Based Examination.
    """

    try:

        result = analyze_notification(sample_text)

        print("\n========== GEMINI ANALYSIS RESULT ==========\n")

        print(
            json.dumps(
                result,
                indent=4,
                ensure_ascii=False
            )
        )

        print("\n========== TEST COMPLETED ==========\n")

    except Exception as error:

        print("\n========== GEMINI TEST FAILED ==========\n")
        print("Error:", error)


if __name__ == "__main__":
    test_gemini()
