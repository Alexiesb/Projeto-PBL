# Sistema de Agendamento de Laboratórios

API REST para gerenciamento de laboratórios, alunos e agendamentos de horários.

## Tecnologias

- Node.js + Express
- PostgreSQL + Sequelize ORM
- Docker + Docker Compose
- Swagger UI (documentação)
- Frontend HTML/CSS/JS

## Como executar

### Com Docker (recomendado)

```bash
docker compose up --build
```

- Frontend: http://localhost:4000
- API Docs: http://localhost:4000/docs
- PgAdmin: http://localhost:8081 (admin@labschedule.com / lab@2024)

### Local (sem Docker)

```bash
cp .env.example .env
cd backend
npm install
npm run swagger
npm start
```

## Endpoints da API

| Método | Rota                  | Descrição                        |
|--------|-----------------------|----------------------------------|
| GET    | /laboratorios         | Lista todos os laboratórios      |
| POST   | /laboratorios         | Cria um laboratório              |
| PUT    | /laboratorios/:id     | Atualiza um laboratório          |
| DELETE | /laboratorios/:id     | Remove um laboratório            |
| GET    | /alunos               | Lista todos os alunos            |
| POST   | /alunos               | Cadastra um aluno                |
| PUT    | /alunos/:id           | Atualiza um aluno                |
| DELETE | /alunos/:id           | Remove um aluno                  |
| GET    | /agendamentos         | Lista todos os agendamentos      |
| POST   | /agendamentos         | Cria um agendamento              |
| PUT    | /agendamentos/:id     | Atualiza um agendamento          |
| DELETE | /agendamentos/:id     | Cancela um agendamento           |
