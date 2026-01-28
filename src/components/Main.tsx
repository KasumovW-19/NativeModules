import React, { useEffect, useState } from 'react'
import { Alert, Button, Text, useColorScheme, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { styles } from './mainStyles'
import { torch } from '../native/Torch'

type Props = {}

const Main = (props: Props) => {
  const safeAreaInsets = useSafeAreaInsets();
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
    <View style={styles.container}>
      <View style={{paddingTop: safeAreaInsets.top}} />
      <Text style={[styles.text, {color: isDarkMode ? '#fff' : '#000'}]}>
        Hello World чисто проверка что да как
      </Text>
      <Button title={on ? 'Выключить фонарик' : 'Включить фонарик'} onPress={toggle} />
    </View>
  )
}

export default Main