export interface DisciplinaInput {
  nome: string;
  descricao: string;
}

export interface Disciplina extends DisciplinaInput {
  _id: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TarefaInput {
  titulo: string;
  disciplinaId: string;
  descricao: string;
  prazo: string;
  concluida: boolean;
}

export interface Tarefa extends TarefaInput {
  _id: string;
  createdAt: Date;
  updatedAt: Date;
}
