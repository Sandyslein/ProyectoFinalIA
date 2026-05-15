# Chat schemas are defined in app.schemas.document
# This file is kept for package structure and potential re-exports

from app.schemas.document import ChatRequest, ChatResponse, SourceFragment

__all__ = ["ChatRequest", "ChatResponse", "SourceFragment"]
