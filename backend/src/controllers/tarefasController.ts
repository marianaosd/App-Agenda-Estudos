import type { Request, Response } from 'express';
import { parseTarefaInput, toTarefaResponse } from '../dto/tarefa.dto';
import { parseId } from '../dto/validation';
import { TarefasService } from '../services/tarefasService';

export class TarefasController {
  constructor(private readonly service: TarefasService) {}

  list = async (_req: Request, res: Response) => {
    const tarefas = await this.service.list();
    res.json(tarefas.map(toTarefaResponse));
  };

  get = async (req: Request, res: Response) => {
    const tarefa = await this.service.get(parseId(req.params.id));
    res.json(toTarefaResponse(tarefa));
  };

  create = async (req: Request, res: Response) => {
    const tarefa = await this.service.create(parseTarefaInput(req.body));
    res.status(201).json(toTarefaResponse(tarefa));
  };

  update = async (req: Request, res: Response) => {
    const tarefa = await this.service.update(parseId(req.params.id), parseTarefaInput(req.body));
    res.json(toTarefaResponse(tarefa));
  };

  remove = async (req: Request, res: Response) => {
    await this.service.remove(parseId(req.params.id));
    res.status(204).send();
  };
}
