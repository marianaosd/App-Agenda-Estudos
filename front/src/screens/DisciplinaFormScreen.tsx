import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ActionButton, ErrorBanner, FormField } from '../components/Ui';
import { colors } from '../components/theme';
import { errorMessage } from '../services/api';
import type { Disciplina, DisciplinaInput } from '../types/entities';

export function DisciplinaFormScreen({ initial, onSave, onBack }: {
  initial?: Disciplina;
  onSave: (data: DisciplinaInput) => Promise<void>;
  onBack: () => void;
}) {
  const [nome, setNome] = useState(initial?.nome ?? '');
  const [descricao, setDescricao] = useState(initial?.descricao ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSave() {
    if (!nome.trim()) {
      setError('Informe o nome da disciplina.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await onSave({ nome: nome.trim(), descricao: descricao.trim() });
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
        <Text style={styles.eyebrow}>SUAS MATÉRIAS</Text>
        <Text style={styles.title}>{initial ? 'Editar disciplina' : 'Nova disciplina'}</Text>
        <Text style={styles.subtitle}>Dê um nome claro à matéria para encontrar suas tarefas com facilidade.</Text>

        <View style={styles.form}>
          <FormField label="Nome *" value={nome} onChangeText={setNome} placeholder="Ex.: Matemática" maxLength={80} />
          <FormField label="Descrição" value={descricao} onChangeText={setDescricao} placeholder="Ex.: Álgebra e geometria" maxLength={500} multiline />
          {error ? <ErrorBanner message={error} /> : null}
          <ActionButton label={initial ? 'Salvar alterações' : 'Criar disciplina'} onPress={() => void handleSave()} busy={saving} />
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
});
