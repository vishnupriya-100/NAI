
from typing import Optional


def check_age_eligibility(
    user_age: Optional[int],
    minimum_age: Optional[int],
    maximum_age: Optional[int]
):
    if user_age is None:
        return "NEEDS REVIEW", "User age is missing."

    if minimum_age is None or maximum_age is None:
        return "NEEDS REVIEW", "Age limits are incomplete."

    if user_age < minimum_age:
        return "NOT ELIGIBLE", (
            f"Minimum required age is {minimum_age}."
        )

    if user_age > maximum_age:
        return "NOT ELIGIBLE", (
            f"Maximum allowed age is {maximum_age}."
        )

    return "ELIGIBLE", "Age requirement satisfied."


def check_qualification(
    user_qualification: Optional[str],
    required_qualification: Optional[str]
):
    if not user_qualification or not required_qualification:
        return "NEEDS REVIEW", "Qualification information is missing."

    user_qualification = user_qualification.lower().strip()
    required_qualification = required_qualification.lower().strip()

    if user_qualification == required_qualification:
        return "ELIGIBLE", "Educational qualification matches."

    # Basic matching only; equivalence must be verified
    return "NEEDS REVIEW", (
        "Qualification equivalence needs verification."
    )


def check_eligibility(user: dict, job: dict):
    """
    Check a user's basic eligibility for a government job.
    """

    age_status, age_message = check_age_eligibility(
        user.get("age"),
        job.get("minimum_age"),
        job.get("maximum_age")
    )

    qualification_status, qualification_message = (
        check_qualification(
            user.get("qualification"),
            job.get("qualification")
        )
    )

    statuses = [age_status, qualification_status]

    if "NOT ELIGIBLE" in statuses:
        final_status = "NOT ELIGIBLE"
    elif "NEEDS REVIEW" in statuses:
        final_status = "NEEDS REVIEW"
    else:
        final_status = "ELIGIBLE"

    return {
        "status": final_status,
        "checks": {
            "age": {
                "status": age_status,
                "message": age_message
            },
            "qualification": {
                "status": qualification_status,
                "message": qualification_message
            }
        },
        "disclaimer": (
            "This is a preliminary eligibility check. "
            "Verify the official recruitment notification "
            "for age relaxations, category rules and other conditions."
        )
    }
