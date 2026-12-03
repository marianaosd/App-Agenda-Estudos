import type { Disciplina, DisciplinaInput, Tarefa, TarefaInput } from '../types/entities';

const baseUrl = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, '');

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  if (!baseUrl) {
    throw new Error('Configure EXPO_PUBLIC_API_URL no arquivo .env do frontend.');
  }

  let response: Response;
  try {
    response = await fetch(`${baseUrl}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
  } catch {
    throw new Error('Não foi possível conectar à API. Verifique se o backend está ligado e acessível.');
  }

  if (!response.ok) {
    let message = `A operação falhou (${response.status}).`;
    try {
      const body = (await response.json()) as { erro?: string };
      if (body.erro) message = body.erro;
    } catch {
      // Mantém a mensagem HTTP quando a resposta não é JSON.
    }
    throw new Error(message);
  }

  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export const api = {
  listarDisciplinas: () => request<Disciplina[]>('/api/disciplinas'),
  criarDisciplina: (data: DisciplinaInput) =>
    request<Disciplina>('/api/disciplinas', { method: 'POST', body: JSON.stringify(data) }),
  editarDisciplina: (id: string, data: DisciplinaInput) =>
    request<Disciplina>(`/api/disciplinas/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  excluirDisciplina: (id: string) =>
    request<void>(`/api/disciplinas/${id}`, { method: 'DELETE' }),
  listarTarefas: () => request<Tarefa[]>('/api/tarefas'),
  criarTarefa: (data: TarefaInput) =>
    request<Tarefa>('/api/tarefas', { method: 'POST', body: JSON.stringify(data) }),
  editarTarefa: (id: string, data: TarefaInput) =>
    request<Tarefa>(`/api/tarefas/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  excluirTarefa: (id: string) => request<void>(`/api/tarefas/${id}`, { method: 'DELETE' }),
};

export function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Ocorreu um erro inesperado.';
}
