import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { ActionButton, ErrorBanner, FormField } from '../components/Ui';
import { colors } from '../components/theme';
import { errorMessage } from '../services/api';
import type { Disciplina, Tarefa, TarefaInput } from '../types/entities';

function validPrazo(value: string): boolean {
  if (!value) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function TarefaFormScreen({ initial, disciplinas, onSave, onBack, onCreateDisciplina }: {
  initial?: Tarefa;
  disciplinas: Disciplina[];
  onSave: (data: TarefaInput) => Promise<void>;
  onBack: () => void;
  onCreateDisciplina: () => void;
}) {
  const [titulo, setTitulo] = useState(initial?.titulo ?? '');
  const [descricao, setDescricao] = useState(initial?.descricao ?? '');
  const [prazo, setPrazo] = useState(initial?.prazo ?? '');
  const [concluida, setConcluida] = useState(initial?.concluida ?? false);
  const [disciplinaId, setDisciplinaId] = useState(initial?.disciplinaId ?? disciplinas[0]?._id ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSave() {
    if (!titulo.trim()) {
      setError('Informe o título da tarefa.');
      return;
    }
    if (!disciplinaId) {
      setError('Selecione uma disciplina.');
      return;
    }
    if (!validPrazo(prazo.trim())) {
      setError('Use um prazo válido no formato AAAA-MM-DD.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await onSave({
        titulo: titulo.trim(),
        disciplinaId,
        descricao: descricao.trim(),
        prazo: prazo.trim(),
        concluida,
      });
    } catch (cause) {
      setError(errorMessage(cause));
    } finally {
      setSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView style={styles.page} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Pressable accessibilityRole="button" onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>← Voltar</Text>
        </Pressable>
        <Text style={styles.eyebrow}>PLANEJAMENTO</Text>
        <Text style={styles.title}>{initial ? 'Editar tarefa' : 'Nova tarefa'}</Text>
        <Text style={styles.subtitle}>Registre o próximo passo e mantenha seu estudo organizado.</Text>

        <View style={styles.form}>
          <FormField label="Título *" value={titulo} onChangeText={setTitulo} placeholder="Ex.: Revisar funções" maxLength={120} />

          <View style={styles.group}>
            <Text style={styles.label}>Disciplina *</Text>
            {disciplinas.length === 0 ? (
              <View style={styles.noDisciplina}>
                <Text style={styles.noDisciplinaText}>Cadastre uma disciplina antes de criar tarefas.</Text>
                <ActionButton label="Criar disciplina" variant="secondary" onPress={onCreateDisciplina} />
              </View>
            ) : (
              <View style={styles.chips}>
                {disciplinas.map((disciplina) => (
                  <Pressable
                    key={disciplina._id}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: disciplinaId === disciplina._id }}
                    onPress={() => setDisciplinaId(disciplina._id)}
                    style={[styles.chip, disciplinaId === disciplina._id && styles.chipSelected]}
                  >
                    <Text style={[styles.chipText, disciplinaId === disciplina._id && styles.chipTextSelected]}>
                      {disciplina.nome}
                    </Text>
                  </Pressable>
                ))}
              </View>
            )}
          </View>

          <FormField label="Descrição" value={descricao} onChangeText={setDescricao} placeholder="Detalhes da atividade" maxLength={500} multiline />
          <FormField label="Prazo" value={prazo} onChangeText={setPrazo} placeholder="AAAA-MM-DD" maxLength={10} keyboardType="numbers-and-punctuation" autoCapitalize="none" />

          <View style={styles.switchRow}>
            <View style={styles.switchCopy}>
              <Text style={styles.label}>Concluída</Text>
              <Text style={styles.helper}>Marque quando terminar a atividade.</Text>
            </View>
            <Switch value={concluida} onValueChange={setConcluida} trackColor={{ true: colors.primarySoft }} thumbColor={concluida ? colors.primary : '#B8C1C8'} />
          </View>

          {error ? <ErrorBanner message={error} /> : null}
          <ActionButton label={initial ? 'Salvar alterações' : 'Criar tarefa'} onPress={() => void handleSave()} busy={saving} disabled={disciplinas.length === 0} />
          <ActionButton label="Cancelar" onPress={onBack} variant="ghost" disabled={saving} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  content: { padding: 22, paddingBottom: 42 },
  backButton: { alignSelf: 'flex-start', paddingVertical: 8, marginBottom: 24 },
  backText: { color: colors.primary, fontSize: 15, fontWeight: '700' },
  eyebrow: { color: colors.primary, fontSize: 11, letterSpacing: 2, fontWeight: '800' },
  title: { color: colors.ink, fontSize: 31, fontWeight: '800', marginTop: 8 },
  subtitle: { color: colors.muted, fontSize: 15, lineHeight: 22, marginTop: 9 },
  form: { backgroundColor: colors.surface, borderRadius: 22, padding: 18, gap: 19, marginTop: 26 },
  group: { gap: 10 },
  label: { color: colors.ink, fontSize: 14, fontWeight: '700' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderWidth: 1, borderColor: colors.line, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 9 },
  chipSelected: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  chipText: { color: colors.muted, fontSize: 13, fontWeight: '700' },
  chipTextSelected: { color: colors.primary },
  noDisciplina: { gap: 10, padding: 14, backgroundColor: colors.accentSoft, borderRadius: 14 },
  noDisciplinaText: { color: colors.ink, fontSize: 13, lineHeight: 19 },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 16 },
  switchCopy: { flex: 1, gap: 3 },
  helper: { color: colors.muted, fontSize: 12 },
});
