import { ActivityIndicator, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ActionButton, EmptyState, ErrorBanner, SuccessBanner } from '../components/Ui';
import { colors } from '../components/theme';
import type { Disciplina, Tarefa } from '../types/entities';

function formatPrazo(prazo: string): string {
  if (!prazo) return 'Sem prazo';
  const [ano, mes, dia] = prazo.split('-');
  return `${dia}/${mes}/${ano}`;
}

export function TarefasScreen({
  tarefas,
  disciplinas,
  loading,
  error,
  notice,
  busyId,
  onRefresh,
  onCreate,
  onCreateDisciplina,
  onEdit,
  onDelete,
}: {
  tarefas: Tarefa[];
  disciplinas: Disciplina[];
  loading: boolean;
  error: string | null;
  notice: string | null;
  busyId: string | null;
  onRefresh: () => void;
  onCreate: () => void;
  onCreateDisciplina: () => void;
  onEdit: (tarefa: Tarefa) => void;
  onDelete: (tarefa: Tarefa) => void;
}) {
  const concluidas = tarefas.filter((item) => item.concluida).length;
  const nomes = new Map(disciplinas.map((item) => [item._id, item.nome]));

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={onRefresh} tintColor={colors.primary} />}
    >
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>AGENDA DE ESTUDOS</Text>
        <Text style={styles.title}>Seu estudo, em dia.</Text>
        <Text style={styles.subtitle}>Organize o que precisa fazer e acompanhe o que já concluiu.</Text>
        <View style={styles.stats}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{tarefas.length - concluidas}</Text>
            <Text style={styles.statLabel}>em aberto</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{concluidas}</Text>
            <Text style={styles.statLabel}>concluídas</Text>
          </View>
        </View>
      </View>

      <View style={styles.headingRow}>
        <View>
          <Text style={styles.sectionEyebrow}>PLANEJAMENTO</Text>
          <Text style={styles.sectionTitle}>Tarefas</Text>
        </View>
        {disciplinas.length > 0 ? <ActionButton label="+ Nova" onPress={onCreate} style={styles.newButton} /> : null}
      </View>

      {error ? <ErrorBanner message={error} onRetry={onRefresh} /> : null}
      {notice ? <SuccessBanner message={notice} /> : null}

      {loading && tarefas.length === 0 ? (
        <ActivityIndicator size="large" color={colors.primary} style={styles.loading} />
      ) : disciplinas.length === 0 ? (
        <View style={styles.emptyWrap}>
          <EmptyState icon="📚" title="Comece por uma disciplina">
            Cadastre uma disciplina para organizar suas tarefas de estudo.
          </EmptyState>
          <ActionButton label="Criar disciplina" onPress={onCreateDisciplina} />
        </View>
      ) : tarefas.length === 0 ? (
        <View style={styles.emptyWrap}>
          <EmptyState icon="✦" title="Nenhuma tarefa ainda">
            Sua agenda está livre. Crie a primeira tarefa para começar.
          </EmptyState>
          <ActionButton label="Criar tarefa" onPress={onCreate} />
        </View>
      ) : (
        <View style={styles.cards}>
          {tarefas.map((tarefa) => (
            <View key={tarefa._id} style={styles.card}>
              <View style={styles.cardTop}>
                <Text style={[styles.status, tarefa.concluida ? styles.done : styles.pending]}>
                  {tarefa.concluida ? '✓ Concluída' : '○ Em aberto'}
                </Text>
                <Text style={styles.date}>{formatPrazo(tarefa.prazo)}</Text>
              </View>
              <Text style={styles.cardTitle}>{tarefa.titulo}</Text>
              <Text style={styles.discipline}>{nomes.get(tarefa.disciplinaId) ?? 'Disciplina removida'}</Text>
              {tarefa.descricao ? <Text style={styles.description}>{tarefa.descricao}</Text> : null}
              <View style={styles.cardActions}>
                <Pressable accessibilityRole="button" onPress={() => onEdit(tarefa)} disabled={busyId === tarefa._id}>
                  <Text style={styles.edit}>Editar</Text>
                </Pressable>
                <Pressable accessibilityRole="button" onPress={() => onDelete(tarefa)} disabled={busyId === tarefa._id}>
                  <Text style={styles.delete}>{busyId === tarefa._id ? 'Excluindo…' : 'Excluir'}</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingTop: 22, paddingBottom: 32, gap: 20 },
  hero: { backgroundColor: colors.ink, borderRadius: 24, padding: 24, gap: 10 },
  eyebrow: { color: colors.accent, fontSize: 11, fontWeight: '800', letterSpacing: 2 },
  title: { color: colors.white, fontSize: 29, fontWeight: '800', lineHeight: 36 },
  subtitle: { color: '#D6DFE6', fontSize: 14, lineHeight: 21 },
  stats: { flexDirection: 'row', gap: 12, marginTop: 10 },
  statBox: { flex: 1, backgroundColor: '#26374C', borderRadius: 16, padding: 14 },
  statNumber: { color: colors.white, fontSize: 24, fontWeight: '800' },
  statLabel: { color: '#CBD6DF', fontSize: 12 },
  headingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionEyebrow: { color: colors.primary, fontSize: 11, fontWeight: '800', letterSpacing: 1.7 },
  sectionTitle: { color: colors.ink, fontSize: 25, fontWeight: '800', marginTop: 3 },
  newButton: { minHeight: 42, borderRadius: 12 },
  loading: { marginTop: 40 },
  emptyWrap: { gap: 14 },
  cards: { gap: 12 },
  card: { backgroundColor: colors.surface, borderRadius: 20, padding: 18, gap: 10, borderWidth: 1, borderColor: colors.line },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 },
  status: { overflow: 'hidden', paddingHorizontal: 9, paddingVertical: 5, borderRadius: 8, fontSize: 11, fontWeight: '800' },
  done: { color: colors.primary, backgroundColor: colors.primarySoft },
  pending: { color: '#9A621B', backgroundColor: colors.accentSoft },
  date: { color: colors.muted, fontSize: 12 },
  cardTitle: { color: colors.ink, fontSize: 18, fontWeight: '800' },
  discipline: { color: colors.primary, fontSize: 13, fontWeight: '700' },
  description: { color: colors.muted, fontSize: 13, lineHeight: 19 },
  cardActions: { flexDirection: 'row', gap: 24, borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 13, marginTop: 3 },
  edit: { color: colors.primary, fontSize: 14, fontWeight: '700' },
  delete: { color: colors.danger, fontSize: 14, fontWeight: '700' },
});
