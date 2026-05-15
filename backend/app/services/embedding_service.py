import chromadb
from chromadb.config import Settings as ChromaSettings

from app.config import settings

chroma_client = chromadb.PersistentClient(
    path=settings.CHROMA_PERSIST_DIR,
    settings=ChromaSettings(anonymized_telemetry=False),
)

collection = chroma_client.get_or_create_collection(
    name=settings.CHROMA_COLLECTION_NAME,
)


def get_embedding(text: str) -> list[float]:
    from google import genai
    client = genai.Client(api_key=settings.GEMINI_API_KEY)
    response = client.models.embed_content(
        model=settings.GEMINI_EMBEDDING_MODEL,
        contents=text,
    )
    return response.embeddings[0].values


def add_document_chunks(
    doc_id: int,
    user_id: int,
    chunks: list[str],
):
    embeddings = []
    metadatas = []
    ids = []

    for i, chunk in enumerate(chunks):
        emb = get_embedding(chunk)
        embeddings.append(emb)
        metadatas.append({
            "doc_id": str(doc_id),
            "user_id": str(user_id),
            "chunk_index": str(i),
        })
        ids.append(f"doc_{doc_id}_chunk_{i}")

    if embeddings:
        collection.add(
            embeddings=embeddings,
            documents=chunks,
            metadatas=metadatas,
            ids=ids,
        )


def search_similar(query: str, user_id: int, top_k: int = 5) -> list[dict]:
    query_emb = get_embedding(query)

    results = collection.query(
        query_embeddings=[query_emb],
        n_results=top_k,
        where={"user_id": str(user_id)},
    )

    sources = []
    if results["documents"] and results["documents"][0]:
        for i, doc in enumerate(results["documents"][0]):
            meta = results["metadatas"][0][i] if results["metadatas"] else {}
            distance = results["distances"][0][i] if results["distances"] else 0
            sources.append({
                "document": meta.get("doc_id", "unknown"),
                "fragment": doc,
                "score": 1.0 - distance,
            })

    return sources


def delete_document_chunks(doc_id: int):
    collection.delete(
        where={"doc_id": str(doc_id)}
    )
