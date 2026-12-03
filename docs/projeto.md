# Visão geral do projeto

## Objetivo

**Agenda de Estudos** é um aplicativo móvel para organizar disciplinas e tarefas de estudo. O usuário pode cadastrar, listar, editar e excluir registros das duas entidades. O aplicativo consome uma API que valida e persiste os dados no PostgreSQL.

## Requisitos da atividade

- Frontend em React Native com Expo.
- Backend com API consumida pelo aplicativo.
- CRUD completo de pelo menos uma entidade; este projeto implementa **dois CRUDs**.
- Dados salvos no backend.
- O enunciado fornecido inicialmente pede dois repositórios GitHub separados. A entrega planejada nesta versão usa **um repositório** com `front/`, `backend/`, `docs/` e READMEs para cada parte, conforme a decisão atual do projeto.

## Entidades e relação

| Entidade | Dados principais | Operações |
| --- | --- | --- |
| Disciplina | Nome e descrição | Cadastrar, listar, editar e excluir |
| Tarefa de estudo | Título, descrição, prazo, estado de conclusão e disciplina | Cadastrar, listar, editar e excluir |

Cada tarefa pertence a uma disciplina existente. Para manter essa relação, a API impede a exclusão de uma disciplina que ainda possua tarefas vinculadas e informa o motivo ao aplicativo.

## Escopo da primeira versão

- Telas de lista e formulário para as duas entidades.
- Mensagens de carregamento e erro; modais para sucesso de cadastro e edição, confirmação e resultado de exclusão.
- Sem login ou cadastro de usuários.
- Persistência no PostgreSQL, inclusive após fechar e abrir o aplicativo.

## Tecnologias

| Parte | Tecnologias |
| --- | --- |
| Frontend | React Native, Expo e TypeScript |
| Backend | Node.js, Express, TypeScript e `pg` |
| Banco de dados | PostgreSQL |

## Organização e estado atual

- `docs/`: planejamento do projeto, plano de tarefas e documentos específicos de cada parte.
- `front/`: aplicativo Expo em TypeScript com listas e formulários dos dois CRUDs.
- `backend/`: API em TypeScript com as camadas `routes`, `controllers`, `dto`, `services`, `repositories` e `types`.

**Estado atual:** backend e frontend implementados. Os dois CRUDs, a persistência e o uso no Chrome e no Expo Go ou emulador passaram no roteiro manual anterior. O frontend agora tem barra superior, paleta rosa e modais próprios; falta repetir a verificação visual e dos modais após essa alteração. A entrega está planejada em um repositório único.

## Evolução

- **2026-12-03:** estrutura inicial e documentação organizadas; commit inicial realizado.
- **2026-12-03:** backend em TypeScript implementado com arquitetura em camadas, dois CRUDs e testes HTTP.
- **2026-12-03:** persistência migrada para PostgreSQL, mantendo as rotas; IDs passam a usar UUID. Adicionado esquema SQL e comando para preparar as tabelas.
- **2026-12-03:** frontend Expo em TypeScript implementado com telas dos dois CRUDs, navegação, serviço de API e estados de interface.
- **2026-12-03:** suporte web do Expo habilitado; tela inicial aberta no Chrome com a API local conectada.
- **2026-12-03:** roteiro manual dos dois CRUDs e da persistência concluído; frontend atualizado com barra superior, paleta rosa e modais para ações.
