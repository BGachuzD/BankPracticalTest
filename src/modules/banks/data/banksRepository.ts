import type { Bank } from '../entities/Bank';
import { env } from '../../../shared/config/env';
import { fetchBanks } from './banksApi';
import { readBanks, writeBanks, clearBanks } from './banksStorage';

export type BanksRepository = {
  getBanks: (opts?: {
    forceRefresh?: boolean;
    signal?: AbortSignal;
  }) => Promise<Bank[]>;
  clearCache: () => Promise<void>;
};

export function createBanksRepository(): BanksRepository {
  return {
    async getBanks(opts) {
      if (!opts?.forceRefresh) {
        const cached = await readBanks();

        const isFresh =
          cached.banks && cached.ts && Date.now() - cached.ts < env.cacheMs;

        if (isFresh) return cached.banks || [];
      }
      const banks = await fetchBanks(opts?.signal);
      await writeBanks(banks);
      return banks;
    },

    async clearCache() {
      await clearBanks();
    },
  };
}
