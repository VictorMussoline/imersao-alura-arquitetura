from fastapi import APIRouter, HTTPException, status
from typing import List
from app.models.figurinha import Figurinha
from app.database import db

router = APIRouter(
    prefix="/figurinhas",
    tags=["Figurinhas"]
)

@router.get(
    "",
    response_model=List[Figurinha],
    summary="Lista todas as figurinhas",
    description="Retorna a lista completa das figurinhas disponíveis no álbum."
)
def listar_figurinhas():
    return db.get_all_figurinhas()

@router.get(
    "/{figurinha_id}",
    response_model=Figurinha,
    summary="Obtém uma figurinha específica pelo ID",
    description="Retorna os detalhes de uma figurinha baseando-se no ID fornecido. Caso não exista, retorna erro 404."
)
def obter_figurinha(figurinha_id: int):
    figurinha = db.get_figurinha_by_id(figurinha_id)
    if not figurinha:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Figurinha com ID {figurinha_id} não encontrada."
        )
    return figurinha
