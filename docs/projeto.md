# Visão geral do projeto

## Objetivo

**Agenda de Estudos** será um aplicativo móvel para organizar disciplinas e tarefas de estudo. O usuário poderá cadastrar, listar, editar e excluir registros das duas entidades. O aplicativo consumirá uma API, responsável por validar e persistir os dados no MongoDB.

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
- Persistência no MongoDB, inclusive após fechar e abrir o aplicativo.

## Tecnologias planejadas

| Parte | Tecnologias |
| --- | --- |
| Frontend | React Native, Expo e TypeScript |
| Backend | Node.js, Express, TypeScript e Mongoose |
| Banco de dados | MongoDB |

## Organização e estado atual

- `docs/`: planejamento do projeto, plano de tarefas e documentos específicos de cada parte.
- `front/`: estrutura inicial do aplicativo.
- `backend/`: estrutura inicial da API em camadas.

**Estado atual:** apenas documentação e pastas iniciais; a implementação ainda não começou. As próximas atualizações do projeto serão registradas neste documento conforme cada etapa for concluída.
