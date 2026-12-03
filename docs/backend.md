# Planejamento do backend

## Objetivo e tecnologias

Criar uma API REST em **Node.js, Express, TypeScript e Mongoose**. O MongoDB guardará disciplinas e tarefas. A implementação ainda não começou; este documento define a estrutura e o contrato planejados.

## Arquitetura em camadas

```text
Requisição HTTP → routes → controllers → DTOs → services → repositories → models → MongoDB
```

| Camada | Responsabilidade |
| --- | --- |
| `routes/` | Definir os caminhos e métodos HTTP. |
| `controllers/` | Receber a requisição e definir status e resposta. |
| `dto/` | Validar e normalizar os dados de entrada e saída. |
| `services/` | Aplicar as regras de negócio. |
| `repositories/` | Consultar e alterar os registros no banco. |
| `models/` | Definir os esquemas Mongoose. |
| `middlewares/` | Tratar erros da API. |
| `config/` | Configurar a conexão com MongoDB. |

As pastas já existem com arquivos `.gitkeep` para poderem entrar no commit inicial. Os arquivos `.ts`, `package.json` e `tsconfig.json` serão criados na etapa de implementação.

## Entidades previstas

| Campo de disciplina | Regra |
| --- | --- |
| `nome` | Texto obrigatório, até 80 caracteres |
| `descricao` | Texto opcional, até 500 caracteres |

| Campo de tarefa | Regra |
| --- | --- |
| `titulo` | Texto obrigatório, até 120 caracteres |
| `disciplinaId` | ID obrigatório de uma disciplina existente |
| `descricao` | Texto opcional, até 500 caracteres |
| `prazo` | Data opcional no formato `AAAA-MM-DD` |
| `concluida` | Booleano, com padrão `false` |

O banco também gerará `_id`, `createdAt` e `updatedAt` para cada registro.

## Rotas planejadas

| Método | Disciplinas | Tarefas | Resultado esperado |
| --- | --- | --- | --- |
| `GET` | `/api/disciplinas` | `/api/tarefas` | Listar registros |
| `GET` | `/api/disciplinas/:id` | `/api/tarefas/:id` | Consultar um registro |
| `POST` | `/api/disciplinas` | `/api/tarefas` | Cadastrar |
| `PUT` | `/api/disciplinas/:id` | `/api/tarefas/:id` | Editar |
| `DELETE` | `/api/disciplinas/:id` | `/api/tarefas/:id` | Excluir |

A API deverá usar JSON, retornar erros legíveis e impedir a exclusão de uma disciplina com tarefas vinculadas (`409`). A conexão com MongoDB será definida por `MONGODB_URI`, e a porta por `PORT`, conforme `.env.example`.
