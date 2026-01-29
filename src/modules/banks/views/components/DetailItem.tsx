import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../../../shared/theme';

export interface DetailItemProps {
  label: string;
  value: string;
  icon?: string;
}

export const DetailItem: React.FC<DetailItemProps> = ({
  label,
  value,
  icon,
}) => (
  <View style={styles.container}>
    {icon && <Text style={styles.icon}>{icon}</Text>}
    <View style={styles.textContainer}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  icon: {
    fontSize: 20,
    marginRight: spacing.md,
    marginTop: spacing.xs,
  },
  textContainer: {
    flex: 1,
  },
  label: {
    ...typography.label,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  value: {
    ...typography.body,
    color: colors.text.primary,
    lineHeight: 22,
  },
});
