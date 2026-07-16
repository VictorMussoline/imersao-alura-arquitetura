from typing import List, Optional
from app.models.figurinha import Figurinha

# Banco de dados simulado em memória
FIGURINHAS_DB: List[Figurinha] = [
    Figurinha(
        id=1,
        nome="Alan Turing",
        imagem_url="/imgs/01-alan-turing.jpg",
        categoria="IA",
        cargo="Fundamentos da computação e do conceito de IA"
    ),
    # John McCarthy
    Figurinha(
        id=2,
        nome="John McCarthy",
        imagem_url="/imgs/02-john-mccarthy.jpg",
        categoria="IA",
        cargo="Criou o termo 'Artificial Intelligence'"
    ),
    # Sam Altman
    Figurinha(
        id=3,
        nome="Sam Altman",
        imagem_url="/imgs/03-sam.jpg",
        categoria="IA",
        cargo="Co-fundador e CEO da OpenAI"
    ),
    # Geoffrey Hinton
    Figurinha(
        id=4,
        nome="Geoffrey Hinton",
        imagem_url="/imgs/04-Geoffrey.jpg",
        categoria="IA",
        cargo="Deep learning e redes neurais modernas"
    ),
    # Yann LeCun
    Figurinha(
        id=5,
        nome="Yann LeCun",
        imagem_url="/imgs/05-Yann.jpeg",
        categoria="IA",
        cargo="Redes convolucionais e visão computacional"
    ),
    # Guido van Rossum
    Figurinha(
        id=6,
        nome="Guido van Rossum",
        imagem_url="/imgs/06-Guido.jpg",
        categoria="PYTHON",
        cargo="Criador da linguagem Python"
    ),
    # Tim Peters
    Figurinha(
        id=7,
        nome="Tim Peters",
        imagem_url="/imgs/07-Tim.jpeg",
        categoria="PYTHON",
        cargo="Autor do 'Zen of Python'"
    ),
    # Raymond Hettinger
    Figurinha(
        id=8,
        nome="Raymond Hettinger",
        imagem_url="/imgs/08-Ray.jpeg",
        categoria="PYTHON",
        cargo="Um dos maiores educadores de Python"
    ),
    # Travis Oliphant
    Figurinha(
        id=9,
        nome="Travis Oliphant",
        imagem_url="/imgs/09-Travis.jpg",
        categoria="PYTHON",
        cargo="Criador do NumPy"
    ),
    # Wes McKinney
    Figurinha(
        id=10,
        nome="Wes McKinney",
        imagem_url="/imgs/10-Wes.jpg",
        categoria="PYTHON",
        cargo="Criador do pandas"
    ),
    # Edgar F. Codd
    Figurinha(
        id=11,
        nome="Edgar F. Codd",
        imagem_url="/imgs/11-Edgar.jpeg",
        categoria="BANCO DE DADOS",
        cargo="Inventor do modelo relacional"
    ),
    # Larry Ellison
    Figurinha(
        id=12,
        nome="Larry Ellison",
        imagem_url="/imgs/12-Larry.jpg",
        categoria="BANCO DE DADOS",
        cargo="Fundador da Oracle Corporation"
    ),
    # Michael Widenius
    Figurinha(
        id=13,
        nome="Michael Widenius",
        imagem_url="/imgs/13-Michael.webp",
        categoria="BANCO DE DADOS",
        cargo="Criador do MySQL"
    ),
    # Salvatore Sanfilippo
    Figurinha(
        id=14,
        nome="Salvatore Sanfilippo",
        imagem_url="/imgs/14-Salvatore.png",
        categoria="BANCO DE DADOS",
        cargo="Criador do Redis"
    ),
    # Eliot Horowitz
    Figurinha(
        id=15,
        nome="Eliot Horowitz",
        imagem_url="/imgs/15-Eliot.png",
        categoria="BANCO DE DADOS",
        cargo="Cocriador do MongoDB"
    ),
    # Linus Torvalds
    Figurinha(
        id=16,
        nome="Linus Torvalds",
        imagem_url="/imgs/16-Linus.jpg",
        categoria="SISTEMAS OPERACIONAIS",
        cargo="Criador do Linux & Git"
    ),
    # Dennis Ritchie
    Figurinha(
        id=17,
        nome="Dennis Ritchie",
        imagem_url="/imgs/17-Dennis.png",
        categoria="SISTEMAS OPERACIONAIS",
        cargo="Co-criador do Unix & C"
    ),
    # Richard Stallman
    Figurinha(
        id=18,
        nome="Richard Stallman",
        imagem_url="/imgs/18-Richard.jpg",
        categoria="SISTEMAS OPERACIONAIS",
        cargo="Projeto GNU / Free Software"
    ),
    # Bill Gates
    Figurinha(
        id=19,
        nome="Bill Gates",
        imagem_url="/imgs/19-bill.jpg",
        categoria="SISTEMAS OPERACIONAIS",
        cargo="Co-fundador da Microsoft"
    ),
    # Steve Jobs
    Figurinha(
        id=20,
        nome="Steve Jobs",
        imagem_url="/imgs/20-Steve.webp",
        categoria="SISTEMAS OPERACIONAIS",
        cargo="Co-fundador da Apple"
    ),
    # Paulo Silveira
    Figurinha(
        id=21,
        nome="Paulo Silveira",
        imagem_url="/imgs/21-Paulo.avif",
        categoria="BRASIL",
        cargo="Co-fundador da Alura"
    ),
    # Guilherme Silveira
    Figurinha(
        id=22,
        nome="Guilherme Silveira",
        imagem_url="/imgs/22-Guilherme.jpeg",
        categoria="BRASIL",
        cargo="Co-fundador da Alura"
    ),
    # Gustavo Guanabara
    Figurinha(
        id=23,
        nome="Gustavo Guanabara",
        imagem_url="/imgs/23-Gus.png",
        categoria="BRASIL",
        cargo="Criador do Curso em Vídeo"
    ),
    # Maurício Aniche
    Figurinha(
        id=24,
        nome="Maurício Aniche",
        imagem_url="/imgs/24-Mauricio.jpeg",
        categoria="BRASIL",
        cargo="Engenharia de Software / Educador"
    ),
    # Andre David
    Figurinha(
        id=25,
        nome="Andre David",
        imagem_url="/imgs/25-Andre.jpeg",
        categoria="BRASIL",
        cargo="Coordenador da FIAP"
    ),
    # Guilherme Lima
    Figurinha(
        id=26,
        nome="Guilherme Lima",
        imagem_url="/imgs/26-Guilherme.jpeg",
        categoria="BRASIL",
        cargo="Alura / Tech Educator"
    ),
    # Gi Space Coding
    Figurinha(
        id=27,
        nome="Gi Space Coding",
        imagem_url="/imgs/27-Gi.jpeg",
        categoria="BRASIL",
        cargo="Giovanna Souza / Creator"
    ),
    # Vinicius Neves
    Figurinha(
        id=28,
        nome="Vinicius Neves",
        imagem_url="/imgs/28-Vinicius.png",
        categoria="BRASIL",
        cargo="Desenvolvedor FullStack"
    ),
    # Rafaela Ballerini
    Figurinha(
        id=29,
        nome="Rafaela Ballerini",
        imagem_url="/imgs/29-Rafa.jpeg",
        categoria="BRASIL",
        cargo="Alura / Tech Educator"
    ),
    # Você
    Figurinha(
        id=30,
        nome="Você",
        imagem_url="/imgs/30-Eu.jpeg",
        categoria="BRASIL",
        cargo="Coloque sua figurinha aqui!"
    )
]

def get_all_figurinhas() -> List[Figurinha]:
    """Retorna todas as figurinhas do banco de dados."""
    return FIGURINHAS_DB

def get_figurinha_by_id(figurinha_id: int) -> Optional[Figurinha]:
    """Busca uma figurinha específica pelo ID."""
    for fig in FIGURINHAS_DB:
        if fig.id == figurinha_id:
            return fig
    return None

def update_figurinha_db(figurinha_id: int, nome: str, cargo: str, imagem_url: str) -> Optional[Figurinha]:
    """Atualiza em memória os dados de uma figurinha e retorna a figurinha modificada."""
    for fig in FIGURINHAS_DB:
        if fig.id == figurinha_id:
            fig.nome = nome
            fig.cargo = cargo
            fig.imagem_url = imagem_url
            return fig
    return None
