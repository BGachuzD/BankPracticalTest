import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Bank } from '../entities/Bank';

const KEY = 'banks.cache';
const TS_KEY = 'banks.cache.ts';

export async function writeBanks(banks: Bank[]): Promise<void> {
  await AsyncStorage.multiSet([
    [KEY, JSON.stringify(banks)],
    [TS_KEY, String(Date.now())],
  ]);
}

export async function readBanks(): Promise<{
  banks: Bank[] | null;
  ts: number | null;
}> {
  const objetsArrays = await AsyncStorage.multiGet([KEY, TS_KEY]);
  const map = new Map(objetsArrays);

  const raw = map.get(KEY) ?? null;
  const tsRaw = map.get(TS_KEY) ?? null;

  if (!raw) return { banks: null, ts: null };

  try {
    return {
      banks: JSON.parse(raw) as Bank[],
      ts: tsRaw ? Number(tsRaw) : null,
    };
  } catch {
    return { banks: null, ts: null };
  }
}

export async function clearBanks(): Promise<void> {
  await AsyncStorage.multiRemove([KEY, TS_KEY]);
}
