# Visão geral do projeto

## Objetivo

**Agenda de Estudos** será um aplicativo móvel para organizar disciplinas e tarefas de estudo. O usuário poderá cadastrar, listar, editar e excluir registros das duas entidades. O aplicativo consumirá uma API, responsável por validar e persistir os dados no PostgreSQL.

## Requisitos da atividade

- Frontend em React Native com Expo.
- Backend com API consumida pelo aplicativo.
- CRUD completo de pelo menos uma entidade; este projeto terá **dois CRUDs**.
- Dados salvos no backend.
- Entrega em dois repositórios GitHub separados, cada um com README explicando como executar sua parte.

## Entidades e relação

| Entidade | Dados principais | Operações |
| --- | --- | --- |
| Disciplina | Nome e descrição | Cadastrar, listar, editar e excluir |
| Tarefa de estudo | Título, descrição, prazo, estado de conclusão e disciplina | Cadastrar, listar, editar e excluir |

Cada tarefa pertencerá a uma disciplina existente. Para manter essa relação, a API deverá impedir a exclusão de uma disciplina que ainda possua tarefas vinculadas e informar o motivo ao aplicativo.

## Escopo da primeira versão

- Telas de lista e formulário para as duas entidades.
- Mensagens de carregamento, erro e confirmação de exclusão.
- Sem login ou cadastro de usuários.
- Persistência no PostgreSQL, inclusive após fechar e abrir o aplicativo.

## Tecnologias planejadas

| Parte | Tecnologias |
| --- | --- |
| Frontend | React Native, Expo e TypeScript |
| Backend | Node.js, Express, TypeScript e `pg` |
| Banco de dados | PostgreSQL |

## Organização e estado atual

- `docs/`: planejamento do projeto, plano de tarefas e documentos específicos de cada parte.
- `front/`: aplicativo Expo em TypeScript com listas e formulários dos dois CRUDs.
- `backend/`: API em TypeScript com as camadas `routes`, `controllers`, `dto`, `services`, `repositories` e `models`.

**Estado atual:** backend e frontend implementados. O backend passa nos testes HTTP com repositórios em memória; o frontend passa na checagem TypeScript e na geração do bundle Android. Falta conferir a persistência no PostgreSQL local e executar os fluxos no Expo Go ou emulador. As próximas atualizações serão registradas aqui conforme cada etapa for concluída.

## Evolução

- **2026-12-03:** estrutura inicial e documentação organizadas; commit inicial realizado.
- **2026-12-03:** backend em TypeScript implementado com arquitetura em camadas, dois CRUDs e testes HTTP.
- **2026-12-03:** persistência migrada para PostgreSQL, mantendo as rotas; IDs passam a usar UUID. Adicionado esquema SQL e comando para preparar as tabelas.
- **2026-12-03:** frontend Expo em TypeScript implementado com telas dos dois CRUDs, navegação, serviço de API e estados de interface.
- **2026-12-03:** suporte web do Expo habilitado; tela inicial aberta no Chrome com a API local conectada.
