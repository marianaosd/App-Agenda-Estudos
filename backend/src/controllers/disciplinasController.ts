import type { Request, Response } from 'express';
import { parseDisciplinaInput, toDisciplinaResponse } from '../dto/disciplina.dto';
import { parseId } from '../dto/validation';
import { DisciplinasService } from '../services/disciplinasService';

export class DisciplinasController {
  constructor(private readonly service: DisciplinasService) {}

  list = async (_req: Request, res: Response) => {
    const disciplinas = await this.service.list();
    res.json(disciplinas.map(toDisciplinaResponse));
  };

  get = async (req: Request, res: Response) => {
    const disciplina = await this.service.get(parseId(req.params.id));
    res.json(toDisciplinaResponse(disciplina));
  };

  create = async (req: Request, res: Response) => {
    const disciplina = await this.service.create(parseDisciplinaInput(req.body));
    res.status(201).json(toDisciplinaResponse(disciplina));
  };

  update = async (req: Request, res: Response) => {
    const disciplina = await this.service.update(
      parseId(req.params.id),
      parseDisciplinaInput(req.body),
    );
    res.json(toDisciplinaResponse(disciplina));
  };

  remove = async (req: Request, res: Response) => {
    await this.service.remove(parseId(req.params.id));
    res.status(204).send();
  };
}
