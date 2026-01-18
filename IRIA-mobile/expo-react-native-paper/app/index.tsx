// app/splash.tsx
import { useEffect } from 'react'
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native'
import * as SecureStore from 'expo-secure-store'
import { useRouter } from 'expo-router'
import { COLORS } from '@/constants/constants'

export default function SplashScreen() {
  const router = useRouter()

  useEffect(() => {
    const checkAuth = async () => {
      const token = await SecureStore.getItemAsync('token')
      const type = await SecureStore.getItemAsync('type')
      if (token) {
        setTimeout(() => {
          if (type === 'scanner') {
            router.replace('/(scantabs)')
          } else {
            router.replace('/(tabs)')
          }
        }, 1000)
      } else {
        setTimeout(() => {
          router.replace('/intro')
        }, 1000)
      }
    }

    checkAuth()
  }, [])

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to IRIA</Text>
      <ActivityIndicator size="large" color={'white'} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.primary, // or your custom brand color
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: 'bold',
    color: 'white',
  },
})
