import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { BankListScreen } from '../BankListScreen';
import { useBankListStore } from '../../presenters/bankListStore';

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: jest.fn(),
    goBack: jest.fn(),
  }),
}));

// Prueba de integración en BankListScreen
describe('BankListScreen (integration)', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();

    useBankListStore.setState({
      items: [],
      loading: false,
      refreshing: false,
      error: null,
    });

    globalThis.fetch = jest.fn(async () => ({
      ok: true,
      json: async () => ({
        record: [
          {
            bankName: 'BBVA',
            description: 'Desc',
            age: 10,
            url: 'http://google.com',
          },
        ],
      }),
    })) as any;
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  it('loads and displays banks', async () => {
    const { findByText } = render(<BankListScreen />);

    await waitFor(() => expect(globalThis.fetch).toHaveBeenCalled());
    expect(await findByText('BBVA')).toBeTruthy();
  });
});
