import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createDatabasePool } from '../src/config/database';

async function main(): Promise<void> {
  const uri = process.env.DATABASE_URL;
  if (!uri) throw new Error('Defina DATABASE_URL no arquivo .env.');

  const schema = await readFile(resolve(process.cwd(), 'db/schema.sql'), 'utf8');
  const pool = createDatabasePool(uri);
  try {
    await pool.query(schema);
    console.log('Tabelas da Agenda de Estudos prontas.');
  } finally {
    await pool.end();
  }
}

main().catch((error: unknown) => {
  console.error('Falha ao preparar o banco:', error);
  process.exitCode = 1;
});
