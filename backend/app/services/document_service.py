import os
from pathlib import Path

from PyPDF2 import PdfReader
from docx import Document as DocxDocument

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

CHUNK_SIZE = 500
CHUNK_OVERLAP = 50


def extract_text_from_pdf(filepath: str) -> str:
    reader = PdfReader(filepath)
    text = []
    for page in reader.pages:
        page_text = page.extract_text()
        if page_text:
            text.append(page_text)
    return "\n".join(text)


def extract_text_from_docx(filepath: str) -> str:
    doc = DocxDocument(filepath)
    return "\n".join([p.text for p in doc.paragraphs if p.text])


def extract_text_from_txt(filepath: str) -> str:
    with open(filepath, "r", encoding="utf-8", errors="replace") as f:
        return f.read()


def extract_text(filepath: str, file_type: str) -> str:
    if file_type == "pdf":
        return extract_text_from_pdf(filepath)
    elif file_type == "docx":
        return extract_text_from_docx(filepath)
    elif file_type == "txt":
        return extract_text_from_txt(filepath)
    else:
        raise ValueError(f"Unsupported file type: {file_type}")


def split_text(text: str, chunk_size: int = CHUNK_SIZE, overlap: int = CHUNK_OVERLAP) -> list[str]:
    chunks = []
    start = 0
    while start < len(text):
        end = start + chunk_size
        chunk = text[start:end]
        if chunk:
            chunks.append(chunk)
        start = end - overlap
        if start >= len(text):
            break
    return chunks


def save_upload_file(user_id: int, filename: str, file_content: bytes) -> str:
    user_dir = UPLOAD_DIR / str(user_id)
    user_dir.mkdir(exist_ok=True)

    filepath = user_dir / filename
    with open(filepath, "wb") as f:
        f.write(file_content)

    return str(filepath)


def delete_file(filepath: str):
    if os.path.exists(filepath):
        os.remove(filepath)
