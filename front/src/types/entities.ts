export interface Disciplina {
  _id: string;
  nome: string;
  descricao: string;
  createdAt: string;
  updatedAt: string;
}

export interface Tarefa {
  _id: string;
  titulo: string;
  disciplinaId: string;
  descricao: string;
  prazo: string;
  concluida: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DisciplinaInput {
  nome: string;
  descricao: string;
}

export interface TarefaInput {
  titulo: string;
  disciplinaId: string;
  descricao: string;
  prazo: string;
  concluida: boolean;
}
