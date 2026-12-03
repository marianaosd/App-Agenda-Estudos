# Planejamento do frontend

## Objetivo e tecnologias

Criar um aplicativo móvel em **React Native, Expo e TypeScript** para consumir a API da Agenda de Estudos. A implementação ainda não começou; este documento define a estrutura e as telas planejadas.

## Estrutura inicial

| Pasta | Uso previsto |
| --- | --- |
| `src/components/` | Componentes reutilizáveis de interface. |
| `src/navigation/` | Navegação entre as telas. |
| `src/screens/` | Listas e formulários das duas entidades. |
| `src/services/` | Requisições HTTP para a API. |
| `src/types/` | Tipos de disciplina, tarefa e respostas da API. |

As pastas já existem com `.gitkeep` para o commit inicial. Os arquivos do Expo e os componentes `.tsx` serão criados na etapa de implementação.

## Telas e fluxos planejados

| Tela | Ações |
| --- | --- |
| Lista de disciplinas | Ver, abrir para edição, iniciar cadastro e excluir. |
| Formulário de disciplina | Cadastrar ou editar nome e descrição. |
| Lista de tarefas | Ver tarefas, abrir para edição, iniciar cadastro e excluir. |
| Formulário de tarefa | Cadastrar ou editar título, disciplina, descrição, prazo e conclusão. |

O usuário precisará cadastrar uma disciplina antes de vinculá-la a uma tarefa. Após qualquer alteração, a lista correspondente deverá refletir os dados salvos na API. Antes de excluir, o aplicativo pedirá confirmação. Se a API impedir a exclusão de uma disciplina com tarefas, o aplicativo mostrará a mensagem recebida.

A API usa UUIDs como identificadores: `_id` identifica um registro e `disciplinaId` vincula a tarefa à disciplina. Esses campos serão representados como `string` nos tipos do aplicativo.

## Integração e experiência

- O endereço da API será configurado por `EXPO_PUBLIC_API_URL`, conforme `.env.example`.
- A lista terá estados de carregamento, vazia e erro.
- Os formulários deverão validar os campos obrigatórios antes do envio.
- O aplicativo deverá informar sucesso ou falha nas operações.
- A URL da API precisará ser acessível pelo emulador ou dispositivo usado nos testes.
