import { ApiError } from '../errors/ApiError';
import type { DisciplinasRepository, TarefasRepository } from '../repositories/contracts';
import type { TarefaInput } from '../types/entities';

export class TarefasService {
  constructor(
    private readonly tarefasRepository: TarefasRepository,
    private readonly disciplinasRepository: DisciplinasRepository,
  ) {}

  private async ensureDisciplinaExists(id: string) {
    if (!(await this.disciplinasRepository.findById(id))) {
      throw new ApiError(404, 'Disciplina não encontrada.');
    }
  }

  list() {
    return this.tarefasRepository.list();
  }

  async get(id: string) {
    const tarefa = await this.tarefasRepository.findById(id);
    if (!tarefa) throw new ApiError(404, 'Tarefa não encontrada.');
    return tarefa;
  }

  async create(data: TarefaInput) {
    await this.ensureDisciplinaExists(data.disciplinaId);
    return this.tarefasRepository.create(data);
  }

  async update(id: string, data: TarefaInput) {
    await this.get(id);
    await this.ensureDisciplinaExists(data.disciplinaId);
    const tarefa = await this.tarefasRepository.updateById(id, data);
    if (!tarefa) throw new ApiError(404, 'Tarefa não encontrada.');
    return tarefa;
  }

  async remove(id: string) {
    if (!(await this.tarefasRepository.deleteById(id))) {
      throw new ApiError(404, 'Tarefa não encontrada.');
    }
  }
}
