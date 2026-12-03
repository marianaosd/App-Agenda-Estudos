import { ActivityIndicator, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ActionButton, EmptyState, ErrorBanner, SuccessBanner } from '../components/Ui';
import { colors } from '../components/theme';
import type { Disciplina, Tarefa } from '../types/entities';

export function DisciplinasScreen({
  disciplinas,
  tarefas,
  loading,
  error,
  notice,
  busyId,
  onRefresh,
  onCreate,
  onEdit,
  onDelete,
}: {
  disciplinas: Disciplina[];
  tarefas: Tarefa[];
  loading: boolean;
  error: string | null;
  notice: string | null;
  busyId: string | null;
  onRefresh: () => void;
  onCreate: () => void;
  onEdit: (disciplina: Disciplina) => void;
  onDelete: (disciplina: Disciplina) => void;
}) {
  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={onRefresh} tintColor={colors.primary} />}
    >
      <View style={styles.header}>
        <Text style={styles.eyebrow}>ORGANIZAÇÃO</Text>
        <Text style={styles.title}>Disciplinas</Text>
        <Text style={styles.subtitle}>Separe suas tarefas por matéria para estudar com mais clareza.</Text>
      </View>

      <View style={styles.summary}>
        <View style={styles.summaryIcon}><Text style={styles.summaryIconText}>▦</Text></View>
        <View style={styles.summaryCopy}>
          <Text style={styles.summaryNumber}>{disciplinas.length} {disciplinas.length === 1 ? 'disciplina' : 'disciplinas'}</Text>
          <Text style={styles.summaryText}>na sua agenda</Text>
        </View>
        <ActionButton label="+ Nova" onPress={onCreate} style={styles.newButton} />
      </View>

      {error ? <ErrorBanner message={error} onRetry={onRefresh} /> : null}
      {notice ? <SuccessBanner message={notice} /> : null}

      {loading && disciplinas.length === 0 ? (
        <ActivityIndicator size="large" color={colors.primary} style={styles.loading} />
      ) : disciplinas.length === 0 ? (
        <View style={styles.emptyWrap}>
          <EmptyState icon="📖" title="Sua primeira disciplina">
            Crie uma matéria para começar a organizar as tarefas.
          </EmptyState>
          <ActionButton label="Criar disciplina" onPress={onCreate} />
        </View>
      ) : (
        <View style={styles.cards}>
          {disciplinas.map((disciplina, index) => {
            const count = tarefas.filter((item) => item.disciplinaId === disciplina._id).length;
            return (
              <View key={disciplina._id} style={styles.card}>
                <View style={styles.cardTop}>
                  <Text style={styles.number}>{String(index + 1).padStart(2, '0')}</Text>
                  <Text style={styles.taskCount}>{count} {count === 1 ? 'tarefa' : 'tarefas'}</Text>
                </View>
                <Text style={styles.cardTitle}>{disciplina.nome}</Text>
                {disciplina.descricao ? <Text style={styles.description}>{disciplina.descricao}</Text> : null}
                <View style={styles.cardActions}>
                  <Pressable accessibilityRole="button" onPress={() => onEdit(disciplina)} disabled={busyId === disciplina._id}>
                    <Text style={styles.edit}>Editar</Text>
                  </Pressable>
                  <Pressable accessibilityRole="button" onPress={() => onDelete(disciplina)} disabled={busyId === disciplina._id}>
                    <Text style={styles.delete}>{busyId === disciplina._id ? 'Excluindo…' : 'Excluir'}</Text>
                  </Pressable>
                </View>
              </View>
            );
          })}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingTop: 28, paddingBottom: 32, gap: 22 },
  header: { gap: 8 },
  eyebrow: { color: colors.primary, fontSize: 11, fontWeight: '800', letterSpacing: 2 },
  title: { color: colors.ink, fontSize: 32, fontWeight: '800' },
  subtitle: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  summary: { backgroundColor: colors.surface, borderRadius: 20, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 },
  summaryIcon: { width: 44, height: 44, borderRadius: 13, backgroundColor: colors.accentSoft, alignItems: 'center', justifyContent: 'center' },
  summaryIconText: { color: '#9A621B', fontSize: 22, fontWeight: '800' },
  summaryCopy: { flex: 1, gap: 2 },
  summaryNumber: { color: colors.ink, fontSize: 15, fontWeight: '800' },
  summaryText: { color: colors.muted, fontSize: 12 },
  newButton: { minHeight: 42, borderRadius: 12 },
  loading: { marginTop: 40 },
  emptyWrap: { gap: 14 },
  cards: { gap: 12 },
  card: { backgroundColor: colors.surface, borderRadius: 20, padding: 18, gap: 10, borderWidth: 1, borderColor: colors.line },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  number: { color: colors.accent, fontSize: 12, fontWeight: '800', letterSpacing: 1.5 },
  taskCount: { color: colors.primary, backgroundColor: colors.primarySoft, borderRadius: 8, overflow: 'hidden', paddingHorizontal: 9, paddingVertical: 5, fontSize: 11, fontWeight: '700' },
  cardTitle: { color: colors.ink, fontSize: 19, fontWeight: '800' },
  description: { color: colors.muted, fontSize: 13, lineHeight: 19 },
  cardActions: { flexDirection: 'row', gap: 24, borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 13, marginTop: 3 },
  edit: { color: colors.primary, fontSize: 14, fontWeight: '700' },
  delete: { color: colors.danger, fontSize: 14, fontWeight: '700' },
});
