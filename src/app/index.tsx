import { router } from 'expo-router';
import Head from 'expo-router/head';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { AppButton } from '@/components/ui/app-button';
import { AppCard } from '@/components/ui/app-card';
import { AppText } from '@/components/ui/app-text';
import { ScreenContainer } from '@/components/ui/screen-container';
import { Layout, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function BerandaScreen() {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const isWide = width >= Layout.tabletBreakpoint;

  return (
    <ScreenContainer>
      <Head>
        <title>Beranda - BelanjaPintar</title>
      </Head>

      <View style={styles.header}>
        <AppText variant="pageTitle" color="navy" accessibilityRole="header">
          Beranda
        </AppText>
        <AppText variant="body" color="textMuted">
          Belanja lebih cerdas. Pengeluaran lebih terkendali.
        </AppText>
      </View>

      <AppCard variant="featured" style={styles.heroCard}>
        <View style={styles.heroTextGroup}>
          <AppText variant="sectionTitle" color="navy">
            Belum ada daftar belanja aktif
          </AppText>
          <AppText variant="body" color="textMuted" style={styles.heroBody}>
            Ringkasan anggaran, estimasi belanja, dan sisa anggaran akan muncul di sini setelah
            Anda memiliki daftar belanja aktif.
          </AppText>
        </View>

        <AppButton
          label="Buka Daftar Belanja"
          onPress={() => router.push('/daftar-belanja')}
          style={styles.heroCta}
        />
      </AppCard>

      <View style={[styles.guideRow, isWide && styles.guideRowWide]}>
        <View style={[styles.guideColumn, { borderColor: theme.border }]}>
          <AppText variant="cardTitle" color="navy">
            Estimasi belanja
          </AppText>
          <AppText variant="body" color="textMuted">
            Hitung perkiraan pengeluaran dari jumlah dan perkiraan harga satuan sebelum berangkat
            belanja.
          </AppText>
        </View>

        <View style={[styles.guideColumn, { borderColor: theme.border }]}>
          <AppText variant="cardTitle" color="navy">
            Catatan aktual
          </AppText>
          <AppText variant="body" color="textMuted">
            Catat harga beli sebenarnya untuk barang yang sudah dibeli agar sisa anggaran tetap
            terpantau.
          </AppText>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: Spacing.xs,
  },
  heroCard: {
    gap: Spacing.base,
  },
  heroTextGroup: {
    gap: Spacing.sm,
  },
  heroBody: {
    maxWidth: 560,
  },
  heroCta: {
    alignSelf: 'flex-start',
  },
  guideRow: {
    gap: Spacing.base,
  },
  guideRowWide: {
    flexDirection: 'row',
  },
  guideColumn: {
    flex: 1,
    paddingTop: Spacing.base,
    borderTopWidth: 1,
    gap: Spacing.xs,
  },
});
