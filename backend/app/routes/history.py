from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.database import get_db
from app.models.history import ChatHistory
from app.schemas.document import HistoryResponse
from app.middleware.auth_middleware import get_current_user as require_auth

router = APIRouter(prefix="/history", tags=["history"])


@router.get("/", response_model=List[HistoryResponse])
def list_history(
    user: dict = Depends(require_auth),
    db: Session = Depends(get_db),
):
    entries = (
        db.query(ChatHistory)
        .filter(ChatHistory.user_id == user["user_id"])
        .order_by(ChatHistory.created_at.desc())
        .limit(50)
        .all()
    )
    return [
        HistoryResponse(
            id=e.id,
            question=e.question,
            answer=e.answer,
            sources=e.sources,
            created_at=str(e.created_at) if e.created_at else None,
        )
        for e in entries
    ]


@router.get("/{entry_id}", response_model=HistoryResponse)
def get_history_entry(
    entry_id: int,
    user: dict = Depends(require_auth),
    db: Session = Depends(get_db),
):
    entry = (
        db.query(ChatHistory)
        .filter(
            ChatHistory.id == entry_id,
            ChatHistory.user_id == user["user_id"],
        )
        .first()
    )
    if not entry:
        raise HTTPException(status_code=404, detail="Entrada no encontrada")

    return HistoryResponse(
        id=entry.id,
        question=entry.question,
        answer=entry.answer,
        sources=entry.sources,
        created_at=str(entry.created_at) if entry.created_at else None,
    )


@router.delete("/{entry_id}")
def delete_history_entry(
    entry_id: int,
    user: dict = Depends(require_auth),
    db: Session = Depends(get_db),
):
    entry = (
        db.query(ChatHistory)
        .filter(
            ChatHistory.id == entry_id,
            ChatHistory.user_id == user["user_id"],
        )
        .first()
    )
    if not entry:
        raise HTTPException(status_code=404, detail="Entrada no encontrada")

    db.delete(entry)
    db.commit()
    return {"message": "Entrada eliminada exitosamente"}
