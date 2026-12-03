import type { ErrorRequestHandler } from 'express';
import { ApiError } from '../errors/ApiError';

export const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
  if (error instanceof ApiError) {
    res.status(error.status).json({ erro: error.message });
    return;
  }
  const code = error !== null && typeof error === 'object' && 'code' in error
    ? error.code
    : undefined;
  if (code === '23503') {
    res.status(409).json({ erro: 'Operação impedida por vínculo entre disciplina e tarefa.' });
    return;
  }
  if (['22P02', '22007', '22001', '23502', '23514'].includes(String(code))) {
    res.status(400).json({ erro: 'Dados inválidos.' });
    return;
  }
  if (error instanceof SyntaxError && 'status' in error && error.status === 400) {
    res.status(400).json({ erro: 'JSON inválido.' });
    return;
  }
  console.error(error);
  res.status(500).json({ erro: 'Erro interno do servidor.' });
};
