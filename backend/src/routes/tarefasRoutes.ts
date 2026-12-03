import { Router } from 'express';
import { TarefasController } from '../controllers/tarefasController';

export function createTarefasRoutes(controller: TarefasController): Router {
  const router = Router();
  router.get('/', controller.list);
  router.get('/:id', controller.get);
  router.post('/', controller.create);
  router.put('/:id', controller.update);
  router.delete('/:id', controller.remove);
  return router;
}
