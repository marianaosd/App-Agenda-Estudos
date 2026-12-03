# Agenda de Estudos — frontend

Aplicativo móvel em **React Native, Expo e TypeScript** para gerenciar disciplinas e tarefas de estudo. O app consome a API do backend deste projeto.

## Requisitos

- Node.js compatível com o SDK do Expo usado no projeto (Node.js 22.13 ou superior).
- Backend em execução com PostgreSQL e tabelas criadas.
- Expo Go no celular ou um emulador Android para abrir o aplicativo.
- Para usar o Chrome, as dependências web já estão incluídas no projeto.

## Como rodar

1. Na pasta `front`, instale as dependências: `npm ci`.
2. Copie `.env.example` para `.env`. No PowerShell: `Copy-Item .env.example .env`.
3. Ajuste `EXPO_PUBLIC_API_URL` no `.env` para um endereço que o dispositivo consiga acessar:

   - Emulador Android: `http://10.0.2.2:3000`.
   - Celular físico na mesma rede do PC: `http://IP_LOCAL_DO_PC:3000`.

4. Inicie o Expo: `npm start`. Abra o app pelo QR Code no Expo Go ou pressione `a` no terminal para abrir o emulador Android.

**No Chrome neste PC:** coloque `EXPO_PUBLIC_API_URL=http://localhost:3000` em `front/.env`, execute `npm run web -- --localhost` na pasta `front` e abra o endereço mostrado no terminal. A porta padrão é **http://localhost:8081**; se estiver ocupada, o Expo escolhe outra, como **http://localhost:8082**. O backend deve estar rodando separadamente na porta `3000`. No PowerShell, use `npm.cmd run web -- --localhost`.

No PowerShell com execução de scripts desabilitada, use `npm.cmd ci` e `npm.cmd start`. A API deve estar ligada durante o uso do aplicativo. Se o celular não conseguir acessar a API, confira a rede local, a URL e a liberação da porta `3000` no firewall do PC.

`EXPO_PUBLIC_API_URL` contém apenas o endereço público da API. Não coloque senhas do banco ou outros segredos nessa variável.

## Funcionalidades

- CRUD de disciplinas: cadastrar, listar, editar e excluir.
- CRUD de tarefas: cadastrar, listar, editar e excluir, selecionando uma disciplina.
- Confirmação antes de excluir e mensagem da API quando uma disciplina ainda tem tarefas.
- Estados de carregamento, erro e lista vazia; atualização puxando a lista para baixo.
- Validação básica dos formulários e mensagens de sucesso.

## Organização

- `App.tsx`: estado do aplicativo e integração dos fluxos.
- `src/navigation/`: abas e rotas das telas.
- `src/screens/`: listas e formulários.
- `src/components/`: componentes e cores reutilizáveis.
- `src/services/api.ts`: requisições à API.
- `src/types/`: tipos de disciplina, tarefa e entradas.

## Verificação

`npm run typecheck` verifica os tipos TypeScript. Os bundles Android e web podem ser gerados com `npx expo export --platform android` e `npx expo export --platform web`. A tela inicial foi verificada no Chrome com a API local; os fluxos completos ainda precisam ser conferidos no navegador e no Expo Go ou emulador.
