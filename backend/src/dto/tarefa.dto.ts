import { ApiError } from '../errors/ApiError';
import type { Tarefa, TarefaInput } from '../types/entities';
import { optionalText, parseId, requiredText, requireBody } from './validation';

function parsePrazo(value: unknown): string {
  if (value === undefined || value === '') return '';
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new ApiError(400, 'O campo prazo deve estar no formato AAAA-MM-DD.');
  }
  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    throw new ApiError(400, 'O campo prazo deve conter uma data válida.');
  }
  return value;
}

export function parseTarefaInput(body: unknown): TarefaInput {
  const data = requireBody(body, ['titulo', 'disciplinaId', 'descricao', 'prazo', 'concluida']);
  if (data.concluida !== undefined && typeof data.concluida !== 'boolean') {
    throw new ApiError(400, 'O campo concluida deve ser verdadeiro ou falso.');
  }
  return {
    titulo: requiredText(data.titulo, 'titulo', 120),
    disciplinaId: parseId(data.disciplinaId, 'disciplinaId'),
    descricao: optionalText(data.descricao, 'descricao', 500),
    prazo: parsePrazo(data.prazo),
    concluida: (data.concluida as boolean | undefined) ?? false,
  };
}

export function toTarefaResponse(tarefa: Tarefa) {
  return {
    _id: tarefa._id,
    titulo: tarefa.titulo,
    disciplinaId: tarefa.disciplinaId,
    descricao: tarefa.descricao,
    prazo: tarefa.prazo,
    concluida: tarefa.concluida,
    createdAt: tarefa.createdAt.toISOString(),
    updatedAt: tarefa.updatedAt.toISOString(),
  };
}
