import { ApiError } from '../errors/ApiError';
import type { DisciplinasRepository, TarefasRepository } from '../repositories/contracts';
import type { DisciplinaInput } from '../types/entities';

export class DisciplinasService {
  constructor(
    private readonly disciplinasRepository: DisciplinasRepository,
    private readonly tarefasRepository: TarefasRepository,
  ) {}

  list() {
    return this.disciplinasRepository.list();
  }

  async get(id: string) {
    const disciplina = await this.disciplinasRepository.findById(id);
    if (!disciplina) throw new ApiError(404, 'Disciplina não encontrada.');
    return disciplina;
  }

  create(data: DisciplinaInput) {
    return this.disciplinasRepository.create(data);
  }

  async update(id: string, data: DisciplinaInput) {
    const disciplina = await this.disciplinasRepository.updateById(id, data);
    if (!disciplina) throw new ApiError(404, 'Disciplina não encontrada.');
    return disciplina;
  }

  async remove(id: string) {
    await this.get(id);
    if (await this.tarefasRepository.existsByDisciplinaId(id)) {
      throw new ApiError(409, 'Exclua ou mova as tarefas desta disciplina antes de excluí-la.');
    }
    if (!(await this.disciplinasRepository.deleteById(id))) {
      throw new ApiError(404, 'Disciplina não encontrada.');
    }
  }
}
