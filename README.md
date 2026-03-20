# Team Task Tracker Application

Aplicação full-stack para gestão e acompanhamento de tarefas de equipa, com autenticação de utilizadores, criação e edição de tarefas, filtros no dashboard e upload de fotografia de perfil.

## Visão Geral

Este projeto está dividido em duas aplicações:

- `client/`: frontend em React + Vite
- `server/`: backend em Node.js + Express + MongoDB

A aplicação permite:

- registo de utilizadores com foto de perfil opcional
- autenticação com `JWT` guardado em cookie `httpOnly`
- login e logout
- listagem de utilizadores
- criação, edição, remoção e consulta de tarefas
- atribuição de tarefas a membros da equipa
- filtragem por texto, estado, prioridade, membro e categoria
- destaque visual para tarefas fora do prazo
- resumo estatístico do estado geral das tarefas

## Stack Tecnológica

### Frontend

- React 19
- Vite
- Redux + React Redux
- React Router
- Axios

### Backend

- Node.js
- Express
- MongoDB + Mongoose
- JWT
- bcrypt
- multer
- cookie-parser
- cors
- dotenv

## Estrutura do Projeto

```text
.
├── client
│   ├── public
│   ├── src
│   │   ├── Pages
│   │   ├── components
│   │   └── store
│   ├── .env
│   └── package.json
├── server
│   ├── assets/uploads/profilePictures
│   ├── src
│   │   ├── controllers
│   │   ├── middlewares
│   │   ├── models
│   │   └── routes
│   ├── .env
│   ├── index.js
│   └── package.json
└── README.md
```

## Funcionalidades Principais

### Autenticação e utilizadores

- registo com `name`, `email`, `password`, `area` e `profilePic`
- validação básica no frontend e backend
- passwords encriptadas com `bcrypt`
- sessão autenticada por cookie com token JWT
- proteção de rotas no frontend e backend

### Gestão de tarefas

- criação de tarefas com:
  - título
  - descrição
  - membro responsável
  - data limite
  - tags
  - categoria
  - estado
  - prioridade
- edição e remoção de tarefas existentes
- visualização de detalhes da tarefa no dashboard
- indicadores visuais para estado, prioridade e atraso

### Dashboard

- cartões resumo com total de tarefas e contagem por estado/prioridade
- pesquisa por texto
- filtros por:
  - estado
  - prioridade
  - membro
  - categoria
- botão para limpar filtros ativos

## Rotas do Frontend

- `/credentials`: página de login e registo
- `/dashboard`: dashboard protegido

## API Disponível

### Utilizadores

- `GET /users` - lista utilizadores autenticados
- `GET /users/me` - devolve o utilizador autenticado
- `GET /users/:userId` - devolve um utilizador específico
- `POST /users` - cria utilizador
- `PATCH /users/:userId` - atualiza utilizador
- `DELETE /users/:userId` - remove utilizador

### Autenticação

- `POST /login` - autentica utilizador
- `POST /logout` - termina sessão
- `GET /login/check` - valida sessão atual

### Tarefas

- `GET /tasks` - lista tarefas
- `GET /task/:taskId` - devolve uma tarefa
- `POST /tasks` - cria tarefa
- `PATCH /task/:taskId` - atualiza tarefa
- `DELETE /task/:taskId` - remove tarefa

## Pré-requisitos

Antes de começar, garante que tens instalado:

- Node.js 18+ recomendado
- npm
- MongoDB Atlas ou instância MongoDB acessível por connection string

## Variáveis de Ambiente

### Backend

Criar `server/.env` com:

```env
API_URL=<mongodb-connection-string>
CLIENT_ORIGIN=http://localhost:5173
JWT_SECRET=<chave-secreta-jwt>
```

Notas:

- neste momento o backend usa `process.env.API_URL` para ligar ao MongoDB
- existe uma variável `CLIENT_ORIGIN` no `.env`, mas o código atual do CORS está hardcoded para `http://localhost:5173`

### Frontend

Criar `client/.env` com:

