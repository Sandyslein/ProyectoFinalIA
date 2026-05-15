from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from typing import List

from app.database import get_db
from app.models.document import Document
from app.schemas.document import DocumentResponse
from app.middleware.auth_middleware import get_current_user as require_auth
from app.services.document_service import (
    save_upload_file,
    delete_file,
    extract_text,
    split_text,
)
from app.services.embedding_service import add_document_chunks, delete_document_chunks

router = APIRouter(prefix="/documents", tags=["documents"])

ALLOWED_EXTENSIONS = {"pdf", "txt", "docx"}


@router.get("/", response_model=List[DocumentResponse])
def list_documents(
    user: dict = Depends(require_auth),
    db: Session = Depends(get_db),
):
    docs = (
        db.query(Document)
        .filter(Document.user_id == user["user_id"])
        .order_by(Document.created_at.desc())
        .all()
    )
    return [
        DocumentResponse(
            id=d.id,
            user_id=d.user_id,
            filename=d.filename,
            file_type=d.file_type,
            created_at=str(d.created_at) if d.created_at else None,
        )
        for d in docs
    ]


@router.post("/upload", response_model=DocumentResponse)
async def upload_document(
    file: UploadFile = File(...),
    user: dict = Depends(require_auth),
    db: Session = Depends(get_db),
):
    ext = file.filename.split(".")[-1].lower() if "." in file.filename else ""
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Tipo de archivo no soportado. Permitidos: {', '.join(ALLOWED_EXTENSIONS)}",
        )

    content = await file.read()
    filepath = save_upload_file(user["user_id"], file.filename, content)

    doc = Document(
        user_id=user["user_id"],
        filename=file.filename,
        filepath=filepath,
        file_type=ext,
    )
    db.add(doc)
    db.commit()
    db.refresh(doc)

    try:
        text = extract_text(filepath, ext)
        chunks = split_text(text)
        add_document_chunks(doc.id, user["user_id"], chunks)
    except Exception as e:
        pass

    return DocumentResponse(
        id=doc.id,
        user_id=doc.user_id,
        filename=doc.filename,
        file_type=doc.file_type,
        created_at=str(doc.created_at) if doc.created_at else None,
    )


@router.delete("/{doc_id}")
def delete_document(
    doc_id: int,
    user: dict = Depends(require_auth),
    db: Session = Depends(get_db),
):
    doc = (
        db.query(Document)
        .filter(Document.id == doc_id, Document.user_id == user["user_id"])
        .first()
    )
    if not doc:
        raise HTTPException(status_code=404, detail="Documento no encontrado")

    delete_file(doc.filepath)
    delete_document_chunks(doc.id)
    db.delete(doc)
    db.commit()

    return {"message": "Documento eliminado exitosamente"}
