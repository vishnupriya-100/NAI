
import os
import json
import re
import time

from dotenv import load_dotenv
from google import genai


# Load environment variables from backend/.env
BASE_DIR = os.path.dirname(
    os.path.dirname(
        os.path.dirname(os.path.abspath(__file__))
    )
)

load_dotenv(os.path.join(BASE_DIR, ".env"))


# Gemini configuration
MODEL_NAME = "gemini-3.5-flash-lite"

CHUNK_SIZE = 18000
CHUNK_OVERLAP = 1000

# Reduced retries to avoid long waiting times
MAX_RETRIES = 2
RETRY_DELAYS = [5]


def split_text_into_chunks(text: str) -> list:
    """
    Divide long notification text into overlapping chunks.
    """

    chunks = []
    start = 0

    while start < len(text):

        end = min(start + CHUNK_SIZE, len(text))

        chunks.append(text[start:end])

        if end == len(text):
            break

        start = end - CHUNK_OVERLAP

    return chunks


def analyze_single_chunk(
    client,
    chunk: str,
    chunk_number: int
) -> dict:
    """
    Analyze one notification chunk using Gemini.
    """

    prompt = f"""
You are analyzing an Indian government recruitment notification.

Extract information only from the supplied text.

Return a valid JSON object with this structure:

{{
    "organization": null,
    "recruitment_title": null,
    "number_of_vacancies": null,
    "educational_qualification": null,
    "minimum_age": null,
    "maximum_age": null,
    "application_fee": null,
    "application_start_date": null,
    "application_last_date": null,
    "selection_process": null,
    "official_website": null,
    "post_details": [
        {{
            "post_name": null,
            "department": null,
            "vacancies": null,
            "qualification": null,
            "minimum_age": null,
            "maximum_age": null
        }}
    ]
}}

Rules:
1. Do not invent information.
2. Use null for unavailable information.
3. Extract post-specific eligibility separately.
4. Preserve age limits and qualifications exactly as stated.
5. Do not assume all posts have the same eligibility.
6. If no post details are present, return an empty array.
7. Return valid JSON only.

This is notification chunk number: {chunk_number}

Notification text:
{chunk}
"""

    for attempt in range(MAX_RETRIES):

        try:

            response = client.models.generate_content(
                model=MODEL_NAME,
                contents=prompt,
                config={
                    "response_mime_type": "application/json"
                }
            )

            if not response.text:
                raise ValueError(
                    "Gemini returned an empty response"
                )

            result = json.loads(response.text)

            if not isinstance(result, dict):
                raise ValueError(
                    "Gemini returned an invalid JSON structure"
                )

            return result

        except Exception as error:

            error_message = str(error)

            temporary_error = (
                "503" in error_message
                or "UNAVAILABLE" in error_message
                or "429" in error_message
                or "RESOURCE_EXHAUSTED" in error_message
            )

            if temporary_error and attempt < MAX_RETRIES - 1:

                wait_time = RETRY_DELAYS[attempt]

                print(
                    f"Gemini temporarily unavailable. "
                    f"Retrying chunk {chunk_number} "
                    f"in {wait_time} seconds..."
                )

                time.sleep(wait_time)
                continue

            if temporary_error:

                raise ValueError(
                    f"GEMINI_TEMPORARILY_UNAVAILABLE: "
                    f"Chunk {chunk_number} could not be analyzed. "
                    f"{error_message}"
                )

            raise ValueError(
                f"Gemini analysis failed for chunk "
                f"{chunk_number}: {error_message}"
            )

    raise ValueError(
        f"Unable to analyze chunk {chunk_number}"
    )


def merge_analysis_results(results: list) -> dict:
    """
    Combine information extracted from all chunks.
    """

    final_result = {
        "organization": None,
        "recruitment_title": None,
        "number_of_vacancies": None,
        "educational_qualification": None,
        "minimum_age": None,
        "maximum_age": None,
        "application_fee": None,
        "application_start_date": None,
        "application_last_date": None,
        "selection_process": None,
        "official_website": None,
        "post_details": []
    }

    scalar_fields = [
        "organization",
        "recruitment_title",
        "number_of_vacancies",
        "educational_qualification",
        "minimum_age",
        "maximum_age",
        "application_fee",
        "application_start_date",
        "application_last_date",
        "selection_process",
        "official_website"
    ]

    seen_posts = set()

    for result in results:

        if not isinstance(result, dict):
            continue

        # Merge general recruitment information
        for field in scalar_fields:

            value = result.get(field)

            if (
                final_result[field] is None
                and value is not None
                and value != ""
            ):
                final_result[field] = value

        # Merge individual post information
        for post in result.get("post_details", []):

            if not isinstance(post, dict):
                continue

            post_name = post.get("post_name")

            if not post_name:
                continue

            key = re.sub(
                r"\s+",
                " ",
                str(post_name).strip().lower()
            )

            if key not in seen_posts:

                seen_posts.add(key)

                final_result["post_details"].append(post)

    return final_result


def analyze_notification(text: str) -> dict:
    """
    Analyze complete government recruitment notifications.
    Supports long PDFs using chunk processing.
    """

    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        raise ValueError(
            "Gemini API key not configured"
        )

    if not text or not text.strip():
        raise ValueError(
            "Notification text is empty"
        )

    # Initialize Gemini
    client = genai.Client(api_key=api_key)

    # Divide notification into chunks
    chunks = split_text_into_chunks(text)

    analysis_results = []

    print(f"Total characters: {len(text)}")
    print(f"Total chunks: {len(chunks)}")

    # Analyze each chunk
    for index, chunk in enumerate(chunks, start=1):

        print(
            f"Analyzing chunk {index} of {len(chunks)}..."
        )

        result = analyze_single_chunk(
            client,
            chunk,
            index
        )

        analysis_results.append(result)

    # Combine results
    final_result = merge_analysis_results(
        analysis_results
    )

    # Add processing information
    final_result["analysis_metadata"] = {
        "total_characters": len(text),
        "total_chunks": len(chunks),
        "successfully_analyzed_chunks": len(analysis_results),
        "model_used": MODEL_NAME,
        "analysis_status": "completed"
    }

    return final_result
