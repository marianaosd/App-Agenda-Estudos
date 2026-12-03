import cors from 'cors';
import express, { type Express } from 'express';
import { DisciplinasController } from './controllers/disciplinasController';
import { TarefasController } from './controllers/tarefasController';
import { errorHandler } from './middlewares/errorHandler';
import type { DisciplinasRepository, TarefasRepository } from './repositories/contracts';
import { createDisciplinasRoutes } from './routes/disciplinasRoutes';
import { createTarefasRoutes } from './routes/tarefasRoutes';
import { DisciplinasService } from './services/disciplinasService';
import { TarefasService } from './services/tarefasService';

export interface AppRepositories {
  disciplinasRepository: DisciplinasRepository;
  tarefasRepository: TarefasRepository;
}

export function createApp(repositories: AppRepositories): Express {
  const disciplinasService = new DisciplinasService(
    repositories.disciplinasRepository,
    repositories.tarefasRepository,
  );
  const tarefasService = new TarefasService(
    repositories.tarefasRepository,
    repositories.disciplinasRepository,
  );
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use('/api/disciplinas', createDisciplinasRoutes(new DisciplinasController(disciplinasService)));
  app.use('/api/tarefas', createTarefasRoutes(new TarefasController(tarefasService)));
  app.use((_req, res) => res.status(404).json({ erro: 'Rota não encontrada.' }));
  app.use(errorHandler);

  return app;
}
