import { Router } from 'express';
import { DisciplinasController } from '../controllers/disciplinasController';

export function createDisciplinasRoutes(controller: DisciplinasController): Router {
  const router = Router();
  router.get('/', controller.list);
  router.get('/:id', controller.get);
  router.post('/', controller.create);
  router.put('/:id', controller.update);
  router.delete('/:id', controller.remove);
  return router;
}
