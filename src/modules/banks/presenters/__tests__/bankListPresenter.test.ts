import { sortBanksByName } from '../bankListPresenter';

// Ordena los bancos por nombre
it('sorts banks by name', () => {
  const input = [
    { bankName: 'Zeta', description: '', age: 1, url: 'x' },
    { bankName: 'Alpha', description: '', age: 1, url: 'x' },
  ];
  const out = sortBanksByName(input);
  expect(out.map(b => b.bankName)).toEqual(['Alpha', 'Zeta']);
});
