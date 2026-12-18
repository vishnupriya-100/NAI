
import fitz


def extract_text_from_pdf(file_path: str) -> str:
    """
    Extract text from a government recruitment PDF.
    """

    try:
        document = fitz.open(file_path)

        extracted_text = ""

        for page_number, page in enumerate(document):
            extracted_text += (
                f"\n--- Page {page_number + 1} ---\n"
            )
            extracted_text += page.get_text()

        document.close()

        if not extracted_text.strip():
            return "No readable text found in the PDF."

        return extracted_text

    except Exception as error:
        raise ValueError(
            f"Unable to extract PDF text: {str(error)}"
        )
