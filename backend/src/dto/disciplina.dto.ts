import type { Disciplina, DisciplinaInput } from '../types/entities';
import { optionalText, requiredText, requireBody } from './validation';

export function parseDisciplinaInput(body: unknown): DisciplinaInput {
  const data = requireBody(body, ['nome', 'descricao']);
  return {
    nome: requiredText(data.nome, 'nome', 80),
    descricao: optionalText(data.descricao, 'descricao', 500),
  };
}

export function toDisciplinaResponse(disciplina: Disciplina) {
  return {
    _id: disciplina._id,
    nome: disciplina.nome,
    descricao: disciplina.descricao,
    createdAt: disciplina.createdAt.toISOString(),
    updatedAt: disciplina.updatedAt.toISOString(),
  };
}
