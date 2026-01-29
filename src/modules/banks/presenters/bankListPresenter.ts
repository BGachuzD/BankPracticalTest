import type { Bank } from '../entities/Bank';

export function sortBanksByName(banks: Bank[]) {
  if (!Array.isArray(banks)) return [];
  return [...banks].sort((a, b) => a.bankName.localeCompare(b.bankName));
}
