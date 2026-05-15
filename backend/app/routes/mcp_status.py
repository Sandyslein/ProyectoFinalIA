from fastapi import APIRouter, Depends

from app.schemas.document import MCPStatusResponse
from app.middleware.auth_middleware import get_current_user as require_auth
from app.services.mcp_client import mcp_client

router = APIRouter(prefix="/mcp", tags=["mcp"])


@router.get("/status", response_model=MCPStatusResponse)
async def get_mcp_status(user: dict = Depends(require_auth)):
    result = await mcp_client.get_status()
    return MCPStatusResponse(
        active=result.get("active", False),
        tools=result.get("tools", []),
        last_query=result.get("last_query"),
        logs=result.get("logs", []),
    )
