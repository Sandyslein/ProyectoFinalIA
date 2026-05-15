from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    SECRET_KEY: str = "change-this-to-a-random-secret-key"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    DATABASE_URL: str = "sqlite:///./asistente_academico.db"

    GEMINI_API_KEY: str = ""
    GEMINI_MODEL: str = "gemini-2.0-flash"
    GEMINI_EMBEDDING_MODEL: str = "text-embedding-004"

    MCP_SERVER_URL: str = "http://localhost:8001"

    CHROMA_PERSIST_DIR: str = "./vector_db"
    CHROMA_COLLECTION_NAME: str = "academic_docs"

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
