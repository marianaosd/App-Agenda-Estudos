# Frontend

## Tecnologias e objetivo

O aplicativo móvel foi implementado em **React Native, Expo e TypeScript**. Ele consome a API para os dois CRUDs da Agenda de Estudos. O projeto usa o template TypeScript do Expo e componentes nativos para as telas.

## Estrutura

| Caminho | Responsabilidade |
| --- | --- |
| `front/App.tsx` | Carregar dados, controlar a navegação e executar as ações dos CRUDs. |
| `front/src/navigation/` | Alternar entre as abas de tarefas e disciplinas e representar as rotas de formulário. |
| `front/src/screens/` | Listas e formulários de ambas as entidades. |
| `front/src/components/` | Botões, campos, mensagens, estados vazios e tema visual. |
| `front/src/services/api.ts` | Fazer requisições HTTP e converter falhas em mensagens legíveis. |
| `front/src/types/` | Definir tipos das entidades e dados enviados à API. |

## Telas e fluxos

| Tela | Ações implementadas |
| --- | --- |
| Lista de tarefas | Ver tarefas, totais de abertas e concluídas, atualizar lista, abrir cadastro e edição, excluir. |
| Formulário de tarefa | Informar título, escolher disciplina, descrição, prazo e conclusão; cadastrar ou editar. |
| Lista de disciplinas | Ver disciplinas e quantidade de tarefas, atualizar lista, abrir cadastro e edição, excluir. |
| Formulário de disciplina | Informar nome e descrição; cadastrar ou editar. |

O aplicativo pede confirmação antes de excluir. Se a API retornar `409` ao excluir uma disciplina com tarefas, a mensagem aparece na lista. Os formulários verificam campos obrigatórios e formato de prazo; a API faz a validação final. As listas mostram carregamento, erro e estado vazio, além de mensagens após operações bem-sucedidas.

## Integração com a API

O endereço da API vem de `EXPO_PUBLIC_API_URL` no arquivo `front/.env`, conforme `.env.example`. Para abrir no Chrome no mesmo PC, use `http://localhost:3000` e execute `npm run web -- --localhost`; o app fica por padrão em `http://localhost:8081`, mas o terminal mostra outra porta se essa estiver ocupada. O emulador Android usa `http://10.0.2.2:3000`; um celular físico usa o IP local do PC, na mesma rede. A variável contém apenas a URL da API, sem credenciais.

Os IDs da API são UUIDs em `string`: `_id` identifica um registro e `disciplinaId` vincula tarefa e disciplina. Após cadastrar, editar ou excluir, o app busca novamente as duas listas para refletir os dados persistidos.

## Verificação e pendências

A checagem TypeScript e a geração dos bundles Android e web passaram. A tela inicial foi renderizada no Chrome e a API local respondeu com `200`. Ainda falta executar os fluxos completos no navegador, Expo Go ou emulador. O [README do frontend](../front/README.md) contém os passos de execução.
