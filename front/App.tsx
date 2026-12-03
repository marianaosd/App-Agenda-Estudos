import { useCallback, useEffect, useState } from 'react';
import { Alert, BackHandler, Platform, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { colors } from './src/components/theme';
import { AppTabs } from './src/navigation/AppTabs';
import type { AppRoute } from './src/navigation/routes';
import { DisciplinasScreen } from './src/screens/DisciplinasScreen';
import { DisciplinaFormScreen } from './src/screens/DisciplinaFormScreen';
import { TarefaFormScreen } from './src/screens/TarefaFormScreen';
import { TarefasScreen } from './src/screens/TarefasScreen';
import { api, errorMessage } from './src/services/api';
import type { Disciplina, DisciplinaInput, Tarefa, TarefaInput } from './src/types/entities';

function confirmDelete(message: string, onConfirm: () => void) {
  if (Platform.OS === 'web') {
    if (window.confirm(message)) onConfirm();
    return;
  }
  Alert.alert('Confirmar exclusão', message, [
    { text: 'Cancelar', style: 'cancel' },
    { text: 'Excluir', style: 'destructive', onPress: onConfirm },
  ]);
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>({ name: 'tarefas' });
  const [disciplinas, setDisciplinas] = useState<Disciplina[]>([]);
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadData = useCallback(async (showLoading = true) => {
    if (showLoading) {
      setLoading(true);
      setNotice(null);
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
    if (await loadData(false)) setNotice(initial ? 'Disciplina atualizada.' : 'Disciplina criada.');
    setRoute({ name: 'disciplinas' });
  }

  async function saveTarefa(data: TarefaInput, initial?: Tarefa) {
    if (initial) await api.editarTarefa(initial._id, data);
    else await api.criarTarefa(data);
    if (await loadData(false)) setNotice(initial ? 'Tarefa atualizada.' : 'Tarefa criada.');
    setRoute({ name: 'tarefas' });
  }

  async function deleteDisciplina(disciplina: Disciplina) {
    setBusyId(disciplina._id);
    setError(null);
    setNotice(null);
    try {
      await api.excluirDisciplina(disciplina._id);
      if (await loadData(false)) setNotice('Disciplina excluída.');
    } catch (cause) {
      setError(errorMessage(cause));
    } finally {
      setBusyId(null);
    }
  }

  async function deleteTarefa(tarefa: Tarefa) {
    setBusyId(tarefa._id);
    setError(null);
    setNotice(null);
    try {
      await api.excluirTarefa(tarefa._id);
      if (await loadData(false)) setNotice('Tarefa excluída.');
    } catch (cause) {
      setError(errorMessage(cause));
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
        notice={notice}
        busyId={busyId}
        onRefresh={() => void loadData()}
        onCreate={() => setRoute({ name: 'disciplinaForm' })}
        onEdit={(disciplina) => setRoute({ name: 'disciplinaForm', disciplina })}
        onDelete={(disciplina) => confirmDelete(
          `Deseja excluir a disciplina ${disciplina.nome}?`,
          () => void deleteDisciplina(disciplina),
        )}
      />
    );
  } else {
    screen = (
      <TarefasScreen
        tarefas={tarefas}
        disciplinas={disciplinas}
        loading={loading}
        error={error}
        notice={notice}
        busyId={busyId}
        onRefresh={() => void loadData()}
        onCreate={() => setRoute({ name: 'tarefaForm' })}
        onCreateDisciplina={() => setRoute({ name: 'disciplinaForm' })}
        onEdit={(tarefa) => setRoute({ name: 'tarefaForm', tarefa })}
        onDelete={(tarefa) => confirmDelete(
          `Deseja excluir a tarefa ${tarefa.titulo}?`,
          () => void deleteTarefa(tarefa),
        )}
      />
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <StatusBar style="dark" />
        <View style={styles.body}>{screen}</View>
        {route.name === 'tarefas' || route.name === 'disciplinas' ? (
          <AppTabs
            active={route.name}
            onChange={(name) => {
              setNotice(null);
              setRoute(name === 'tarefas' ? { name: 'tarefas' } : { name: 'disciplinas' });
            }}
          />
        ) : null}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  body: { flex: 1 },
});
