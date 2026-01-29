import { BANKS_URL } from '../../../shared/config/api';
import type { Bank } from '../entities/Bank';

export async function fetchBanks(signal?: AbortSignal): Promise<Bank[]> {
  const res = await fetch(BANKS_URL, { method: 'GET', signal });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  const data = await res.json();
  const banksData = data?.record;

  if (!Array.isArray(banksData)) {
    throw new Error('La respuesta no contiene una lista válida de bancos');
  }

  return banksData as Bank[];
}
