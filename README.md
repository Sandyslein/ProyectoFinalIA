# Asistente Académico IA

Sistema web con agente de inteligencia artificial, sistema RAG (Retrieval-Augmented Generation), búsqueda vectorial y MCP Server para consultas académicas en Ciencia de Datos y Machine Learning.

**Entrega:** 27 de mayo de 2026

---

## Arquitectura

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Frontend   │────▶│   Backend    │────▶│  MCP Server  │
│  React+Vite  │◀────│   FastAPI    │◀────│   Python     │
└──────────────┘     └──────┬───────┘     └──────────────┘
                            │
                    ┌───────┴───────┐
                    │   ChromaDB    │
                    │  (vectores)   │
                    └───────────────┘
                            │
                    ┌───────┴───────┐
                    │    SQLite     │
                    │  (usuarios,   │
                    │   historial)  │
                    └───────────────┘
```

### Flujo del sistema

1. Usuario se registra e inicia sesión (JWT)
2. Sube documentos PDF, TXT o DOCX
3. El backend extrae texto, lo divide en chunks y crea embeddings (OpenAI)
4. Los embeddings se almacenan en ChromaDB
5. Usuario escribe una pregunta en el chat
6. El agente IA decide qué herramienta usar
7. Se consulta MCP Server o se usa RAG directamente
8. ChromaDB devuelve fragmentos relevantes
9. OpenAI genera respuesta con contexto
10. Se muestra respuesta + fuentes en pantalla
11. Todo queda registrado en el historial

---

## Tecnologías

| Componente | Tecnología |
|------------|------------|
| Frontend | React 18 + Vite 5 |
| Backend | FastAPI (Python 3.11) |
| Base de datos | SQLite + SQLAlchemy |
| Autenticación | JWT (python-jose) |
| Vector DB | ChromaDB |
| Embeddings | OpenAI text-embedding-ada-002 |
| Modelo IA | OpenAI GPT-3.5-Turbo |
| RAG | Implementación propia + LangChain |
| MCP Server | FastAPI (servidor MCP propio) |
| Contenedores | Docker + Docker Compose |

---

## Requisitos

- Python 3.11+
- Node.js 18+
- npm 9+
- Docker (opcional)
- API key de OpenAI

---

## Instalación

### 1. Clonar el proyecto

```bash
cd asistente-academico-ia
```

### 2. Configurar variables de entorno

```bash
cp .env.example .env
```

Editar `.env` con tu API key de OpenAI:

```env
OPENAI_API_KEY=sk-tu-api-key-aqui
```

### 3. Backend

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 4. Frontend

```bash
cd frontend
npm install
npm run dev
```

### 5. MCP Server

```bash
cd mcp_server
pip install -r requirements.txt
python server.py
```

---

## Docker

```bash
# Construir e iniciar todos los servicios
docker-compose up --build

# Servicios:
# - Frontend: http://localhost:5173
# - Backend:  http://localhost:8000
# - MCP:      http://localhost:8001
```

---

## Cómo probar el RAG

### 1. Sin frontend (solo backend)

```bash
# Registrar usuario
curl -X POST http://localhost:8000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"123456"}'

