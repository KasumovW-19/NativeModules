import { NewAppScreen } from '@react-native/new-app-screen';
import { useEffect, useState } from 'react';
import { Alert, Button, StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { torch } from './src/native/Torch';

import { NativeModules } from 'react-native'

function App() {
  console.log('TORCH MODULE:', NativeModules.Torch)

  const isDarkMode = useColorScheme() === 'dark';

  const [on, setOn] = useState(false)
  const [available, setAvailable] = useState<boolean | null>(null)

  useEffect(() => {
    torch.isAvailable().then(setAvailable).catch(() => setAvailable(false))
  }, [])

  const toggle = async () => {
    if (!available) {
      Alert.alert('Фонарика нет на устройстве')
      return
    }
    const next = !on
    await torch.setEnabled(next)
    setOn(next)
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
      <Button title={on ? 'Выключить фонарик' : 'Включить фонарик'} onPress={toggle} />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <View style={{paddingTop: safeAreaInsets.top}} />
      <Text>Hello World чисто проверка что да как </Text>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
