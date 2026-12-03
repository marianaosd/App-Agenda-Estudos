CREATE TABLE IF NOT EXISTS disciplinas (
  id UUID PRIMARY KEY,
  nome VARCHAR(80) NOT NULL CHECK (length(trim(nome)) > 0),
  descricao VARCHAR(500) NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS tarefas (
  id UUID PRIMARY KEY,
  titulo VARCHAR(120) NOT NULL CHECK (length(trim(titulo)) > 0),
  disciplina_id UUID NOT NULL REFERENCES disciplinas(id) ON DELETE RESTRICT,
  descricao VARCHAR(500) NOT NULL DEFAULT '',
  prazo DATE,
  concluida BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tarefas_disciplina_id ON tarefas(disciplina_id);
