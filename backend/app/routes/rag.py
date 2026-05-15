from fastapi import APIRouter, Depends

from app.database import get_db
from app.schemas.document import ChatRequest, ChatResponse, SourceFragment
from app.middleware.auth_middleware import get_current_user as require_auth
from app.services.rag_service import ask_rag
from app.services.embedding_service import search_similar

router = APIRouter(prefix="/rag", tags=["rag"])


@router.post("/ask", response_model=ChatResponse)
def rag_ask(
    data: ChatRequest,
    user: dict = Depends(require_auth),
):
    try:
        answer, sources = ask_rag(data.question, user["user_id"])
        return ChatResponse(
            answer=answer,
            sources=[
                SourceFragment(
                    document=s["document"],
                    fragment=s["fragment"][:300],
                    score=s["score"],
                )
                for s in sources
            ],
        )
    except Exception as e:
        return ChatResponse(
            answer=(
                "Error al procesar la consulta RAG. Verifica que:\n"
                "1. GEMINI_API_KEY esté configurada en .env\n"
                "2. Hayas subido al menos un documento\n\n"
                f"Detalle: {str(e)}"
            ),
            sources=[],
        )


@router.post("/search")
def rag_search(
    data: ChatRequest,
    user: dict = Depends(require_auth),
):
    try:
        results = search_similar(data.question, user["user_id"], top_k=5)
        return {
            "query": data.question,
            "results": [
                {
                    "document": r["document"],
                    "fragment": r["fragment"][:300],
                    "score": r["score"],
                }
                for r in results
            ],
        }
    except Exception as e:
        return {
            "query": data.question,
            "results": [],
            "error": str(e),
        }


@router.get("/status")
def rag_status():
    return {
        "status": "ready",
        "description": "Sistema RAG para consultas académicas",
        "chunks_available": True,
        "embedding_model": "text-embedding-004",
    }
