from fastapi import APIRouter, HTTPException, status, File, UploadFile, Form
from typing import List, Optional
import os
from app.models.figurinha import Figurinha
from app.database import db
from app.config import STATIC_DIR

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

@router.post(
    "/{figurinha_id}/upload",
    response_model=Figurinha,
    summary="Faz o upload de uma imagem para personalizar uma figurinha",
    description="Recebe uma imagem (opcional) e dados textuais (nome e cargo) e personaliza a figurinha correspondente."
)
def personalizar_figurinha(
    figurinha_id: int,
    nome: str = Form(...),
    cargo: str = Form(...),
    file: Optional[UploadFile] = File(None)
):
    # Verifica se a figurinha existe no banco de dados simulado
    figurinha = db.get_figurinha_by_id(figurinha_id)
    if not figurinha:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Figurinha com ID {figurinha_id} não encontrada."
        )

    imagem_url = figurinha.imagem_url

    # Se um arquivo novo foi enviado, executa o salvamento físico
    if file and file.filename:
        # Verifica a extensão do arquivo enviado
        ext = os.path.splitext(file.filename)[1]
        if ext.lower() not in [".jpg", ".jpeg", ".png", ".webp", ".avif"]:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Tipo de arquivo inválido. Apenas imagens são permitidas (.jpg, .jpeg, .png, .webp, .avif)."
            )

        # Cria o caminho de destino no diretório estático
        nome_arquivo = f"upload-{figurinha_id}{ext.lower()}"
        diretorio_destino = os.path.join(STATIC_DIR, "imgs")
        caminho_arquivo = os.path.join(diretorio_destino, nome_arquivo)

        # Garante que o diretório existe
        os.makedirs(diretorio_destino, exist_ok=True)

        # Salva o arquivo fisicamente
        try:
            with open(caminho_arquivo, "wb") as f:
                f.write(file.file.read())
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Não foi possível salvar o arquivo: {str(e)}"
            )
        
        imagem_url = f"/imgs/{nome_arquivo}"

    # Atualiza no banco de dados fictício
    figurinha_atualizada = db.update_figurinha_db(figurinha_id, nome, cargo, imagem_url)
    
    if not figurinha_atualizada:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Erro ao atualizar a figurinha no banco de dados."
        )

    return figurinha_atualizada
