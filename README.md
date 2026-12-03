# Agenda de Estudos

Aplicativo full stack para organizar a rotina de estudos. Nele, você cadastra **disciplinas** e cria **tarefas** vinculadas a cada uma, com descrição, prazo e estado de conclusão. É possível listar, editar e excluir registros das duas entidades. Os dados ficam salvos no PostgreSQL por meio de uma API, então continuam disponíveis ao fechar e abrir o aplicativo.

O projeto usa **React Native com Expo e TypeScript** no frontend e **Node.js, Express, TypeScript e PostgreSQL** no backend. A interface também pode ser aberta no Chrome para facilitar a execução e a conferência dos fluxos.

## Funcionalidades

- CRUD completo de disciplinas e tarefas.
- Vínculo obrigatório da tarefa com uma disciplina existente.
- Bloqueio da exclusão de disciplinas que ainda possuem tarefas.
- Validação dos formulários, estados de carregamento e mensagens de erro.
- Modais do aplicativo para confirmar exclusões e informar o resultado das ações.

## Estrutura do repositório

| Pasta | Responsabilidade | Organização interna |
| --- | --- | --- |
| [`docs/`](docs/projeto.md) | Documentar o objetivo, as decisões, o funcionamento de cada parte e o plano de entrega. | `projeto.md`, `backend.md`, `frontend.md` e `plano.md`. |
| [`backend/`](backend/README.md) | Expor a API HTTP e persistir disciplinas e tarefas no PostgreSQL. | `src/routes` recebe as rotas; `controllers` tratam HTTP; `dto` valida dados; `services` aplicam as regras; `repositories` executam SQL. O esquema fica em `db/schema.sql`. |
| [`front/`](front/README.md) | Mostrar as telas e consumir a API no Chrome, Expo Go ou emulador. | `src/screens` contém listas e formulários; `navigation` controla as abas e rotas; `components` reúne interface e tema; `services/api.ts` faz as requisições. `App.tsx` integra os fluxos. |

O caminho de uma operação é: **tela do app → serviço HTTP → rota/controller → DTO → service → repository → PostgreSQL**. Uma tarefa guarda o ID da disciplina à qual pertence. Por isso, a API rejeita a exclusão de uma disciplina com tarefas vinculadas.

## Requisitos

- Node.js **22.13 ou superior** e npm. Essa versão atende ao frontend; o backend aceita Node.js 20.19 ou superior.
- PostgreSQL em execução e uma conta com permissão para criar banco e tabelas.
- Para testar a interface: Chrome, Expo Go no celular ou emulador Android.

## Como rodar

Os comandos abaixo são para **PowerShell**, a partir da raiz do repositório. Em outros terminais, use `npm` no lugar de `npm.cmd`.

### 1. Preparar o PostgreSQL e iniciar o backend

1. Crie um banco chamado `agenda_estudos` no pgAdmin. No Query Tool, conectado a um banco administrativo como `postgres`, você também pode executar `CREATE DATABASE agenda_estudos;`.
2. No terminal, instale as dependências e copie o exemplo de configuração:

   ```powershell
   cd backend
   npm.cmd ci
   Copy-Item .env.example .env
   ```

3. Edite `backend/.env` e ajuste a senha e, se necessário, o usuário, a porta e o nome do banco:

   ```dotenv
   PORT=3000
   DATABASE_URL=postgresql://postgres:SUA_SENHA@127.0.0.1:5432/agenda_estudos
   ```

4. Crie as tabelas e inicie a API:

   ```powershell
   npm.cmd run db:init
   npm.cmd run dev
   ```

A API ficará em `http://localhost:3000`. Abra `http://localhost:3000/api/disciplinas` para conferir a conexão; a resposta deve ser uma lista JSON, mesmo que vazia (`[]`). Deixe esse terminal aberto. O arquivo `.env` é local e não deve ser enviado ao Git.

### 2. Configurar e iniciar o frontend

Abra **outro terminal** na raiz do repositório:

```powershell
cd front
npm.cmd ci
Copy-Item .env.example .env
```

Edite `front/.env` para apontar ao backend pelo endereço acessível ao dispositivo:

| Onde abrir o app | Valor de `EXPO_PUBLIC_API_URL` |
| --- | --- |
| Chrome no mesmo computador | `http://localhost:3000` |
| Emulador Android | `http://10.0.2.2:3000` |
| Celular na mesma rede do computador | `http://IP_LOCAL_DO_PC:3000` |

Para abrir no **Chrome**, execute `npm.cmd run web -- --localhost` e use a URL mostrada pelo Expo. Ela costuma ser `http://localhost:8081`, mas a porta pode mudar se estiver ocupada.

Para abrir no **Expo Go ou emulador Android**, execute `npm.cmd start` e leia o QR Code com o Expo Go ou pressione `a` para abrir o emulador. Se mudar `front/.env`, reinicie o Expo para aplicar a nova URL. Mantenha a API e o PostgreSQL em execução enquanto usar o app.

## Conferência e documentação

- O roteiro para testar manualmente os dois CRUDs, a persistência e os modais está em [`docs/plano.md`](docs/plano.md#roteiro-manual-de-integração).
- Os detalhes de configuração e os comandos de cada parte estão nos READMEs de [`backend/`](backend/README.md) e [`front/`](front/README.md).
- A visão geral e as decisões do projeto estão em [`docs/projeto.md`](docs/projeto.md); a arquitetura está detalhada em [`docs/backend.md`](docs/backend.md) e [`docs/frontend.md`](docs/frontend.md).

Este repositório reúne o frontend, o backend e a documentação em um único lugar.
