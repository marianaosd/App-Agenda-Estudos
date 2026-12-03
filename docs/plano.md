# Plano de tarefas até a entrega

Marque cada tarefa quando for concluída e atualize os documentos afetados pela mudança.

## 1. Planejamento e estrutura inicial

- [x] Escolher o tema Agenda de Estudos.
- [x] Definir os CRUDs de disciplinas e tarefas.
- [x] Definir a relação entre as duas entidades e a regra de exclusão.
- [x] Criar a estrutura inicial de `docs/`, `front/` e `backend/`.
- [x] Documentar o projeto, o backend e o frontend.
- [x] Fazer o commit inicial da estrutura, antes de implementar o backend.

## 2. Backend em TypeScript

- [x] Iniciar o projeto Node.js com TypeScript e configurar scripts de desenvolvimento, compilação e execução.
- [x] Instalar Express, `pg` e as dependências necessárias.
- [x] Configurar variáveis de ambiente e conexão com PostgreSQL.
- [x] Criar o esquema SQL de disciplina e tarefa.
- [x] Criar DTOs para validar entradas e definir o formato das respostas.
- [x] Criar repositories para acesso aos dados de cada entidade.
- [x] Criar services com as regras de negócio e o vínculo entre as entidades.
- [x] Criar controllers e rotas HTTP para os dois CRUDs.
- [x] Tratar IDs inválidos, dados inválidos, registros ausentes e conflito ao excluir disciplina com tarefas.
- [x] Testar os dois CRUDs pela API HTTP com repositórios em memória.
- [ ] Configurar `backend/.env` com as credenciais do PostgreSQL local.
- [ ] Criar o banco `agenda_estudos` e preparar as tabelas com `npm run db:init`.
- [ ] Confirmar a persistência na instância local de PostgreSQL.
- [x] Atualizar [backend.md](backend.md), [projeto.md](projeto.md) e o README do backend com os comandos reais.

## 3. Frontend em Expo

- [x] Iniciar o projeto React Native com Expo e TypeScript.
- [x] Adicionar configuração da URL da API por `EXPO_PUBLIC_API_URL`.
- [x] Preencher `front/.env` para uso no Chrome neste PC.
- [ ] Ajustar `front/.env` para o endereço acessível pelo emulador ou celular quando for testá-lo.
- [x] Criar a navegação entre disciplinas e tarefas.
- [x] Criar lista e formulário de disciplinas.
- [x] Criar lista e formulário de tarefas, incluindo seleção de disciplina.
- [x] Integrar cadastro, listagem, edição e exclusão das duas entidades com a API.
- [x] Mostrar carregamento, erros, lista vazia e confirmação antes de excluir.
- [x] Verificar os tipos e gerar o bundle Android.
- [x] Adicionar suporte web para abrir o aplicativo no Chrome.
- [x] Verificar a tela inicial no Chrome com a API local.
- [ ] Testar os fluxos no aplicativo.
- [x] Atualizar [frontend.md](frontend.md), [projeto.md](projeto.md) e o README do frontend com os comandos reais.

## 4. Integração e revisão

- [ ] Executar API, PostgreSQL e aplicativo juntos.
- [ ] Confirmar que os dados permanecem após reiniciar o aplicativo e o backend.
- [ ] Verificar os dois CRUDs completos no aplicativo.
- [ ] Verificar que uma disciplina com tarefas não pode ser excluída.
- [ ] Revisar mensagens de erro, validações e instruções dos READMEs.
- [ ] Atualizar a documentação com o resultado final.

## 5. Entrega

- [ ] Publicar o frontend e o backend em **dois repositórios GitHub separados**.
- [ ] Conferir que cada repositório contém um README com instruções de execução.
- [ ] Enviar os dois links na atividade da faculdade.
