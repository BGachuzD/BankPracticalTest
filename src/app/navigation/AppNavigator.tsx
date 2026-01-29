import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { BankListScreen } from '../../modules/banks/views/BankListScreen';
import { BankDetailsScreen } from '../../modules/banks/views/BankDetailsScreen';
import type { Bank } from '../../modules/banks/entities/Bank';

export type RootStackParamList = {
  Banks: undefined;
  BankDetails: { bank: Bank };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Banks"
          component={BankListScreen}
          options={{ title: 'Bancos' }}
        />
        <Stack.Screen
          name="BankDetails"
          component={BankDetailsScreen}
          options={{ title: 'Banco' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
