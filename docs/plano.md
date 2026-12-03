# Plano de tarefas até a entrega

Marque cada tarefa quando for concluída e atualize os documentos afetados pela mudança.

## 1. Planejamento e estrutura inicial

- [x] Escolher o tema Agenda de Estudos.
- [x] Definir os CRUDs de disciplinas e tarefas.
- [x] Definir a relação entre as duas entidades e a regra de exclusão.
- [x] Criar a estrutura inicial de `docs/`, `front/` e `backend/`.
- [x] Documentar o projeto, o backend e o frontend.
- [ ] Fazer o commit inicial da estrutura, antes de implementar o backend.

## 2. Backend em TypeScript

- [ ] Iniciar o projeto Node.js com TypeScript e configurar scripts de desenvolvimento, compilação e execução.
- [ ] Instalar Express, Mongoose e as dependências necessárias.
- [ ] Configurar variáveis de ambiente e conexão com MongoDB.
- [ ] Criar os modelos Mongoose de disciplina e tarefa.
- [ ] Criar DTOs para validar entradas e definir o formato das respostas.
- [ ] Criar repositories para acesso aos dados de cada entidade.
- [ ] Criar services com as regras de negócio e o vínculo entre as entidades.
- [ ] Criar controllers e rotas HTTP para os dois CRUDs.
- [ ] Tratar IDs inválidos, dados inválidos, registros ausentes e conflito ao excluir disciplina com tarefas.
- [ ] Testar as operações e a persistência com MongoDB.
- [ ] Atualizar [backend.md](backend.md), [projeto.md](projeto.md) e o README do backend com os comandos reais.

## 3. Frontend em Expo

- [ ] Iniciar o projeto React Native com Expo e TypeScript.
- [ ] Configurar a URL da API para emulador ou dispositivo.
- [ ] Criar a navegação entre disciplinas e tarefas.
- [ ] Criar lista e formulário de disciplinas.
- [ ] Criar lista e formulário de tarefas, incluindo seleção de disciplina.
- [ ] Integrar cadastro, listagem, edição e exclusão das duas entidades com a API.
- [ ] Mostrar carregamento, erros, lista vazia e confirmação antes de excluir.
- [ ] Testar os fluxos no aplicativo.
- [ ] Atualizar [frontend.md](frontend.md), [projeto.md](projeto.md) e o README do frontend com os comandos reais.

## 4. Integração e revisão

- [ ] Executar API, MongoDB e aplicativo juntos.
- [ ] Confirmar que os dados permanecem após reiniciar o aplicativo e o backend.
- [ ] Verificar os dois CRUDs completos no aplicativo.
- [ ] Verificar que uma disciplina com tarefas não pode ser excluída.
- [ ] Revisar mensagens de erro, validações e instruções dos READMEs.
- [ ] Atualizar a documentação com o resultado final.

## 5. Entrega

- [ ] Publicar o frontend e o backend em **dois repositórios GitHub separados**.
- [ ] Conferir que cada repositório contém um README com instruções de execução.
- [ ] Enviar os dois links na atividade da faculdade.
