
from app.jobs.ai_analyzer import analyze_notification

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

    print("\nGEMINI ANALYSIS RESULT\n")
    print(result)

except Exception as error:
    print("Error:", error)
