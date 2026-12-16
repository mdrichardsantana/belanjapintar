import Head from 'expo-router/head';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { EmptyState } from '@/components/ui/empty-state';
import { ScreenContainer } from '@/components/ui/screen-container';
import { Spacing } from '@/constants/theme';

export default function DaftarBelanjaScreen() {
  return (
    <ScreenContainer>
      <Head>
        <title>Daftar Belanja - BelanjaPintar</title>
      </Head>

      <View style={styles.header}>
        <AppText variant="pageTitle" color="navy" accessibilityRole="header">
          Daftar Belanja
        </AppText>
        <AppText variant="body" color="textMuted">
          Kelola daftar belanja aktif, anggaran, dan status pembelian barang.
        </AppText>
      </View>

      <EmptyState
        icon={{ ios: 'checklist', android: 'checklist', web: 'checklist' }}
        title="Belum ada daftar belanja"
        description="Daftar belanja yang Anda buat akan menampilkan progres barang terbeli, anggaran, estimasi biaya, dan total aktual dalam Rupiah (IDR). Pengelolaan data daftar akan diaktifkan pada tahap integrasi berikutnya."
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: Spacing.xs,
  },
});
