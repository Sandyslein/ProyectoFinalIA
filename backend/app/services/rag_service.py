from google.genai import types

from app.config import settings
from app.services.embedding_service import search_similar


def build_context(sources: list[dict]) -> str:
    fragments = []
    for i, src in enumerate(sources, 1):
        fragments.append(f"[Fuente {i} - Documento {src['document']}]:\n{src['fragment']}")
    return "\n\n".join(fragments)


def ask_rag(query: str, user_id: int) -> tuple[str, list[dict]]:
    from google import genai

    sources = search_similar(query, user_id)
    context = build_context(sources)

    client = genai.Client(api_key=settings.GEMINI_API_KEY)

    system_prompt = (
        "Eres un asistente académico especializado en Ciencia de Datos y Machine Learning. "
        "Responde preguntas basándote ÚNICAMENTE en el contexto proporcionado. "
        "Si no encuentras la respuesta en el contexto, indica que no tienes suficiente información. "
        "Responde en español. Incluye referencias a las fuentes utilizadas."
    )

    user_content = f"Contexto:\n{context}\n\nPregunta: {query}" if context else query

    response = client.models.generate_content(
        model=settings.GEMINI_MODEL,
        contents=user_content,
        config=types.GenerateContentConfig(
            system_instruction=system_prompt,
            temperature=0.3,
        ),
    )

    answer = response.text
    return answer, sources
