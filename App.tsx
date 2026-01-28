import { NewAppScreen } from '@react-native/new-app-screen';
import { useEffect, useState } from 'react';
import { Alert, Button, StatusBar, useColorScheme } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import { torch } from './src/native/Torch';

import { NativeModules } from 'react-native'
import Main from './src/components/Main';

function App() {
  console.log('TORCH MODULE:', NativeModules.Torch)

  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <Main />
    </SafeAreaProvider>
  );
}

export default App;
