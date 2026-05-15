from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.history import ChatHistory
from app.schemas.document import ChatRequest, ChatResponse, SourceFragment
from app.middleware.auth_middleware import get_current_user as require_auth
from app.services.agent_service import AcademicAgent
from app.services.mcp_client import mcp_client

router = APIRouter(prefix="/chat", tags=["chat"])


@router.post("/ask", response_model=ChatResponse)
async def ask_question(
    data: ChatRequest,
    user: dict = Depends(require_auth),
    db: Session = Depends(get_db),
):
    question = data.question
    answer = ""
    sources_data = []

    try:
        mcp_result = await mcp_client.ask_rag(question, user["user_id"])

        if "error" not in mcp_result:
            answer = mcp_result.get("respuesta", "")
            sources_data = mcp_result.get("fuentes", [])
        else:
            agent = AcademicAgent()
            result = await agent.run(question, user["user_id"])
            rag_result = result.get("result", {})

            if rag_result.get("tipo") in ("rag", "resumen", "busqueda"):
                answer = rag_result.get("respuesta") or rag_result.get("resumen") or ""
                raw_sources = rag_result.get("fuentes") or rag_result.get("resultados") or []
                sources_data = [
                    {
                        "documento": s.get("documento", ""),
                        "fragmento": s.get("fragmento", "")[:200],
                        "score": s.get("score", 0.0),
                    }
                    for s in raw_sources
                ]
            else:
                from app.services.rag_service import ask_rag as rag_query
                answer, sources = rag_query(question, user["user_id"])
                sources_data = [
                    {"documento": s["document"], "fragmento": s["fragment"][:200], "score": s["score"]}
                    for s in sources
                ]
    except Exception as e:
        answer = (
            "No pude procesar tu consulta. Verifica que:\n"
            "1. Hayas configurado GEMINI_API_KEY en el archivo .env\n"
            "2. El MCP Server esté corriendo (puerto 8001)\n"
            "3. Hayas subido al menos un documento\n\n"
            f"Detalle del error: {str(e)}"
        )
        sources_data = []

    import json
    chat_entry = ChatHistory(
        user_id=user["user_id"],
        question=question,
        answer=answer,
        sources=json.dumps(sources_data, ensure_ascii=False),
    )
    db.add(chat_entry)
    db.commit()

    return ChatResponse(
        answer=answer,
        sources=[
            SourceFragment(
                document=s.get("documento", ""),
                fragment=s.get("fragmento", ""),
                score=s.get("score", 0.0),
            )
            for s in sources_data
        ],
    )
