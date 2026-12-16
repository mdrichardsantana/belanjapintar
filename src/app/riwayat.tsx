import Head from 'expo-router/head';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { EmptyState } from '@/components/ui/empty-state';
import { ScreenContainer } from '@/components/ui/screen-container';
import { Spacing } from '@/constants/theme';

export default function RiwayatScreen() {
  return (
    <ScreenContainer>
      <Head>
        <title>Riwayat Belanja - BelanjaPintar</title>
      </Head>

      <View style={styles.header}>
        <AppText variant="pageTitle" color="navy" accessibilityRole="header">
          Riwayat Belanja
        </AppText>
        <AppText variant="body" color="textMuted">
          Tinjau sesi belanja yang sudah selesai beserta total pengeluaran aktualnya.
        </AppText>
      </View>

      <EmptyState
        icon={{ ios: 'clock.arrow.circlepath', android: 'history', web: 'history' }}
        title="Belum ada riwayat belanja"
        description="Daftar belanja yang telah Anda tandai selesai akan tersimpan di sini beserta tanggal sesi dan rincian harga aktual."
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: Spacing.xs,
  },
});
