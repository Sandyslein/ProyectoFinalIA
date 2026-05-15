from pydantic import BaseModel, Field
from typing import Optional


class DocumentResponse(BaseModel):
    id: int
    user_id: int
    filename: str
    file_type: str
    created_at: Optional[str] = None

    class Config:
        from_attributes = True


class ChatRequest(BaseModel):
    question: str = Field(..., min_length=1, max_length=2000)


class SourceFragment(BaseModel):
    document: str
    fragment: str
    score: float


class ChatResponse(BaseModel):
    answer: str
    sources: list[SourceFragment] = []


class HistoryResponse(BaseModel):
    id: int
    question: str
    answer: str
    sources: Optional[str] = None
    created_at: Optional[str] = None

    class Config:
        from_attributes = True


class MCPStatusResponse(BaseModel):
    active: bool
    tools: list[str] = []
    last_query: Optional[str] = None
    logs: list[str] = []
