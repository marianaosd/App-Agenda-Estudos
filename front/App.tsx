import { useCallback, useEffect, useState } from 'react';
import { BackHandler, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ActionModal, type ActionDialog } from './src/components/ActionModal';
import { colors } from './src/components/theme';
import { AppTabs } from './src/navigation/AppTabs';
import type { AppRoute } from './src/navigation/routes';
import { DisciplinasScreen } from './src/screens/DisciplinasScreen';
import { DisciplinaFormScreen } from './src/screens/DisciplinaFormScreen';
import { TarefaFormScreen } from './src/screens/TarefaFormScreen';
import { TarefasScreen } from './src/screens/TarefasScreen';
import { api, errorMessage } from './src/services/api';
import type { Disciplina, DisciplinaInput, Tarefa, TarefaInput } from './src/types/entities';

export default function App() {
  const [route, setRoute] = useState<AppRoute>({ name: 'tarefas' });
  const [disciplinas, setDisciplinas] = useState<Disciplina[]>([]);
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dialog, setDialog] = useState<ActionDialog | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadData = useCallback(async (showLoading = true) => {
    if (showLoading) {
      setLoading(true);
    }
    setError(null);
    try {
      const [nextDisciplinas, nextTarefas] = await Promise.all([
        api.listarDisciplinas(),
        api.listarTarefas(),
      ]);
      setDisciplinas(nextDisciplinas);
      setTarefas(nextTarefas);
      return true;
    } catch (cause) {
      setError(errorMessage(cause));
      return false;
    } finally {
      if (showLoading) setLoading(false);
    }
  }, []);

  useEffect(() => { void loadData(); }, [loadData]);

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (route.name === 'tarefaForm') {
        setRoute({ name: 'tarefas' });
        return true;
      }
      if (route.name === 'disciplinaForm') {
        setRoute({ name: 'disciplinas' });
        return true;
      }
      return false;
    });
    return () => subscription.remove();
  }, [route.name]);

  async function saveDisciplina(data: DisciplinaInput, initial?: Disciplina) {
    if (initial) await api.editarDisciplina(initial._id, data);
    else await api.criarDisciplina(data);
    await loadData(false);
    setRoute({ name: 'disciplinas' });
    setDialog({
      kind: 'success',
      title: initial ? 'Disciplina atualizada' : 'Disciplina criada',
      message: initial ? 'As alterações foram salvas com sucesso.' : 'A disciplina foi adicionada à sua agenda.',
    });
  }

  async function saveTarefa(data: TarefaInput, initial?: Tarefa) {
    if (initial) await api.editarTarefa(initial._id, data);
    else await api.criarTarefa(data);
    await loadData(false);
    setRoute({ name: 'tarefas' });
    setDialog({
      kind: 'success',
      title: initial ? 'Tarefa atualizada' : 'Tarefa criada',
      message: initial ? 'As alterações foram salvas com sucesso.' : 'A tarefa foi adicionada à sua agenda.',
    });
  }

  async function deleteDisciplina(disciplina: Disciplina) {
    setBusyId(disciplina._id);
    setError(null);
    try {
      await api.excluirDisciplina(disciplina._id);
      await loadData(false);
      setDialog({ kind: 'success', title: 'Disciplina excluída', message: 'A disciplina foi removida da sua agenda.' });
    } catch (cause) {
      setDialog({ kind: 'error', title: 'Não foi possível excluir', message: errorMessage(cause) });
    } finally {
      setBusyId(null);
    }
  }

  async function deleteTarefa(tarefa: Tarefa) {
    setBusyId(tarefa._id);
    setError(null);
    try {
      await api.excluirTarefa(tarefa._id);
      await loadData(false);
      setDialog({ kind: 'success', title: 'Tarefa excluída', message: 'A tarefa foi removida da sua agenda.' });
    } catch (cause) {
      setDialog({ kind: 'error', title: 'Não foi possível excluir', message: errorMessage(cause) });
    } finally {
      setBusyId(null);
    }
  }

  let screen;
  if (route.name === 'tarefaForm') {
    screen = (
      <TarefaFormScreen
        initial={route.tarefa}
        disciplinas={disciplinas}
        onSave={(data) => saveTarefa(data, route.tarefa)}
        onBack={() => setRoute({ name: 'tarefas' })}
        onCreateDisciplina={() => setRoute({ name: 'disciplinaForm' })}
      />
    );
  } else if (route.name === 'disciplinaForm') {
    screen = (
      <DisciplinaFormScreen
        initial={route.disciplina}
        onSave={(data) => saveDisciplina(data, route.disciplina)}
        onBack={() => setRoute({ name: 'disciplinas' })}
      />
    );
  } else if (route.name === 'disciplinas') {
    screen = (
      <DisciplinasScreen
        disciplinas={disciplinas}
        tarefas={tarefas}
        loading={loading}
        error={error}
        busyId={busyId}
        onRefresh={() => void loadData()}
        onCreate={() => setRoute({ name: 'disciplinaForm' })}
        onEdit={(disciplina) => setRoute({ name: 'disciplinaForm', disciplina })}
        onDelete={(disciplina) => setDialog({
          kind: 'confirm',
          title: 'Excluir disciplina?',
          message: `Deseja excluir a disciplina ${disciplina.nome}?`,
          onConfirm: () => void deleteDisciplina(disciplina),
        })}
      />
    );
  } else {
    screen = (
      <TarefasScreen
        tarefas={tarefas}
        disciplinas={disciplinas}
        loading={loading}
        error={error}
        busyId={busyId}
        onRefresh={() => void loadData()}
        onCreate={() => setRoute({ name: 'tarefaForm' })}
        onCreateDisciplina={() => setRoute({ name: 'disciplinaForm' })}
        onEdit={(tarefa) => setRoute({ name: 'tarefaForm', tarefa })}
        onDelete={(tarefa) => setDialog({
          kind: 'confirm',
          title: 'Excluir tarefa?',
          message: `Deseja excluir a tarefa ${tarefa.titulo}?`,
          onConfirm: () => void deleteTarefa(tarefa),
        })}
      />
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <StatusBar style="dark" />
        <View style={styles.navbar}>
          <Text style={styles.navbarTitle}>Agenda de estudos</Text>
        </View>
        <View style={styles.body}>{screen}</View>
        {route.name === 'tarefas' || route.name === 'disciplinas' ? (
          <AppTabs
            active={route.name}
            onChange={(name) => {
              setRoute(name === 'tarefas' ? { name: 'tarefas' } : { name: 'disciplinas' });
            }}
          />
        ) : null}
        <ActionModal dialog={dialog} busy={busyId !== null} onClose={() => setDialog(null)} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  navbar: { backgroundColor: colors.surface, paddingHorizontal: 22, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: colors.line },
  navbarTitle: { color: colors.primary, fontSize: 20, fontWeight: '800' },
  body: { flex: 1 },
});
