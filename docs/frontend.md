# Frontend

## Tecnologias e objetivo

O aplicativo móvel foi implementado em **React Native, Expo e TypeScript**. Ele consome a API para os dois CRUDs da Agenda de Estudos. O projeto usa o template TypeScript do Expo e componentes nativos para as telas.

## Estrutura

| Caminho | Responsabilidade |
| --- | --- |
| `front/App.tsx` | Carregar dados, controlar a navegação e executar as ações dos CRUDs. |
| `front/src/navigation/` | Alternar entre as abas de tarefas e disciplinas e representar as rotas de formulário. |
| `front/src/screens/` | Listas e formulários de ambas as entidades. |
| `front/src/components/` | Botões, campos, modal de ações, estados vazios e paleta rosa. |
| `front/src/services/api.ts` | Fazer requisições HTTP e converter falhas em mensagens legíveis. |
| `front/src/types/` | Definir tipos das entidades e dados enviados à API. |

## Telas e fluxos

| Tela | Ações implementadas |
| --- | --- |
| Lista de tarefas | Ver tarefas, totais de abertas e concluídas, atualizar lista, abrir cadastro e edição, excluir. |
| Formulário de tarefa | Informar título, escolher disciplina, descrição, prazo e conclusão; cadastrar ou editar. |
| Lista de disciplinas | Ver disciplinas e quantidade de tarefas, atualizar lista, abrir cadastro e edição, excluir. |
| Formulário de disciplina | Informar nome e descrição; cadastrar ou editar. |

O título **Agenda de estudos** aparece na barra superior, acima das telas. O dashboard de tarefas mantém seus indicadores sem repetir esse título. Após cadastrar ou editar, o aplicativo mostra um modal de sucesso. A exclusão pede confirmação em um modal próprio, com opções **Cancelar** e **Excluir**; após concluir, aparece um modal de sucesso. Se a API retornar `409` ao excluir uma disciplina com tarefas, o motivo aparece em um modal de erro. Os formulários verificam campos obrigatórios e formato de prazo; a API faz a validação final. As listas mostram carregamento, erro de carregamento e estado vazio.

## Integração com a API

O endereço da API vem de `EXPO_PUBLIC_API_URL` no arquivo `front/.env`, conforme `.env.example`. Para abrir no Chrome no mesmo PC, use `http://localhost:3000` e execute `npm run web -- --localhost`; o app fica por padrão em `http://localhost:8081`, mas o terminal mostra outra porta se essa estiver ocupada. O emulador Android usa `http://10.0.2.2:3000`; um celular físico usa o IP local do PC, na mesma rede. A variável contém apenas a URL da API, sem credenciais.

Os IDs da API são UUIDs em `string`: `_id` identifica um registro e `disciplinaId` vincula tarefa e disciplina. Após cadastrar, editar ou excluir, o app busca novamente as duas listas para refletir os dados persistidos.

## Verificação e pendências

Os dois CRUDs e a persistência passaram no roteiro manual anterior. Após a mudança de paleta e modais, ainda é necessário conferir novamente as ações no Chrome e no Expo Go ou emulador Android. O roteiro atualizado, com resultados esperados, está em [plano.md](plano.md#roteiro-manual-de-integração). O [README do frontend](../front/README.md) explica como iniciar o aplicativo.
