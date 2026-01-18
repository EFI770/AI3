import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { ResultScreen } from '../screens/ResultScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { SettingsScreen } from '../screens/SettingsScreen';

export type RootStackParamList = {
  Home: undefined;
  Result: { question: string; answer: string; remainingToday: number };
  History: undefined;
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'AI5' }} />
      <Stack.Screen name="Result" component={ResultScreen} options={{ title: 'תשובה' }} />
      <Stack.Screen name="History" component={HistoryScreen} options={{ title: 'היסטוריה' }} />
      <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'הגדרות' }} />
    </Stack.Navigator>
  );
};
