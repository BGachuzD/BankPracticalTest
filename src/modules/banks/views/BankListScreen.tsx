import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, Text, View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useBankListStore } from '../presenters/bankListStore';
import {
  SearchBar,
  EmptyState,
  BankListSkeleton,
  ErrorState,
  Avatar,
  Button,
} from '../../../shared/components';
import {
  colors,
  spacing,
  typography,
  radius,
  shadows,
} from '../../../shared/theme';

export function BankListScreen() {
  const navigation = useNavigation<any>();
  const { items, loading, refreshing, error, load, refresh, clearCache } =
    useBankListStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!loading && items.length > 0) {
      setLastUpdate(new Date());
    }
  }, [loading, items.length]);

  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return items;

    const query = searchQuery.toLowerCase();
    return items.filter(
      bank =>
        bank.bankName.toLowerCase().includes(query) ||
        bank.description.toLowerCase().includes(query),
    );
  }, [items, searchQuery]);

  const formatLastUpdate = () => {
    if (!lastUpdate) return '';

    const now = new Date();
    const diffInSeconds = Math.floor(
      (now.getTime() - lastUpdate.getTime()) / 1000,
    );

    if (diffInSeconds < 60) {
      return 'Hace un momento';
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `Hace ${minutes} ${minutes === 1 ? 'minuto' : 'minutos'}`;
    } else if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `Hace ${hours} ${hours === 1 ? 'hora' : 'horas'}`;
    } else {
      return lastUpdate.toLocaleDateString('es-MX', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      });
    }
  };

  const handleRefresh = async () => {
    await refresh();
    setLastUpdate(new Date());
  };

  if (loading && !refreshing) {
    return (
      <View style={styles.container}>
        <View style={styles.searchContainer}>
          <SearchBar
            value=""
            onChangeText={() => {}}
            placeholder="Buscar bancos..."
          />
        </View>
        <BankListSkeleton count={6} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {error && (
        <ErrorState
          message={error}
          onRetry={handleRefresh}
          retryLabel="Reintentar"
        />
      )}

      <FlatList
        testID="bank-list"
        data={filteredData}
        contentContainerStyle={styles.listContent}
        keyExtractor={item => item.bankName}
        onRefresh={handleRefresh}
        refreshing={refreshing}
        ListHeaderComponent={
          <View style={styles.searchContainer}>
            <SearchBar
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Buscar bancos..."
              onClear={() => setSearchQuery('')}
            />
          </View>
        }
        ListEmptyComponent={
          searchQuery.trim() ? (
            <EmptyState
              icon="🔍"
              title="Sin resultados"
              description={`No encontramos bancos que coincidan con "${searchQuery}"`}
              actionLabel="Limpiar búsqueda"
              onAction={() => setSearchQuery('')}
            />
          ) : (
            <EmptyState
              icon="🏦"
              title="No hay bancos disponibles"
              description="No se encontraron bancos en este momento. Intenta actualizar la lista."
              actionLabel="Actualizar"
              onAction={handleRefresh}
            />
          )
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() => navigation.navigate('BankDetails', { bank: item })}
            style={({ pressed }) => [
              styles.bankCard,
              pressed && styles.bankCardPressed,
            ]}
          >
            <Avatar text={item.bankName} size="medium" />

            <View style={styles.bankInfo}>
              <Text style={styles.bankName} numberOfLines={1}>
                {item.bankName}
              </Text>
              <Text style={styles.bankDescription} numberOfLines={2}>
                {item.description}
              </Text>
            </View>

            <Text style={styles.chevron}>›</Text>
          </Pressable>
        )}
      />

      <View style={styles.actionButtonsContainer}>
        <View style={styles.leftSection}>
          {lastUpdate && (
            <Text style={styles.lastUpdateText}>{formatLastUpdate()}</Text>
          )}
        </View>

        <View style={styles.buttonsRow}>
          <Button
            title="Limpiar Cache"
            onPress={clearCache}
            variant="secondary"
            size="small"
          />

          <Button
            title="Actualizar"
            onPress={handleRefresh}
            variant="primary"
            size="small"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundSecondary,
    paddingBottom: spacing.lg,
  },
  listContent: {
    paddingBottom: spacing['3xl'],
  },
  searchContainer: {
    paddingHorizontal: spacing.base,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    backgroundColor: colors.backgroundSecondary,
  },
  bankCard: {
    backgroundColor: colors.surface,
    marginHorizontal: spacing.base,
    marginBottom: spacing.md,
    padding: spacing.base,
    borderRadius: radius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    ...shadows.md,
  },
  bankCardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  bankInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  bankName: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  bankDescription: {
    ...typography.bodySmall,
    color: colors.text.secondary,
  },
  chevron: {
    ...typography.h2,
    color: colors.text.tertiary,
    marginLeft: spacing.sm,
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    backgroundColor: colors.backgroundSecondary,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  leftSection: {
    flex: 1,
  },
  lastUpdateText: {
    ...typography.captionSmall,
    color: colors.text.secondary,
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
});
