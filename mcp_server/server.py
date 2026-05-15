import sys
import json
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

sys.path.insert(0, str(Path(__file__).parent.parent / "backend"))

from tools import (
    get_mcp_status,
    search_documents,
    summarize_document,
    ask_rag,
    MCP_LOGS,
    MCP_LAST_QUERY,
    log,
)

app = FastAPI(
    title="MCP Server - Asistente Académico",
    description="Model Context Protocol Server para herramientas académicas",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class SearchRequest(BaseModel):
    query: str
    user_id: int


class SummarizeRequest(BaseModel):
    doc_id: int
    user_id: int


class RAGRequest(BaseModel):
    query: str
    user_id: int


@app.get("/status")
def status():
    result = get_mcp_status()
    result["logs"] = MCP_LOGS[-10:]
    return result


@app.post("/tools/search_documents")
def tool_search(data: SearchRequest):
    log(f"HTTP search_documents: {data.query[:50]}")
    result = search_documents(data.query, data.user_id)
    return result


@app.post("/tools/summarize_document")
def tool_summarize(data: SummarizeRequest):
    log(f"HTTP summarize_document: doc_id={data.doc_id}")
    result = summarize_document(data.doc_id, data.user_id)
    return result


@app.post("/tools/ask_rag")
def tool_rag(data: RAGRequest):
    log(f"HTTP ask_rag: {data.query[:50]}")
    result = ask_rag(data.query, data.user_id)
    return result


@app.get("/tools")
def list_tools():
    return {
        "tools": [
            {
                "name": "search_documents",
                "description": "Buscar fragmentos relevantes en documentos subidos",
                "parameters": {"query": "string", "user_id": "integer"},
            },
            {
                "name": "summarize_document",
                "description": "Resumir un documento subido",
                "parameters": {"doc_id": "integer", "user_id": "integer"},
            },
            {
                "name": "ask_rag",
                "description": "Responder una pregunta usando RAG",
                "parameters": {"query": "string", "user_id": "integer"},
            },
            {
                "name": "get_mcp_status",
                "description": "Obtener estado del servidor MCP",
                "parameters": {},
            },
        ]
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