# Login
TOKEN=$(curl -s -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456"}' | python -c "import sys,json;print(json.load(sys.stdin)['access_token'])")

# Subir documento
curl -X POST http://localhost:8000/documents/upload \
  -H "Authorization: Bearer $TOKEN" \
  -F "file=@ruta/al/documento.pdf"

# Hacer pregunta por chat (usa agente + MCP)
curl -X POST http://localhost:8000/chat/ask \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"question":"¿Qué dice el documento sobre Machine Learning?"}'

# O directamente por RAG (sin agente)
curl -X POST http://localhost:8000/rag/ask \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"question":"¿Qué dice el documento sobre Machine Learning?"}'

# Buscar fragmentos similares
curl -X POST http://localhost:8000/rag/search \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"question":"Machine Learning concepts"}'

# Ver estado del RAG
curl http://localhost:8000/rag/status
```

### 2. Con frontend

Abrir http://localhost:5173, registrarse, subir documentos y usar el chat.

---

## MCP Server

### Iniciar manualmente

```bash
cd mcp_server
python server.py
```

### Endpoints

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/status` | GET | Estado del servidor |
| `/tools` | GET | Listar herramientas disponibles |
| `/tools/search_documents` | POST | Buscar en documentos |
| `/tools/summarize_document` | POST | Resumir documento |
| `/tools/ask_rag` | POST | Preguntar usando RAG |

### Herramientas disponibles

- `search_documents`: Busca fragmentos relevantes en los documentos subidos
- `summarize_document`: Genera un resumen de un documento
- `ask_rag`: Responde preguntas usando el sistema RAG
- `get_mcp_status`: Verifica el estado del servidor

---

## Estructura del proyecto

```
asistente-academico-ia/
├── frontend/           # React + Vite
│   ├── src/
│   │   ├── components/ # Componentes UI
│   │   ├── contexts/   # AuthContext
│   │   ├── pages/      # Páginas
│   │   └── services/   # API client
│   └── package.json
├── backend/            # FastAPI
│   └── app/
│       ├── models/     # SQLAlchemy models
│       ├── schemas/    # Pydantic schemas
│       ├── routes/     # API endpoints
│       ├── services/   # Lógica de negocio
│       ├── middleware/  # JWT auth
│       └── utils/      # Utilidades
├── mcp_server/         # MCP Server
│   ├── server.py       # Servidor FastAPI
│   └── tools.py        # Herramientas MCP
├── vector_db/          # ChromaDB persistente
├── uploads/            # Archivos subidos
├── docs/               # Documentación
├── docker-compose.yml  # Orquestación
├── .env.example        # Variables de entorno
└── README.md
```

---

## API Endpoints

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| POST | `/auth/register` | No | Registrar usuario |
| POST | `/auth/login` | No | Iniciar sesión |
| GET | `/auth/me` | Sí | Perfil actual |
| GET | `/documents/` | Sí | Listar documentos |
| POST | `/documents/upload` | Sí | Subir documento |
| DELETE | `/documents/{id}` | Sí | Eliminar documento |
| POST | `/chat/ask` | Sí | Hacer pregunta al agente (usa MCP) |
| POST | `/rag/ask` | Sí | Preguntar directamente al RAG |
| POST | `/rag/search` | Sí | Buscar fragmentos similares |
| GET | `/rag/status` | No | Estado del sistema RAG |
| GET | `/history/` | Sí | Historial de consultas |
| GET | `/history/{id}` | Sí | Detalle de consulta |
| DELETE | `/history/{id}` | Sí | Eliminar entrada del historial |
| GET | `/mcp/status` | Sí | Estado del MCP |
| GET | `/health` | No | Health check |

---

## Capturas para presentación

Las siguientes capturas se recomiendan para la presentación:

1. **Login/Registro** - Pantalla de inicio de sesión
2. **Dashboard** - Vista principal con estadísticas
3. **Subida de documentos** - Demostración de carga de archivos
4. **Chat IA** - Interfaz de chat con pregunta y respuesta
5. **Fuentes** - Panel de fuentes utilizado en la respuesta
6. **Historial** - Lista de consultas realizadas
7. **Estado MCP** - Monitoreo del servidor MCP
8. **Diagrama de arquitectura** - Flujo completo del sistema

---

## Cómo crear el ZIP final

```bash
# En la raíz del proyecto
cd ..
Compress-Archive -Path asistente-academico-ia -DestinationPath asistente-academico-ia.zip

# O en Linux/Mac:
# zip -r asistente-academico-ia.zip asistente-academico-ia
```

**Importante**: Excluir antes de comprimir:
- `node_modules/`
- `venv/` o `.venv/`
- `__pycache__/`
- `.env` (no subir claves API)
- `vector_db/*`

---

## Licencia

Proyecto académico - Universidad EAM 2026
