import React from 'react';
import { View, Text, Linking, ScrollView, StyleSheet } from 'react-native';
import type { Bank } from '../entities/Bank';
import { Card, Button, Avatar, Divider } from '../../../shared/components';
import {
  colors,
  spacing,
  typography,
  radius,
  shadows,
} from '../../../shared/theme';

type Props = {
  route: { params: { bank: Bank } };
  navigation: any;
};

export function BankDetailsScreen({ route }: Props) {
  const { bank } = route.params;

  const handleVisitWebsite = () => {
    Linking.openURL(bank.url);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Avatar text={bank.bankName} size="xlarge" />
        <Text style={styles.bankName}>{bank.bankName}</Text>
      </View>
      <Card style={styles.infoCard}>
        <View style={styles.infoSection}>
          <Text style={styles.label}>Sobre el banco</Text>
          <Text style={styles.value}>{bank.description}</Text>
        </View>

        <Divider spacing="lg" />

        <View style={styles.infoSection}>
          <Text style={styles.label}>Tiempo en el mercado</Text>
          <View style={styles.ageContainer}>
            <Text style={styles.ageNumber}>{bank.age}</Text>
            <Text style={styles.ageLabel}>años de trayectoria</Text>
          </View>
        </View>
      </Card>
      <View style={styles.actionButtons}>
        <Button
          title="Visitar sitio oficial"
          onPress={handleVisitWebsite}
          variant="primary"
          size="large"
          fullWidth
        />
      </View>
      <Card style={styles.additionalInfo}>
        <Text style={styles.additionalInfoTitle}>Información adicional</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoRowIcon}>🌐</Text>
          <View style={styles.infoRowContent}>
            <Text style={styles.infoRowLabel}>Sitio web</Text>
            <Text style={styles.infoRowValue} numberOfLines={1}>
              {bank.url}
            </Text>
          </View>
        </View>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    padding: spacing.lg,
    paddingBottom: spacing['4xl'],
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
    paddingTop: spacing.base,
  },
  bankName: {
    ...typography.h1,
    color: colors.text.primary,
    textAlign: 'center',
    marginTop: spacing.base,
  },
  infoCard: {
    marginBottom: spacing.lg,
  },
  infoSection: {
    gap: spacing.sm,
  },
  label: {
    ...typography.label,
    color: colors.text.secondary,
  },
  value: {
    ...typography.body,
    color: colors.text.primary,
    lineHeight: 24,
  },
  ageContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
  },
  ageNumber: {
    ...typography.display,
    color: colors.primary,
    fontWeight: '800',
  },
  ageLabel: {
    ...typography.body,
    color: colors.text.secondary,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: spacing.lg,
  },
  statIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  statLabel: {
    ...typography.caption,
    color: colors.text.secondary,
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  statValue: {
    ...typography.h3,
    color: colors.text.primary,
  },
  actionButtons: {
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  additionalInfo: {
    marginBottom: spacing.base,
  },
  additionalInfoTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.base,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  infoRowIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  infoRowContent: {
    flex: 1,
  },
  infoRowLabel: {
    ...typography.caption,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  infoRowValue: {
    ...typography.bodySmall,
    color: colors.primary,
  },
});
