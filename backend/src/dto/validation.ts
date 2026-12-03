import { ApiError } from '../errors/ApiError';

export function requireBody(body: unknown, allowedFields: string[]): Record<string, unknown> {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    throw new ApiError(400, 'Envie um objeto JSON válido.');
  }
  const record = body as Record<string, unknown>;
  const unknown = Object.keys(record).find((key) => !allowedFields.includes(key));
  if (unknown) throw new ApiError(400, `Campo não permitido: ${unknown}.`);
  return record;
}

export function requiredText(value: unknown, field: string, maxLength: number): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw new ApiError(400, `O campo ${field} é obrigatório.`);
  }
  const normalized = value.trim();
  if (normalized.length > maxLength) {
    throw new ApiError(400, `O campo ${field} deve ter até ${maxLength} caracteres.`);
  }
  return normalized;
}

export function optionalText(value: unknown, field: string, maxLength: number): string {
  if (value === undefined) return '';
  if (typeof value !== 'string') {
    throw new ApiError(400, `O campo ${field} deve ser um texto.`);
  }
  const normalized = value.trim();
  if (normalized.length > maxLength) {
    throw new ApiError(400, `O campo ${field} deve ter até ${maxLength} caracteres.`);
  }
  return normalized;
}

export function parseId(value: unknown, field = 'id'): string {
  if (typeof value !== 'string' || !/^[a-f\d]{8}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{12}$/i.test(value)) {
    throw new ApiError(400, `O campo ${field} deve ser um ID válido.`);
  }
  return value;
}
