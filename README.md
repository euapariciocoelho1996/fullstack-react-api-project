---

# Fullstack React + API (CRUD de Usuários)

![Status](https://img.shields.io/badge/status-em%20andamento-yellow)

Aplicação fullstack para gerenciar usuários com operações básicas de **criar, listar e deletar**.
O front-end em React consome uma API REST construída com Express e Prisma (MongoDB).

## Tecnologias Utilizadas

<div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
<img alt="HTML" width="30px" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" />
<img alt="CSS" width="30px" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" />
<img alt="React" width="30px" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" />
<img alt="Vite" width="30px" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg" />
<img alt="Axios" width="30px" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" />
<img alt="Node.js" width="30px" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" />
<img alt="Express" width="30px" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" />
<img alt="Prisma" width="30px" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg" />
<img alt="MongoDB" width="30px" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" />
</div>

## Rotas da API (REST)

Base: `http://localhost:3000`

* `GET /usuarios`

  * Lista todos os usuários.

* `POST /usuarios`

  * Cria um usuário.
  * Body:

    ```json
    { "name": "string", "email": "string", "age": number }
    ```

* `DELETE /usuarios/:id`

  * Remove um usuário.

## Pré-requisitos

* Node.js (recomendado: versão >= 18)
* String de conexão para MongoDB (ex.: MongoDB Atlas)

## Instalação e execução

1. Clone o repositório.

2. Configure o backend:

   * Acesse a pasta `backend`
   * Crie/ajuste o arquivo `.env` com a variável `DATABASE_URL`

3. Inicie o backend:

   * `cd backend`
   * `npm install`
   * `npm run prisma:generate`
   * `npm run dev`

4. Inicie o front-end:

   * `cd ../frontend`
   * `npm install`
   * `npm run dev`
   * Abra a URL exibida pelo Vite no navegador

## Como usar

* Preencha o formulário com `Nome`, `Idade` e `Email`.
* Clique em `Enviar` para cadastrar um usuário.
* Os usuários cadastrados aparecem na tela.
* Para excluir, clique no ícone de lixeira em cada usuário.

## Observações

* A API possui `CORS` habilitado para permitir consumo pelo front-end durante o desenvolvimento.
* O projeto foca em operações básicas (create, read e delete), sem autenticação ou controle de permissões.

---