```env
VITE_PHOTO_URL=http://localhost:3000/assets/uploads/profilePictures
```

Nota:

- o frontend usa `VITE_PHOTO_URL` para carregar as imagens de perfil
- as chamadas Axios para a API estão atualmente hardcoded para `http://localhost:3000`

## Instalação

### 1. Clonar o projeto

```bash
git clone <url-do-repositorio>
cd Capstone-Project-Team-Task-Tracker-Application
```

### 2. Instalar dependências do frontend

```bash
cd client
npm install
```

### 3. Instalar dependências do backend

```bash
cd ../server
npm install
```

## Como Executar

É necessário arrancar backend e frontend em separado.

### Terminal 1: backend

```bash
cd server
node index.js
```

O servidor fica disponível em:

```text
http://localhost:3000
```

### Terminal 2: frontend

```bash
cd client
npm run dev
```

O frontend fica disponível em:

```text
http://localhost:5173
```

## Scripts Disponíveis

### `client/package.json`

- `npm run dev` - inicia o servidor Vite
- `npm run build` - gera build de produção
- `npm run preview` - pré-visualiza a build
- `npm run lint` - executa ESLint

### `server/package.json`

- não existe script de arranque configurado
- o arranque atual é feito com `node index.js`
- não existem testes configurados

## Modelo de Dados

### User

```text
name: string
email: string
password: string
area: string
profilePic: string
timestamps: true
```

### Task

```text
taskTitle: string
taskDescription: string
assigneeTo: ObjectId -> User
dueDate: string
tags: string
category: string
status: string
priority: string
timestamps: true
```

## Uploads e Assets

- as fotografias de perfil são guardadas em `server/assets/uploads/profilePictures`
- a pasta é servida estaticamente em `/assets/uploads/profilePictures`
- quando o utilizador não tem foto, a app usa `default-avatar.png`

## Fluxo de Autenticação

1. O utilizador cria conta ou faz login.
2. O backend gera um token JWT com validade de 1 hora.
3. O token é guardado num cookie `httpOnly` chamado `token`.
4. As rotas protegidas validam o cookie no middleware `auth.middleware.js`.
5. O frontend usa `withCredentials: true` nas chamadas Axios.

## Estado Atual e Notas Técnicas

Este repositório está funcional para desenvolvimento local, mas há alguns pontos importantes a ter em conta:

- o backend ignora atualmente `CLIENT_ORIGIN` e usa `http://localhost:5173` diretamente no CORS
- o frontend tem as URLs da API hardcoded para `http://localhost:3000`
- o backend não tem script `dev` nem `start`
- não existem testes automáticos configurados
- o repositório inclui `node_modules` dentro de `server/`, o que normalmente não deve ser versionado
- o ficheiro `client/README.md` ainda é o README padrão do template Vite

## Melhorias Recomendadas

- adicionar scripts `dev` e `start` ao backend
- mover a base URL da API para variável de ambiente no frontend
- usar `CLIENT_ORIGIN` no CORS do backend
- adicionar validações mais consistentes e tratamento de erros centralizado
- criar testes para controllers, middlewares e fluxos críticos
- adicionar seed de dados para ambiente de demonstração
- remover ficheiros desnecessários versionados, como `node_modules`

## Troubleshooting

### O frontend não autentica

Verifica:

- se o backend está a correr em `http://localhost:3000`
- se o frontend está a correr em `http://localhost:5173`
- se o browser está a aceitar cookies para o domínio local

### As imagens de perfil não aparecem

Verifica:

- se `client/.env` tem `VITE_PHOTO_URL` correto
- se o backend está a servir `/assets/uploads/profilePictures`
- se o ficheiro da imagem existe em `server/assets/uploads/profilePictures`

### Erro na ligação à base de dados

Verifica:

- se `server/.env` contém `API_URL`
- se a string de ligação MongoDB está válida
- se a base de dados permite ligações a partir do teu IP

## Licença

Este projeto não tem licença definida no repositório. Se for para distribuição ou uso académico formal, convém acrescentar uma licença explícita.
