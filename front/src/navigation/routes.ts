import type { Disciplina, Tarefa } from '../types/entities';

export type AppRoute =
  | { name: 'tarefas' }
  | { name: 'disciplinas' }
  | { name: 'tarefaForm'; tarefa?: Tarefa }
  | { name: 'disciplinaForm'; disciplina?: Disciplina };
