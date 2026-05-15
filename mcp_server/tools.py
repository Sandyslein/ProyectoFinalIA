import os
import sys
import json
from pathlib import Path

from dotenv import load_dotenv

load_dotenv()

sys.path.insert(0, str(Path(__file__).parent.parent / "backend"))
os.environ.setdefault("GEMINI_API_KEY", os.getenv("GEMINI_API_KEY", ""))
os.environ.setdefault("CHROMA_PERSIST_DIR", os.getenv("CHROMA_PERSIST_DIR", "./vector_db"))

MCP_LOGS = []
MCP_LAST_QUERY = None


def log(msg: str):
    global MCP_LOGS
    MCP_LOGS.append(f"[{len(MCP_LOGS) + 1}] {msg}")
    if len(MCP_LOGS) > 100:
        MCP_LOGS = MCP_LOGS[-50:]


def get_mcp_status() -> dict:
    return {
        "active": True,
        "tools": [
            "search_documents",
            "summarize_document",
            "ask_rag",
            "get_mcp_status",
        ],
    }


def search_documents(query: str, user_id: int) -> dict:
    log(f"search_documents called: query='{query}', user_id={user_id}")
    global MCP_LAST_QUERY
    MCP_LAST_QUERY = f"search_documents: {query[:50]}"

    try:
        from app.services.embedding_service import search_similar
        results = search_similar(query, user_id, top_k=3)
        return {
            "success": True,
            "results": [
                {
                    "documento": r["document"],
                    "fragmento": r["fragment"][:300],
                    "score": r["score"],
                }
                for r in results
            ],
        }
    except Exception as e:
        log(f"Error in search_documents: {str(e)}")
        return {"success": False, "error": str(e)}


def summarize_document(doc_id: int, user_id: int) -> dict:
    log(f"summarize_document called: doc_id={doc_id}, user_id={user_id}")
    global MCP_LAST_QUERY
    MCP_LAST_QUERY = f"summarize_document: doc_id={doc_id}"

    try:
        from google import genai
        from google.genai import types
        from app.config import settings
        from app.database import SessionLocal
        from app.models.document import Document
        from app.services.document_service import extract_text

        client = genai.Client(api_key=settings.GEMINI_API_KEY)

        db = SessionLocal()
        try:
            doc = db.query(Document).filter(
                Document.id == doc_id,
                Document.user_id == user_id,
            ).first()
            if not doc:
                return {"success": False, "error": "Documento no encontrado"}

            text = extract_text(doc.filepath, doc.file_type)
            preview = text[:4000]

            response = client.models.generate_content(
                model=settings.GEMINI_MODEL,
                contents=preview,
                config=types.GenerateContentConfig(
                    system_instruction="Resume el siguiente texto académico en 3-5 oraciones. Responde en español.",
                    temperature=0.3,
                ),
            )
            summary = response.text
            return {"success": True, "filename": doc.filename, "summary": summary}
        finally:
            db.close()
    except Exception as e:
        log(f"Error in summarize_document: {str(e)}")
        return {"success": False, "error": str(e)}


def ask_rag(query: str, user_id: int) -> dict:
    log(f"ask_rag called: query='{query[:50]}', user_id={user_id}")
    global MCP_LAST_QUERY
    MCP_LAST_QUERY = f"ask_rag: {query[:50]}"

    try:
        from app.services.rag_service import ask_rag as rag_query
        answer, sources = rag_query(query, user_id)
        return {
            "success": True,
            "respuesta": answer,
            "fuentes": [
                {
                    "documento": s["document"],
                    "fragmento": s["fragment"][:300],
                    "score": s["score"],
                }
                for s in sources
            ],
        }
    except Exception as e:
        log(f"Error in ask_rag: {str(e)}")
        return {"success": False, "error": str(e)}
