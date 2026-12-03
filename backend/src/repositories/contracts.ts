import type { Disciplina, DisciplinaInput, Tarefa, TarefaInput } from '../types/entities';

export interface DisciplinasRepository {
  list(): Promise<Disciplina[]>;
  findById(id: string): Promise<Disciplina | null>;
  create(data: DisciplinaInput): Promise<Disciplina>;
  updateById(id: string, data: DisciplinaInput): Promise<Disciplina | null>;
  deleteById(id: string): Promise<boolean>;
}

export interface TarefasRepository {
  list(): Promise<Tarefa[]>;
  findById(id: string): Promise<Tarefa | null>;
  existsByDisciplinaId(disciplinaId: string): Promise<boolean>;
  create(data: TarefaInput): Promise<Tarefa>;
  updateById(id: string, data: TarefaInput): Promise<Tarefa | null>;
  deleteById(id: string): Promise<boolean>;
}
