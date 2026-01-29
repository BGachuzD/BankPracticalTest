import { create } from 'zustand';
import type { Bank } from '../entities/Bank';
import { createBanksRepository } from '../data/banksRepository';
import { sortBanksByName } from './bankListPresenter';

const repo = createBanksRepository();

type State = {
  items: Bank[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;

  load: () => Promise<void>;
  refresh: () => Promise<void>;
  clearCache: () => Promise<void>;
};

export const useBankListStore = create<State>(set => ({
  items: [],
  loading: false,
  refreshing: false,
  error: null,

  async load() {
    set({ loading: true, error: null });
    try {
      const banks = await repo.getBanks();
      set({ items: sortBanksByName(banks), loading: false });
    } catch (e: any) {
      set({ error: e?.message ?? 'Error', loading: false });
    }
  },

  async refresh() {
    set({ refreshing: true, error: null });
    try {
      const banks = await repo.getBanks({ forceRefresh: true });
      set({ items: sortBanksByName(banks), refreshing: false });
    } catch (e: any) {
      set({ error: e?.message ?? 'Error', refreshing: false });
    }
  },

  async clearCache() {
    await repo.clearCache();
    set({ items: [] });
  },
}));
