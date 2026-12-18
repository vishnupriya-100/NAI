from recommendations import recommend_jobs
from service import jobs


# Sample candidate profile
user = {
    "age": 22,
    "qualification": "Graduation",
    "location": "All India"
}

# Generate recommendations
results = recommend_jobs(user, jobs)

print("\n======================================")
print("       NIYUKTISETU AI")
print("  PERSONALIZED JOB RECOMMENDATIONS")
print("======================================")

print("\nCandidate Profile:")
print("Age:", user["age"])
print("Qualification:", user["qualification"])
print("Preferred Location:", user["location"])

print("\nRecommended Government Jobs:")
print("--------------------------------------")

if results:
    for index, job in enumerate(results, start=1):
        print(f"\n{index}. {job['job_title']}")
        print("Organization:", job["organization"])
        print("Location:", job["location"])
        print("Qualification:", job["qualification"])
        print("Match Score:", job["match_score"], "/ 100")
        print("Matching Reasons:")

        for reason in job["matching_reasons"]:
            print("-", reason)
else:
    print("No matching jobs found.")

print("\nRecommendation process completed.")
