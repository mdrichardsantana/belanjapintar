import Head from 'expo-router/head';
import { StyleSheet, View } from 'react-native';

import { AppCard } from '@/components/ui/app-card';
import { AppText } from '@/components/ui/app-text';
import { ScreenContainer } from '@/components/ui/screen-container';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type PreferenceRowProps = {
  label: string;
  value: string;
  isLast?: boolean;
};

function PreferenceRow({ label, value, isLast = false }: PreferenceRowProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.row,
        !isLast && { borderBottomWidth: 1, borderBottomColor: theme.border },
      ]}>
      <AppText variant="body" color="textMuted">
        {label}
      </AppText>
      <AppText variant="label" color="navy">
        {value}
      </AppText>
    </View>
  );
}

export default function PengaturanScreen() {
  return (
    <ScreenContainer>
      <Head>
        <title>Pengaturan - BelanjaPintar</title>
      </Head>

      <View style={styles.header}>
        <AppText variant="pageTitle" color="navy" accessibilityRole="header">
          Pengaturan
        </AppText>
        <AppText variant="body" color="textMuted">
          Preferensi tampilan dan informasi fondasi akun BelanjaPintar.
        </AppText>
      </View>

      <View style={styles.section}>
        <AppText variant="sectionTitle" color="navy">
          Preferensi bawaan
        </AppText>
        <AppCard padding="base">
          <PreferenceRow label="Mata uang utama" value="Rupiah (IDR)" />
          <PreferenceRow label="Bahasa antarmuka" value="Bahasa Indonesia" />
          <PreferenceRow label="Tema tampilan" value="Terang" isLast />
        </AppCard>
      </View>

      <View style={styles.section}>
        <AppText variant="sectionTitle" color="navy">
          Akun dan sinkronisasi
        </AppText>
        <AppCard>
          <AppText variant="body" color="textMuted">
            Autentikasi pengguna dan pengelolaan akun akan disiapkan pada tahap integrasi Supabase
            berikutnya agar data belanja setiap pengguna terisolasi dengan aman.
          </AppText>
        </AppCard>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: Spacing.xs,
  },
  section: {
    gap: Spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.base,
    paddingVertical: Spacing.md,
  },
});
