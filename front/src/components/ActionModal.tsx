import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { ActionButton } from './Ui';
import { colors } from './theme';

export type ActionDialog =
  | { kind: 'success' | 'error'; title: string; message: string }
  | { kind: 'confirm'; title: string; message: string; onConfirm: () => void };

export function ActionModal({ dialog, busy, onClose }: {
  dialog: ActionDialog | null;
  busy: boolean;
  onClose: () => void;
}) {
  return (
    <Modal
      visible={dialog !== null}
      transparent
      animationType="fade"
      onRequestClose={() => { if (!busy) onClose(); }}
    >
      <View style={styles.overlay}>
        <Pressable
          accessibilityLabel="Fechar janela"
          style={StyleSheet.absoluteFill}
          onPress={() => { if (!busy) onClose(); }}
        />
        {dialog ? (
          <View accessibilityViewIsModal style={styles.card}>
            <View style={[styles.icon, dialog.kind === 'error' && styles.errorIcon]}>
              <Text style={[styles.iconText, dialog.kind === 'error' && styles.errorIconText]}>
                {dialog.kind === 'success' ? '✓' : dialog.kind === 'error' ? '!' : '?'}
              </Text>
            </View>
            <Text style={styles.title}>{dialog.title}</Text>
            <Text style={styles.message}>{dialog.message}</Text>
            {dialog.kind === 'confirm' ? (
              <View style={styles.actions}>
                <ActionButton label="Cancelar" variant="ghost" onPress={onClose} disabled={busy} style={styles.action} />
                <ActionButton label="Excluir" variant="danger" onPress={dialog.onConfirm} busy={busy} style={styles.action} />
              </View>
            ) : (
              <ActionButton label="Entendi" onPress={onClose} />
            )}
          </View>
        ) : null}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(59, 28, 45, 0.56)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  card: { width: '100%', maxWidth: 420, padding: 24, borderRadius: 24, backgroundColor: colors.surface, gap: 16 },
  icon: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  iconText: { color: colors.primary, fontSize: 28, fontWeight: '800' },
  errorIcon: { backgroundColor: colors.dangerSoft },
  errorIconText: { color: colors.danger },
  title: { color: colors.ink, fontSize: 23, fontWeight: '800' },
  message: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 4 },
  action: { flex: 1 },
});
