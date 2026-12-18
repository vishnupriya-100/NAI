
from typing import List


def recommend_jobs(user: dict, jobs: List[dict]) -> List[dict]:

    recommendations = []

    user_qualification = (
        user.get("qualification") or ""
    ).strip().lower()

    user_age = user.get("age")

    preferred_location = (
        user.get("location") or ""
    ).strip().lower()

    for job in jobs:

        score = 0
        reasons = []

        required_qualification = (
            job.get("qualification") or ""
        ).strip().lower()

        if (
            user_qualification
            and required_qualification
            and user_qualification == required_qualification
        ):
            score += 50
            reasons.append("Educational qualification matches")

        minimum_age = job.get("minimum_age")
        maximum_age = job.get("maximum_age")

        if (
            user_age is not None
            and minimum_age is not None
            and maximum_age is not None
        ):
            if minimum_age <= user_age <= maximum_age:
                score += 30
                reasons.append("Age requirement satisfied")

        job_location = (
            job.get("location") or ""
        ).strip().lower()

        if (
            preferred_location
            and job_location
            and (
                preferred_location == job_location
                or job_location == "all india"
            )
        ):
            score += 20
            reasons.append("Preferred location matches")

        if score > 0:
            recommendations.append({
                "job_id": job.get("id"),
                "job_title": job.get("title"),
                "organization": job.get("organization"),
                "location": job.get("location"),
                "qualification": job.get("qualification"),
                "match_score": score,
                "matching_reasons": reasons
            })

    recommendations.sort(
        key=lambda item: item["match_score"],
        reverse=True
    )

    return recommendations
