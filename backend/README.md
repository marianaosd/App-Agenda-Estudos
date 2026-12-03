# Agenda de Estudos — backend

API REST em **Node.js, Express, TypeScript e PostgreSQL** para gerenciar disciplinas e tarefas de estudo. Os dados são salvos em duas tabelas; cada tarefa aponta para uma disciplina.

## Requisitos

- Node.js 20.19.0 ou superior.
- PostgreSQL em execução e uma conta com permissão para criar tabelas em um banco próprio.

## Como rodar no seu PC

1. Crie um banco chamado `agenda_estudos` no pgAdmin ou com o SQL `CREATE DATABASE agenda_estudos;` conectado a um banco administrativo. Se preferir outro nome, use esse nome na URL de conexão.
2. Na pasta `backend`, instale as dependências com `npm ci`.
3. Copie `.env.example` para `.env`. No PowerShell: `Copy-Item .env.example .env`.
4. Edite somente o `.env` e substitua `SUA_SENHA` pela senha da sua conta PostgreSQL. Exemplo:

   ```dotenv
   PORT=3000
   DATABASE_URL=postgresql://postgres:SUA_SENHA@127.0.0.1:5432/agenda_estudos
   ```

5. Crie as tabelas com `npm run db:init`.
6. Inicie a API com `npm run dev`. Ela ficará em `http://localhost:3000`, ou na porta definida em `PORT`.

Se o PowerShell bloquear `npm.ps1`, use `npm.cmd` nos comandos: `npm.cmd ci`, `npm.cmd run db:init` e `npm.cmd run dev`. Se a senha tiver caracteres especiais como `@`, `:` ou `#`, codifique esses caracteres na URL. O arquivo `.env` é ignorado pelo Git; não o envie ao repositório.

Para conferir que a API responde, abra `http://localhost:3000/api/disciplinas` no navegador. Uma lista vazia (`[]`) significa que a rota está funcionando e ainda não há disciplinas.

## Compilação e testes

- `npm run build`: compila o TypeScript para `dist/`.
- `npm start`: executa a versão compilada; rode `npm run build` antes.
- `npm test`: compila e testa os dois CRUDs pela API HTTP com repositórios em memória.
- `npm run typecheck`: verifica os tipos sem gerar arquivos.

## Rotas

| Método | Disciplinas | Tarefas | Sucesso |
| --- | --- | --- | --- |
| `GET` | `/api/disciplinas` | `/api/tarefas` | `200` e lista |
| `GET` | `/api/disciplinas/:id` | `/api/tarefas/:id` | `200` e registro |
| `POST` | `/api/disciplinas` | `/api/tarefas` | `201` e registro criado |
| `PUT` | `/api/disciplinas/:id` | `/api/tarefas/:id` | `200` e registro atualizado |
| `DELETE` | `/api/disciplinas/:id` | `/api/tarefas/:id` | `204` sem corpo |

Corpo JSON para criar ou editar uma disciplina:

```json
{ "nome": "Matemática", "descricao": "Álgebra e geometria" }
```

Corpo JSON para criar ou editar uma tarefa (substitua `disciplinaId` pelo `_id` de uma disciplina cadastrada):

```json
{
  "titulo": "Revisar funções",
  "disciplinaId": "8f1c2d3e-4a5b-4c6d-8e9f-001122334455",
  "descricao": "Resolver a lista 3",
  "prazo": "2026-12-10",
  "concluida": false
}
```

`PUT` recebe o objeto completo. Campos opcionais omitidos voltam aos valores padrão (`""` ou `false`). O prazo usa `AAAA-MM-DD`. A API retorna `{ "erro": "mensagem" }` com `400` para dados inválidos, `404` para registro inexistente, `409` para disciplina com tarefas e `500` para falha inesperada.

## Organização

O fluxo é `routes → controllers → dto → services → repositories → PostgreSQL`. Os controllers cuidam do HTTP, os DTOs validam e formatam dados, os services aplicam as regras de negócio e os repositories executam SQL com parâmetros. O esquema está em `db/schema.sql`.
