# Alura Album - Copa do Mundo Tech (Clean Architecture)

O **Alura Album** é uma aplicação web interativa desenvolvida na Imersão Alura (Julho de 2026). Trata-se de um álbum de figurinhas virtual voltado a celebrar grandes personalidades e tecnologias marcantes que moldam o desenvolvimento de software e a computação no Brasil e no mundo.

Esta versão do projeto adota a arquitetura de **Separação de Preocupações (SoC)** e **Clean Code**, dividindo a aplicação em projetos independentes de frontend e backend.

---

## 📁 Estrutura do Repositório

O projeto é organizado nos seguintes diretórios principais:

*   **`backend/`**: API REST desenvolvida em Python com **FastAPI** para servir as informações das figurinhas e expor as imagens estáticas. O gerenciamento do ambiente e pacotes é feito utilizando o **uv**.
*   **`frontend/`**: Interface web de página única (SPA) desenvolvida com **Vite** e **TypeScript**, habilitando tipagem forte e alto desempenho de renderização (120 FPS+).
*   **`docs/`**: Documentação complementar sobre as práticas arquiteturais e decisões de código implementadas no projeto. Consulte o [Guia de Boas Práticas](file:///home/mussoline/dev/imersao-alura-arquitetura/docs/boas_praticas.md).

---

## ⚙️ Como Inicializar o Backend (Python + FastAPI)

O backend do projeto utiliza o **uv** para gerenciar pacotes de forma ultrarrápida.

### Requisitos:
*   Python 3.12 ou superior
*   Gerenciador `uv` instalado

### Passos para rodar:

1.  Acesse o diretório do backend:
    ```bash
    cd backend
    ```
2.  Crie e ative o ambiente virtual (caso não o tenha feito):
    ```bash
    uv venv
    source .venv/bin/activate
    ```
3.  Instale as dependências:
    ```bash
    uv pip install -r requirements.txt
    ```
4.  Inicie o servidor de desenvolvimento na porta `8000`:
    ```bash
    uvicorn app.main:app --port 8000 --reload
    ```
    *A API estará ativa em `http://localhost:8000`. Você pode conferir a documentação interativa das rotas via Swagger acessando `http://localhost:8000/docs`.*

---

## 🖥️ Como Inicializar o Frontend (Vite + TypeScript)

O frontend foi migrado para TypeScript e utiliza o empacotador Vite.

### Requisitos:
*   Node.js v20+ e npm instalados

### Passos para rodar:

1.  Acesse o diretório do frontend:
    ```bash
    cd frontend
    ```
2.  Instale as dependências (caso não existam):
    ```bash
    npm install
    ```
3.  Inicie o servidor local de desenvolvimento na porta `3000`:
    ```bash
    npm run dev
    ```
    *O projeto será aberto automaticamente em `http://localhost:3000` no seu navegador padrão.*

---

## 🚀 Funcionalidades & Otimizações Implementadas

*   **Validação Estrita com TypeScript e Pydantic:** Detecção precoce de bugs em tempo de desenvolvimento.
*   **Efeito de Colagem Sequencial:** Animação suave que "cola" as figurinhas uma por uma no álbum com delays cadenciados.
*   **Sons Procedurais Dinâmicos:** Efeitos de folheação de papel e clique de adesivos sintetizados localmente com a **Web Audio API**.
*   **Otimização de Taxa de Quadros (120 FPS+):**
    *   **Throttling com `requestAnimationFrame`** para otimizar a captura de movimentos do mouse no arraste.
    *   **Aceleração de GPU por Hardware (`will-change`)** nas transições 3D das páginas.
*   **Feedback Visual Interativo:** Chuvas de confetes temáticas com as cores do álbum (magenta) ao colar figurinhas e ao completar a coleção.
