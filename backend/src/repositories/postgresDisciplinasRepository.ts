import { randomUUID } from 'node:crypto';
import type { Pool } from 'pg';
import type { Disciplina, DisciplinaInput } from '../types/entities';
import type { DisciplinasRepository } from './contracts';

interface DisciplinaRow {
  id: string;
  nome: string;
  descricao: string;
  created_at: Date;
  updated_at: Date;
}

const columns = 'id, nome, descricao, created_at, updated_at';

function toRecord(row: DisciplinaRow): Disciplina {
  return {
    _id: row.id,
    nome: row.nome,
    descricao: row.descricao,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export class PostgresDisciplinasRepository implements DisciplinasRepository {
  constructor(private readonly pool: Pool) {}

  async list(): Promise<Disciplina[]> {
    const result = await this.pool.query<DisciplinaRow>(
      `SELECT ${columns} FROM disciplinas ORDER BY nome ASC, id ASC`,
    );
    return result.rows.map(toRecord);
  }

  async findById(id: string): Promise<Disciplina | null> {
    const result = await this.pool.query<DisciplinaRow>(
      `SELECT ${columns} FROM disciplinas WHERE id = $1`,
      [id],
    );
    return result.rows[0] ? toRecord(result.rows[0]) : null;
  }

  async create(data: DisciplinaInput): Promise<Disciplina> {
    const result = await this.pool.query<DisciplinaRow>(
      `INSERT INTO disciplinas (id, nome, descricao) VALUES ($1, $2, $3) RETURNING ${columns}`,
      [randomUUID(), data.nome, data.descricao],
    );
    return toRecord(result.rows[0]);
  }

  async updateById(id: string, data: DisciplinaInput): Promise<Disciplina | null> {
    const result = await this.pool.query<DisciplinaRow>(
      `UPDATE disciplinas SET nome = $2, descricao = $3, updated_at = NOW()
       WHERE id = $1 RETURNING ${columns}`,
      [id, data.nome, data.descricao],
    );
    return result.rows[0] ? toRecord(result.rows[0]) : null;
  }

  async deleteById(id: string): Promise<boolean> {
    const result = await this.pool.query('DELETE FROM disciplinas WHERE id = $1', [id]);
    return Boolean(result.rowCount);
  }
}
