
import json
from pathlib import Path
from uuid import UUID, uuid4

from fastapi import APIRouter, UploadFile, File, Form, HTTPException

router = APIRouter(prefix="/documents", tags=["Documents"])

STORAGE_DIR = Path(__file__).resolve().parents[2] / "private_uploads"
STORAGE_DIR.mkdir(parents=True, exist_ok=True)

METADATA_FILE = STORAGE_DIR / "metadata.json"
MAX_FILE_SIZE = 5 * 1024 * 1024

ALLOWED_TYPES = {
    "application/pdf": ".pdf",
    "image/jpeg": ".jpg",
    "image/png": ".png",
}


def read_metadata():
    if not METADATA_FILE.exists():
        return {}

    try:
        return json.loads(METADATA_FILE.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError):
        raise HTTPException(
            status_code=500,
            detail="Could not read document metadata."
        )


def save_metadata(metadata):
    METADATA_FILE.write_text(
        json.dumps(metadata, indent=4),
        encoding="utf-8"
    )


@router.post("/upload")
async def upload_document(
    file: UploadFile = File(...),
    category: str = Form(...)
):
    category = category.strip()

    if not category or len(category) > 100:
        raise HTTPException(status_code=400, detail="Invalid category.")

    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Only PDF, JPG and PNG files are allowed."
        )

    content = await file.read()

    if not content:
        raise HTTPException(status_code=400, detail="File is empty.")

    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=400,
            detail="File must be 5 MB or smaller."
        )

    document_id = str(uuid4())
    stored_name = document_id + ALLOWED_TYPES[file.content_type]
    file_path = STORAGE_DIR / stored_name

    file_path.write_bytes(content)

    try:
        metadata = read_metadata()
        metadata[document_id] = {
            "id": document_id,
            "filename": file.filename or stored_name,
            "stored_name": stored_name,
            "category": category,
            "content_type": file.content_type,
            "size": len(content)
        }
        save_metadata(metadata)
    except Exception:
        file_path.unlink(missing_ok=True)
        raise

    return {
        "id": document_id,
        "filename": file.filename or stored_name,
        "category": category,
        "content_type": file.content_type,
        "size": len(content),
        "message": "Document uploaded successfully."
    }


@router.get("/")
def list_documents():
    metadata = read_metadata()
    documents = []
    known_files = set()

    for item in metadata.values():
        known_files.add(item["stored_name"])
        if (STORAGE_DIR / item["stored_name"]).is_file():
            documents.append(item)

    for path in STORAGE_DIR.iterdir():
        if (
            path.is_file()
            and path.name != METADATA_FILE.name
            and path.name not in known_files
        ):
            documents.append({
                "id": path.stem,
                "filename": path.name,
                "category": "Uncategorized",
                "size": path.stat().st_size
            })

    return documents


@router.put("/{document_id}/category")
def update_document_category(
    document_id: str,
    category: str = Form(...)
):
    try:
        document_id = str(UUID(document_id))
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid document ID.")

    category = category.strip()

    if not category or len(category) > 100:
        raise HTTPException(status_code=400, detail="Invalid category.")

    metadata = read_metadata()
    item = metadata.get(document_id)

    if item is None:
        matches = list(STORAGE_DIR.glob(document_id + ".*"))
        if not matches:
            raise HTTPException(status_code=404, detail="Document not found.")

        path = matches[0]
        item = {
            "id": document_id,
            "filename": path.name,
            "stored_name": path.name,
            "size": path.stat().st_size
        }

    item["category"] = category
    metadata[document_id] = item
    save_metadata(metadata)

    return {
        "message": "Category updated successfully.",
        "document": item
    }


@router.delete("/{document_id}")
def delete_document(document_id: str):
    try:
        document_id = str(UUID(document_id))
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid document ID.")

    metadata = read_metadata()
    item = metadata.get(document_id)

    if item:
        (STORAGE_DIR / item["stored_name"]).unlink(missing_ok=True)
        del metadata[document_id]
        save_metadata(metadata)
        return {"message": "Document deleted successfully."}

    matches = list(STORAGE_DIR.glob(document_id + ".*"))

    if not matches:
        raise HTTPException(status_code=404, detail="Document not found.")

    for path in matches:
        path.unlink(missing_ok=True)

    return {"message": "Document deleted successfully."}


@router.put("/{document_id}/replace")
async def replace_document(
    document_id: str,
    file: UploadFile = File(...)
):
    try:
        document_id = str(UUID(document_id))
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid document ID.")

    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Only PDF, JPG and PNG files are allowed."
        )

    content = await file.read()

    if not content:
        raise HTTPException(status_code=400, detail="File is empty.")

    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=400,
            detail="File must be 5 MB or smaller."
        )

    metadata = read_metadata()
    item = metadata.get(document_id)

    if item is None:
        raise HTTPException(status_code=404, detail="Document not found.")

    old_path = STORAGE_DIR / item["stored_name"]

    if not old_path.is_file():
        raise HTTPException(status_code=404, detail="Stored file not found.")

    new_name = document_id + ALLOWED_TYPES[file.content_type]
    new_path = STORAGE_DIR / new_name

    new_path.write_bytes(content)

    item["stored_name"] = new_name
    item["filename"] = file.filename or new_name
    item["content_type"] = file.content_type
    item["size"] = len(content)

    metadata[document_id] = item

    try:
        save_metadata(metadata)
    except Exception:
        if new_path != old_path:
            new_path.unlink(missing_ok=True)
        raise

    if old_path != new_path:
        old_path.unlink(missing_ok=True)

    return {
        "message": "Document replaced successfully.",
        "document": item
    }
