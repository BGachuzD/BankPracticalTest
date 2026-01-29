import { writeBanks, readBanks, clearBanks } from '../banksStorage';

// Guardar y cargar bancos del AsyncStorage
it('saves and loads banks', async () => {
  await clearBanks();
  await writeBanks([{ bankName: 'A', description: 'd', age: 1, url: 'u' }]);

  const out = await readBanks();
  expect(out.banks?.[0].bankName).toBe('A');
  expect(typeof out.ts).toBe('number');
});
