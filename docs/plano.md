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
- [x] Configurar `backend/.env` com as credenciais do PostgreSQL local.
- [x] Confirmar o acesso ao banco local e a existência das tabelas `disciplinas` e `tarefas`.
- [x] Confirmar manualmente a persistência na instância local de PostgreSQL.
- [x] Atualizar [backend.md](backend.md), [projeto.md](projeto.md) e o README do backend com os comandos reais.

## 3. Frontend em Expo

- [x] Iniciar o projeto React Native com Expo e TypeScript.
- [x] Adicionar configuração da URL da API por `EXPO_PUBLIC_API_URL`.
- [x] Preencher `front/.env` para uso no Chrome neste PC.
- [x] Ajustar `front/.env` para o endereço acessível pelo emulador ou celular quando for testá-lo.
- [x] Criar a navegação entre disciplinas e tarefas.
- [x] Criar lista e formulário de disciplinas.
- [x] Criar lista e formulário de tarefas, incluindo seleção de disciplina.
- [x] Integrar cadastro, listagem, edição e exclusão das duas entidades com a API.
- [x] Mostrar carregamento, erros, lista vazia e confirmação antes de excluir.
- [x] Verificar os tipos e gerar o bundle Android.
- [x] Adicionar suporte web para abrir o aplicativo no Chrome.
- [x] Verificar a tela inicial no Chrome com a API local.
- [x] Testar manualmente os dois CRUDs no Chrome, seguindo o roteiro abaixo.
- [x] Testar os mesmos fluxos no Expo Go ou emulador Android.
- [x] Adicionar barra superior com o título `Agenda de estudos` e remover o título repetido do dashboard.
- [x] Trocar a paleta verde e azul por tons de rosa.
- [x] Mostrar modais do aplicativo após cadastro, edição e exclusão, e antes de confirmar uma exclusão.
- [x] Atualizar [frontend.md](frontend.md), [projeto.md](projeto.md) e o README do frontend com os comandos reais.

## 4. Integração e revisão

- [x] Executar API, PostgreSQL e aplicativo web juntos.
- [x] Confirmar que os dados permanecem após atualizar a página e reiniciar o backend.
- [x] Verificar cadastro, listagem, edição e exclusão dos dois CRUDs no Chrome.
- [x] Verificar que uma disciplina com tarefas não pode ser excluída.
- [x] Verificar confirmação de exclusão, validações dos formulários, mensagem de erro de conexão e recuperação.
- [x] Revisar mensagens de erro e instruções dos READMEs após os testes manuais.
- [x] Registrar aqui o resultado dos testes manuais.
- [x] Repetir no Chrome e no Expo Go ou emulador os fluxos de cadastro, edição e exclusão com os novos modais.
- [x] Conferir a barra superior e a paleta rosa nas telas de listas e formulários.

### Roteiro manual de integração

Use nomes exclusivos, como `Disciplina Teste Manual` e `Tarefa Teste Manual`, para identificar e remover apenas os registros deste teste.

1. **Iniciar o banco e a API.** Com o PostgreSQL em execução e `backend/.env` configurado, abra um terminal em `backend` e rode `npm.cmd run dev`. Abra `http://localhost:3000/api/disciplinas` e `http://localhost:3000/api/tarefas` no Chrome. **Esperado:** ambas as URLs mostram listas JSON (podem ser `[]`).
2. **Abrir o app.** Em `front/.env`, use `EXPO_PUBLIC_API_URL=http://localhost:3000`. Em outro terminal, na pasta `front`, rode `npm.cmd run web -- --localhost`. Abra no Chrome a URL exibida pelo Expo, geralmente `http://localhost:8081` ou `http://localhost:8082`. **Esperado:** a tela de tarefas abre sem erro de conexão, com `Agenda de estudos` na barra superior e paleta rosa. O título não se repete no dashboard.
3. **Validar disciplina.** Abra **Disciplinas > + Nova** e tente criar sem nome. **Esperado:** aparece `Informe o nome da disciplina.`. Preencha nome e descrição e crie. **Esperado:** aparece o modal `Disciplina criada`; toque em **Entendi** e confira a lista. Edite o nome e salve. **Esperado:** aparece o modal `Disciplina atualizada` e a lista mostra o nome novo.
4. **Validar tarefa.** Abra **Tarefas > + Nova** e tente criar sem título. **Esperado:** aparece `Informe o título da tarefa.`. Preencha o título, escolha a disciplina e informe o prazo `2026-02-30`. Tente salvar. **Esperado:** aparece o erro de prazo inválido. Troque para uma data real no formato `AAAA-MM-DD`, crie a tarefa e edite título, descrição ou conclusão. **Esperado:** aparecem os modais `Tarefa criada` e `Tarefa atualizada` após cada ação; a lista mostra os novos dados e a disciplina correta.
5. **Conferir persistência.** Atualize a página do Chrome. **Esperado:** a disciplina e a tarefa continuam nas listas com as edições. No pgAdmin, confira as tabelas com `SELECT * FROM disciplinas;` e `SELECT * FROM tarefas;`. **Esperado:** os registros de teste constam nelas.
6. **Testar parada e retorno da API.** Pare o backend com `Ctrl+C` e atualize a página. **Esperado:** o app mostra erro de conexão. Inicie novamente com `npm.cmd run dev` e clique em **Tentar novamente**. **Esperado:** as listas voltam, mantendo a disciplina e a tarefa. Isso confirma a persistência após reiniciar o backend.
7. **Validar exclusão protegida.** Em **Disciplinas**, tente excluir a disciplina que ainda possui a tarefa e confirme no modal do aplicativo. **Esperado:** outro modal mostra `Exclua ou mova as tarefas desta disciplina antes de excluí-la.` e a disciplina permanece.
8. **Validar confirmação e limpar os testes.** Em **Tarefas**, clique em **Excluir** na tarefa de teste e escolha **Cancelar** no modal. **Esperado:** ela permanece. Repita e confirme; aparece `Tarefa excluída` em um modal e a tarefa some. Exclua a disciplina de teste e confirme; aparece `Disciplina excluída` em um modal e ela também some. Atualize a página e confira que ambas continuam ausentes. No pgAdmin, confirme que os registros de teste não aparecem mais.

Depois, repita os passos 3 a 8 no Expo Go ou emulador Android. Ajuste `EXPO_PUBLIC_API_URL` conforme [frontend.md](frontend.md) e reinicie o Expo para aplicar a mudança. Marque os itens acima apenas após conferir cada resultado.

## 5. Entrega

- [x] Publicar **um repositório GitHub** com `front/`, `backend/`, `docs/` e o README geral.
- [x] Conferir que o README geral e os READMEs de `front/` e `backend/` explicam como executar o projeto.
- [x] Enviar o link do repositório na atividade da faculdade.
