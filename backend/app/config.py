import os

# Caminho base do diretório backend
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Diretório público onde as imagens estáticas estão armazenadas
STATIC_DIR = os.path.join(BASE_DIR, "public")

# Origens permitidas pelo CORS (Front-end Vite rodando na porta 3000)
ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:3001",  # Suporte para porta alternativa
    "http://127.0.0.1:3001",
    "http://localhost:5173",  # Porta padrão alternativa do Vite
    "http://127.0.0.1:5173",
]
