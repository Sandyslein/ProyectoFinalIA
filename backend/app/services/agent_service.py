import json

from app.services.rag_service import ask_rag
from app.services.embedding_service import search_similar
from app.models.document import Document
from app.database import SessionLocal
from app.services.document_service import extract_text


class AcademicAgent:
    def __init__(self):
        self.tools = {
            "buscar_en_documentos": self.search_in_documents,
            "resumir_documento": self.summarize_document,
            "responder_con_rag": self.answer_with_rag,
        }

    def search_in_documents(self, query: str, user_id: int) -> dict:
        results = search_similar(query, user_id, top_k=3)
        fragments = [
            {"documento": r["document"], "fragmento": r["fragment"][:200], "score": r["score"]}
            for r in results
        ]
        return {"tipo": "busqueda", "resultados": fragments}

    def summarize_document(self, doc_id: int, user_id: int) -> dict:
        from google import genai
        from google.genai import types
        from app.config import settings

        db = SessionLocal()
        try:
            doc = db.query(Document).filter(
                Document.id == doc_id,
                Document.user_id == user_id,
            ).first()
            if not doc:
                return {"tipo": "error", "mensaje": "Documento no encontrado"}

            text = extract_text(doc.filepath, doc.file_type)
            preview = text[:4000]

            client = genai.Client(api_key=settings.GEMINI_API_KEY)
            response = client.models.generate_content(
                model=settings.GEMINI_MODEL,
                contents=preview,
                config=types.GenerateContentConfig(
                    system_instruction="Resume el siguiente texto académico en 3-5 oraciones. Responde en español.",
                    temperature=0.3,
                ),
            )
            summary = response.text
            return {"tipo": "resumen", "documento": doc.filename, "resumen": summary}
        finally:
            db.close()

    def answer_with_rag(self, query: str, user_id: int) -> dict:
        answer, sources = ask_rag(query, user_id)
        return {
            "tipo": "rag",
            "respuesta": answer,
            "fuentes": [
                {"documento": s["document"], "fragmento": s["fragment"][:200], "score": s["score"]}
                for s in sources
            ],
        }

    def decide_tool(self, query: str) -> str:
        keywords_summarize = ["resume", "resumir", "resumen", "sintetiza", "síntesis"]
        keywords_search = ["busca", "encuentra", "dónde", "localiza", "search"]

        query_lower = query.lower()

        for kw in keywords_summarize:
            if kw in query_lower:
                return "resumir_documento"

        for kw in keywords_search:
            if kw in query_lower:
                return "buscar_en_documentos"

        return "responder_con_rag"

    async def run(self, query: str, user_id: int) -> dict:
        tool_name = self.decide_tool(query)
        tool_fn = self.tools[tool_name]

        if tool_name == "resumir_documento":
            db = SessionLocal()
            try:
                doc = db.query(Document).filter(
                    Document.user_id == user_id,
                ).first()
                if doc:
                    result = tool_fn(doc_id=doc.id, user_id=user_id)
                else:
                    result = {"tipo": "error", "mensaje": "No hay documentos para resumir"}
            finally:
                db.close()
        else:
            result = tool_fn(query=query, user_id=user_id)

        return {
            "tool_used": tool_name,
            "result": result,
        }
