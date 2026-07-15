from pydantic import BaseModel, Field

class Figurinha(BaseModel):
    id: int = Field(..., description="Identificador único da figurinha")
    nome: str = Field(..., description="Nome da personalidade ou tecnologia")
    imagem_url: str = Field(..., description="Caminho relativo para a imagem da figurinha")
    categoria: str = Field(..., description="Categoria/Tema da figurinha (IA, Python, DB, etc.)")
    cargo: str = Field(..., description="Descrição da conquista ou papel da personalidade")

    class Config:
        json_schema_extra = {
            "example": {
                "id": 1,
                "nome": "Alan Turing",
                "imagem_url": "/imgs/01-alan-turing.jpg",
                "categoria": "IA",
                "cargo": "Fundamentos da computação e do conceito de IA"
            }
        }
