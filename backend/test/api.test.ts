import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import type { AddressInfo } from 'node:net';
import test from 'node:test';
import { createApp, type AppRepositories } from '../src/app';
import type { Disciplina, DisciplinaInput, Tarefa, TarefaInput } from '../src/types/entities';

function memoryRepositories(): AppRepositories {
  const disciplinas = new Map<string, Disciplina>();
  const tarefas = new Map<string, Tarefa>();
  const id = () => randomUUID();
  const now = () => new Date();

  return {
    disciplinasRepository: {
      list: async () => [...disciplinas.values()],
      findById: async (key) => disciplinas.get(key) ?? null,
      create: async (data: DisciplinaInput) => {
        const item = { _id: id(), ...data, createdAt: now(), updatedAt: now() };
        disciplinas.set(item._id, item);
        return item;
      },
      updateById: async (key, data: DisciplinaInput) => {
        const current = disciplinas.get(key);
        if (!current) return null;
        const item = { ...current, ...data, updatedAt: now() };
        disciplinas.set(key, item);
        return item;
      },
      deleteById: async (key) => disciplinas.delete(key),
    },
    tarefasRepository: {
      list: async () => [...tarefas.values()],
      findById: async (key) => tarefas.get(key) ?? null,
      existsByDisciplinaId: async (key) =>
        [...tarefas.values()].some((item) => item.disciplinaId === key),
      create: async (data: TarefaInput) => {
        const item = { _id: id(), ...data, createdAt: now(), updatedAt: now() };
        tarefas.set(item._id, item);
        return item;
      },
      updateById: async (key, data: TarefaInput) => {
        const current = tarefas.get(key);
        if (!current) return null;
        const item = { ...current, ...data, updatedAt: now() };
        tarefas.set(key, item);
        return item;
      },
      deleteById: async (key) => tarefas.delete(key),
    },
  };
}

async function withApi(
  callback: (request: RequestFn, baseUrl: string) => Promise<void>,
): Promise<void> {
  const server = createApp(memoryRepositories()).listen(0, '127.0.0.1');
  await once(server, 'listening');
  const baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

  const request: RequestFn = async (method, path, body) => {
    const response = await fetch(`${baseUrl}${path}`, {
      method,
      headers: body === undefined ? {} : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    return {
      status: response.status,
      body: response.status === 204 ? null : await response.json(),
    };
  };

  try {
    await callback(request, baseUrl);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

type RequestFn = (
  method: string,
  path: string,
  body?: unknown,
) => Promise<{ status: number; body: any }>;

test('executa os dois CRUDs e protege disciplinas com tarefas', async () => {
  await withApi(async (request) => {
    const createdDisciplina = await request('POST', '/api/disciplinas', {
      nome: 'Matemática',
      descricao: 'Álgebra',
    });
    assert.equal(createdDisciplina.status, 201);
    const disciplinaId: string = createdDisciplina.body._id;

    const disciplinas = await request('GET', '/api/disciplinas');
    assert.equal(disciplinas.status, 200);
    assert.equal(disciplinas.body.length, 1);
    assert.equal((await request('GET', `/api/disciplinas/${disciplinaId}`)).body._id, disciplinaId);

    const updatedDisciplina = await request('PUT', `/api/disciplinas/${disciplinaId}`, {
      nome: 'Matemática II',
      descricao: '',
    });
    assert.equal(updatedDisciplina.status, 200);
    assert.equal(updatedDisciplina.body.nome, 'Matemática II');

    const createdTarefa = await request('POST', '/api/tarefas', {
      titulo: 'Revisar funções',
      disciplinaId,
      prazo: '2026-12-10',
    });
    assert.equal(createdTarefa.status, 201);
    assert.equal(createdTarefa.body.concluida, false);
    const tarefaId: string = createdTarefa.body._id;

    const tarefas = await request('GET', '/api/tarefas');
    assert.equal(tarefas.status, 200);
    assert.equal(tarefas.body.length, 1);
    assert.equal((await request('GET', `/api/tarefas/${tarefaId}`)).body.disciplinaId, disciplinaId);

    const updatedTarefa = await request('PUT', `/api/tarefas/${tarefaId}`, {
      titulo: 'Revisar derivadas',
      disciplinaId,
      descricao: 'Lista 2',
      prazo: '',
      concluida: true,
    });
    assert.equal(updatedTarefa.status, 200);
    assert.equal(updatedTarefa.body.concluida, true);
    assert.equal(updatedTarefa.body.prazo, '');

    const blocked = await request('DELETE', `/api/disciplinas/${disciplinaId}`);
    assert.equal(blocked.status, 409);
    assert.match(blocked.body.erro, /tarefas/);

    assert.equal((await request('DELETE', `/api/tarefas/${tarefaId}`)).status, 204);
    assert.equal((await request('GET', `/api/tarefas/${tarefaId}`)).status, 404);
    assert.equal((await request('DELETE', `/api/disciplinas/${disciplinaId}`)).status, 204);
    assert.equal((await request('GET', `/api/disciplinas/${disciplinaId}`)).status, 404);
  });
});

test('rejeita dados inválidos e disciplina inexistente', async () => {
  await withApi(async (request, baseUrl) => {
    assert.equal((await request('POST', '/api/disciplinas', { nome: ' ' })).status, 400);
    assert.equal((await request('POST', '/api/disciplinas', { nome: 'A', extra: 1 })).status, 400);
    assert.equal((await request('GET', '/api/tarefas/id-invalido')).status, 400);

    const missingId = '507f1f77-bcf8-4cd7-9943-901100000011';
    assert.equal((await request('POST', '/api/tarefas', {
      titulo: 'Tarefa', disciplinaId: missingId,
    })).status, 404);
    assert.equal((await request('POST', '/api/tarefas', {
      titulo: 'Tarefa', disciplinaId: missingId, prazo: '2026-02-30',
    })).status, 400);
    assert.equal((await request('GET', '/nao-existe')).status, 404);

    const malformed = await fetch(`${baseUrl}/api/disciplinas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{',
    });
    assert.equal(malformed.status, 400);
    assert.deepEqual(await malformed.json(), { erro: 'JSON inválido.' });
  });
});
