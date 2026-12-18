
from eligibility import check_eligibility

job = {
    "minimum_age": 18,
    "maximum_age": 30,
    "qualification": "B.Tech"
}

test_users = [
    {
        "name": "Eligible Candidate",
        "age": 22,
        "qualification": "B.Tech"
    },
    {
        "name": "Underage Candidate",
        "age": 16,
        "qualification": "B.Tech"
    },
    {
        "name": "Overage Candidate",
        "age": 35,
        "qualification": "B.Tech"
    },
    {
        "name": "Missing Age",
        "age": None,
        "qualification": "B.Tech"
    },
    {
        "name": "Different Qualification",
        "age": 22,
        "qualification": "B.Com"
    }
]

for user in test_users:
    result = check_eligibility(user, job)

    print("\nCandidate:", user["name"])
    print("Result:", result["status"])
