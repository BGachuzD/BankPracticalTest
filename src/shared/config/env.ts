import { CACHE_MINUTES } from '@env';

export const env = {
  cacheMs: Number(CACHE_MINUTES || '60') * 60 * 1000,
};
