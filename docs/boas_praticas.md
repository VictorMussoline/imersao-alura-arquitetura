# Guia de Boas Práticas e Arquitetura - Alura Album

Este documento detalha as boas práticas de engenharia de software e os padrões arquiteturais implementados no projeto **Alura Album**. O design do software foca em legibilidade, modularidade, robustez e alta performance.

---

## 🏛️ 1. Separação de Preocupações (Separation of Concerns - SoC)

O projeto foi dividido em duas áreas independentes de responsabilidade:
*   **`frontend/`**: Lida exclusivamente com a interface do usuário (UI) e experiência do usuário (UX). Ele é agnóstico à persistência de dados real e apenas consome recursos via requisições HTTP REST.
*   **`backend/`**: Responsável pela lógica de negócios, validação de dados, serviço de arquivos estáticos (imagens das figurinhas) e endpoints da API.

Esta divisão garante que modificações na interface gráfica não quebrem regras de negócios e vice-versa, facilitando a escalabilidade do sistema.

---

## ⚙️ 2. Arquitetura em Camadas no Backend (FastAPI)

Para evitar arquivos gigantes e acoplamento desnecessário, o backend foi organizado de acordo com a **Clean Architecture** (Arquitetura Limpa), dividida nas seguintes camadas:

```
backend/app/
├── main.py          # Ponto de entrada (Entrypoint)
├── config.py        # Configurações de ambiente (CORS, caminhos)
├── models/          # Entidades / Regras de negócio
│   └── figurinha.py
├── routes/          # Adaptadores / Controladores de Entrada
│   └── figurinha_routes.py
└── database/        # Acesso a Dados / Repositório
    └── db.py
```

### Detalhamento das Camadas:
1.  **Entidades (`models/`):** Define a estrutura dos dados centrais do projeto. Utilizamos o **Pydantic** (`BaseModel`) para definir os modelos. O Pydantic garante validação de tipos automática em tempo de execução e gera esquemas OpenAPI nativamente.
2.  **Repositórios (`database/`):** Abstrai como os dados são consultados. O arquivo `db.py` simula o banco de dados em memória e expõe funções de consulta (`get_all_figurinhas()`, `get_figurinha_by_id()`). Se no futuro decidirmos migrar para o PostgreSQL ou MongoDB, apenas esta camada precisará ser alterada.
3.  **Controladores (`routes/`):** Expõe as rotas HTTP e define os contratos da API. Eles recebem as requisições, interagem com a camada de banco de dados e retornam as respostas validadas.
4.  **Configuração (`config.py` e `main.py`):** Lida com as configurações externas (CORS, caminhos físicos no sistema de arquivos) e orquestra a montagem do servidor FastAPI.

---

## 🖥️ 3. Clean Code no Frontend (Vite + TypeScript)

A conversão do frontend para **TypeScript** introduziu tipagem estática que previne erros comuns de desenvolvimento em tempo de compilação. As principais práticas adotadas foram:

*   **Tipagem Estrita (Strict Type Checks):** Elementos do DOM capturados via `document.getElementById` são explicitamente validados para evitar erros de `null` ou `undefined` em tempo de execução:
    ```typescript
    const bookElement = document.getElementById("book") as HTMLElement | null;
    if (!bookElement) return; // Fail fast / Segurança de tipo
    ```
*   **Interfaces Claras:** Mapeamento explícito dos contratos JSON vindos da API, garantindo autocompletar e validação no editor:
    ```typescript
    interface Figurinha {
        id: number;
        nome: string;
        imagem_url: string;
    }
    ```
*   **Eliminação de Variáveis Globais Implícitas:** O código foi envelopado no ecossistema de módulos do ES6+, garantindo que escopos de variáveis não vazem para o objeto global `window`.

---

## 🚀 4. Performance e Otimização de Renderização

Para atingir a fluidez de **120 FPS+** em monitores de alta taxa de atualização, implementamos técnicas avançadas de renderização no front-end:

### A. Throttling de Eventos com `requestAnimationFrame`
Eventos como `mousemove` e `touchmove` disparam centenas de vezes por segundo, muito mais rápido do que a taxa de quadros do monitor. Chamar a biblioteca de folheação em cada evento causa atraso na renderização (*layout thrashing*). 
Adicionamos um mecanismo de controle que agenda a atualização da dobra da página apenas no próximo ciclo de renderização do navegador, reduzindo drasticamente o consumo de CPU:
```typescript
if (dragStarted && !ticking) {
    requestAnimationFrame(updateDragPosition);
    ticking = true;
}
```

### B. Aceleração de GPU por Hardware (`will-change`)
No arquivo de estilos `src/style.css`, adicionamos a diretiva `will-change: transform` na classe `.page`. Isso informa ao navegador para isolar os elementos das páginas em suas próprias camadas na GPU antes do início do folheamento 3D. A rotação e transformação espacial das páginas são executadas diretamente pela placa de vídeo, liberando o processador (CPU) principal e garantindo animações livres de engasgos.

---

## 🔒 5. Tratamento de Erros e Resiliência (Fail-Safe)

*   **Resiliência no carregamento da API:** Se o backend estiver fora do ar ou retornar erro, a aplicação do front-end não quebra. Um aviso explicativo amigável é registrado no console de desenvolvimento (`console.warn`) informando o usuário sobre a necessidade de iniciar o servidor FastAPI, enquanto o álbum continua navegável.
*   **Resiliência de Áudio:** A Web Audio API pode ser bloqueada por políticas de autoplay dos navegadores. O código encapsula a criação do contexto de áudio em blocos `try-catch` para garantir que o álbum funcione normalmente mesmo se o som for bloqueado pelo navegador.
*   **Validação de Rotas no Backend:** Caso o usuário pesquise uma figurinha inexistente no endpoint `/figurinhas/{id}`, o FastAPI intercepta e retorna um erro formatado e semântico `404 Not Found` em vez de falhar silenciosamente ou estourar um erro `500`.
