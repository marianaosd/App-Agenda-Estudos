import { randomUUID } from 'node:crypto';
import type { Pool } from 'pg';
import type { Tarefa, TarefaInput } from '../types/entities';
import type { TarefasRepository } from './contracts';

interface TarefaRow {
  id: string;
  titulo: string;
  disciplina_id: string;
  descricao: string;
  prazo: string | null;
  concluida: boolean;
  created_at: Date;
  updated_at: Date;
}

const columns = `id, titulo, disciplina_id, descricao,
  to_char(prazo, 'YYYY-MM-DD') AS prazo, concluida, created_at, updated_at`;

function toRecord(row: TarefaRow): Tarefa {
  return {
    _id: row.id,
    titulo: row.titulo,
    disciplinaId: row.disciplina_id,
    descricao: row.descricao,
    prazo: row.prazo ?? '',
    concluida: row.concluida,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export class PostgresTarefasRepository implements TarefasRepository {
  constructor(private readonly pool: Pool) {}

  async list(): Promise<Tarefa[]> {
    const result = await this.pool.query<TarefaRow>(
      `SELECT ${columns} FROM tarefas ORDER BY created_at DESC, id DESC`,
    );
    return result.rows.map(toRecord);
  }

  async findById(id: string): Promise<Tarefa | null> {
    const result = await this.pool.query<TarefaRow>(
      `SELECT ${columns} FROM tarefas WHERE id = $1`,
      [id],
    );
    return result.rows[0] ? toRecord(result.rows[0]) : null;
  }

  async existsByDisciplinaId(disciplinaId: string): Promise<boolean> {
    const result = await this.pool.query<{ present: boolean }>(
      'SELECT EXISTS (SELECT 1 FROM tarefas WHERE disciplina_id = $1) AS present',
      [disciplinaId],
    );
    return result.rows[0].present;
  }

  async create(data: TarefaInput): Promise<Tarefa> {
    const result = await this.pool.query<TarefaRow>(
      `INSERT INTO tarefas (id, titulo, disciplina_id, descricao, prazo, concluida)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING ${columns}`,
      [randomUUID(), data.titulo, data.disciplinaId, data.descricao, data.prazo || null, data.concluida],
    );
    return toRecord(result.rows[0]);
  }

  async updateById(id: string, data: TarefaInput): Promise<Tarefa | null> {
    const result = await this.pool.query<TarefaRow>(
      `UPDATE tarefas SET titulo = $2, disciplina_id = $3, descricao = $4,
       prazo = $5, concluida = $6, updated_at = NOW()
       WHERE id = $1 RETURNING ${columns}`,
      [id, data.titulo, data.disciplinaId, data.descricao, data.prazo || null, data.concluida],
    );
    return result.rows[0] ? toRecord(result.rows[0]) : null;
  }

  async deleteById(id: string): Promise<boolean> {
    const result = await this.pool.query('DELETE FROM tarefas WHERE id = $1', [id]);
    return Boolean(result.rowCount);
  }
}
