import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../components/theme';

export type MainTab = 'tarefas' | 'disciplinas';

export function AppTabs({ active, onChange }: {
  active: MainTab;
  onChange: (tab: MainTab) => void;
}) {
  return (
    <View style={styles.container}>
      <Tab label="Tarefas" symbol="✓" selected={active === 'tarefas'} onPress={() => onChange('tarefas')} />
      <Tab label="Disciplinas" symbol="▦" selected={active === 'disciplinas'} onPress={() => onChange('disciplinas')} />
    </View>
  );
}

function Tab({ label, symbol, selected, onPress }: {
  label: string;
  symbol: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.tab, selected && styles.selected]}
    >
      <Text style={[styles.symbol, selected && styles.selectedText]}>{symbol}</Text>
      <Text style={[styles.label, selected && styles.selectedText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopColor: colors.line,
    borderTopWidth: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 7,
    gap: 10,
  },
  tab: {
    flex: 1,
    minHeight: 54,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
  },
  selected: { backgroundColor: colors.primarySoft },
  symbol: { color: colors.muted, fontSize: 19, fontWeight: '700' },
  label: { color: colors.muted, fontSize: 12, fontWeight: '700' },
  selectedText: { color: colors.primary },
});
