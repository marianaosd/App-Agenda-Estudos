# Backend

## Tecnologias e objetivo

API REST em **Node.js, Express, TypeScript e PostgreSQL**, usando o pacote `pg` para consultas. A API oferece CRUD completo de disciplinas e tarefas, com dados persistidos em tabelas relacionais. A configuração local fica em `backend/.env`.

## Arquitetura em camadas

```text
Requisição HTTP → routes → controllers → DTOs → services → repositories → PostgreSQL
```

| Parte | Responsabilidade |
| --- | --- |
| `routes/` | Associar método e caminho HTTP ao controller. |
| `controllers/` | Ler a requisição e definir status e resposta. |
| `dto/` | Validar e normalizar os campos e formatar a resposta. |
| `services/` | Aplicar as regras de negócio e verificar vínculos. |
| `repositories/` | Executar consultas SQL com parâmetros. |
| `types/` | Definir os tipos das entidades e entradas. |
| `middlewares/` | Converter erros em respostas JSON. |
| `config/` | Criar o pool de conexões PostgreSQL. |
| `db/schema.sql` | Criar as tabelas e a chave estrangeira. |

`backend/src/app.ts` monta a API; `backend/src/server.ts` verifica a conexão com o banco antes de iniciar a escuta. `backend/scripts/init-db.ts` aplica o esquema SQL ao banco indicado em `DATABASE_URL`.

## Dados e regras

| Tabela | Campos principais |
| --- | --- |
| `disciplinas` | `id` UUID, `nome` obrigatório (até 80), `descricao` opcional (até 500), datas de criação e atualização |
| `tarefas` | `id` UUID, `titulo` obrigatório (até 120), `disciplina_id` UUID, `descricao` opcional (até 500), `prazo` DATE opcional, `concluida` booleana, datas |

A coluna `tarefas.disciplina_id` referencia `disciplinas.id` com `ON DELETE RESTRICT`. A API também verifica o vínculo e retorna `409` quando alguém tenta excluir uma disciplina com tarefas. Os IDs públicos são UUIDs. Nas respostas JSON, `disciplina_id` aparece como `disciplinaId` e `id` como `_id` para manter o contrato do aplicativo.

## Rotas

| Método | Disciplinas | Tarefas | Resultado |
| --- | --- | --- | --- |
| `GET` | `/api/disciplinas` | `/api/tarefas` | Lista (`200`) |
| `GET` | `/api/disciplinas/:id` | `/api/tarefas/:id` | Registro (`200`) |
| `POST` | `/api/disciplinas` | `/api/tarefas` | Cadastro (`201`) |
| `PUT` | `/api/disciplinas/:id` | `/api/tarefas/:id` | Edição (`200`) |
| `DELETE` | `/api/disciplinas/:id` | `/api/tarefas/:id` | Exclusão (`204`) |

As requisições usam JSON. `PUT` recebe o objeto completo; campos opcionais omitidos voltam ao padrão (`""` ou `false`). O prazo usa `AAAA-MM-DD`. Erros seguem `{ "erro": "mensagem" }`, com `400` para entrada inválida, `404` para registro ausente e `409` para conflito de vínculo.

## Execução e verificação

O [README do backend](../backend/README.md) explica como criar o banco, configurar `DATABASE_URL`, executar `npm run db:init` e iniciar a API. `npm test` executa testes HTTP com repositórios em memória. O acesso ao banco local, as tabelas e a persistência após reiniciar a API foram confirmados no roteiro manual de integração em [plano.md](plano.md#roteiro-manual-de-integração). A mudança visual do frontend não altera as rotas ou o esquema do backend.
