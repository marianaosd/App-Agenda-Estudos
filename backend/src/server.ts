import 'dotenv/config';
import { createApp } from './app';
import { createDatabasePool } from './config/database';
import { PostgresDisciplinasRepository } from './repositories/postgresDisciplinasRepository';
import { PostgresTarefasRepository } from './repositories/postgresTarefasRepository';

async function start(): Promise<void> {
  const uri = process.env.DATABASE_URL;
  const port = Number(process.env.PORT || 3000);
  if (!uri) throw new Error('Defina DATABASE_URL no arquivo .env.');
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT deve ser um número entre 1 e 65535.');
  }

  const pool = createDatabasePool(uri);
  try {
    await pool.query('SELECT 1');
  } catch (error) {
    await pool.end();
    throw error;
  }

  createApp({
    disciplinasRepository: new PostgresDisciplinasRepository(pool),
    tarefasRepository: new PostgresTarefasRepository(pool),
  }).listen(port, () => console.log(`API disponível em http://localhost:${port}`));
}

start().catch((error: unknown) => {
  console.error('Falha ao iniciar a API:', error);
  process.exitCode = 1;
});
