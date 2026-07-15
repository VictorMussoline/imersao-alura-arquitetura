import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.config import ALLOWED_ORIGINS, STATIC_DIR
from app.routes import figurinha_routes

app = FastAPI(
    title="Alura Album API",
    description="API para gerenciar e servir as figurinhas do álbum de Copa do Mundo Tech da Imersão Alura.",
    version="1.0.0"
)

# Configuração do Middleware de CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Caminho para a pasta de imagens estáticas
imgs_dir = os.path.join(STATIC_DIR, "imgs")

# Garante que a pasta de imagens exista
if not os.path.exists(imgs_dir):
    os.makedirs(imgs_dir, exist_ok=True)

# Monta o diretório estático para servir imagens de figurinhas na rota /imgs
app.mount("/imgs", StaticFiles(directory=imgs_dir), name="imgs")

# Registra os roteadores de endpoints
app.include_router(figurinha_routes.router)

@app.get("/", tags=["Geral"])
def root():
    """Retorna metadados básicos sobre a API."""
    return {
        "app": "Alura Album API",
        "version": "1.0.0",
        "description": "API ativa. Acesse '/docs' para a documentação interativa do Swagger.",
        "status": "online"
    }
