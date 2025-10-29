import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from '@/contexts/AppContext';
import MapScreen from '@/screens/MapScreen.native';

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <MapScreen />
      </AppProvider>
    </SafeAreaProvider>
  );
}
