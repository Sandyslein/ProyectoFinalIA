import httpx

from app.config import settings


class MCPClient:
    def __init__(self):
        self.base_url = settings.MCP_SERVER_URL
        self.last_query = None
        self.logs = []

    MAX_LOGS = 50

    async def _call(self, endpoint: str, data: dict | None = None) -> dict:
        url = f"{self.base_url}{endpoint}"
        self.last_query = f"{endpoint}: {data}"
        self.logs.append(f"[{len(self.logs) + 1}] Llamada a {url}")
        if len(self.logs) > self.MAX_LOGS:
            self.logs = self.logs[-self.MAX_LOGS:]

        try:
            async with httpx.AsyncClient(timeout=60.0) as client:
                if data:
                    resp = await client.post(url, json=data)
                else:
                    resp = await client.get(url)
                resp.raise_for_status()
                return resp.json()
        except httpx.RequestError as e:
            self.logs.append(f"[{len(self.logs) + 1}] Error: {str(e)}")
            if len(self.logs) > self.MAX_LOGS:
                self.logs = self.logs[-self.MAX_LOGS:]
            return {"error": f"No se pudo conectar al MCP Server: {str(e)}"}

    async def search_documents(self, query: str, user_id: int) -> dict:
        return await self._call("/tools/search_documents", {
            "query": query,
            "user_id": user_id,
        })

    async def summarize_document(self, doc_id: int, user_id: int) -> dict:
        return await self._call("/tools/summarize_document", {
            "doc_id": doc_id,
            "user_id": user_id,
        })

    async def ask_rag(self, query: str, user_id: int) -> dict:
        return await self._call("/tools/ask_rag", {
            "query": query,
            "user_id": user_id,
        })

    async def get_status(self) -> dict:
        result = await self._call("/status")
        result["last_query"] = self.last_query
        result["logs"] = self.logs[-10:]
        return result


mcp_client = MCPClient()
