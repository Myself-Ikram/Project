import { MaterialCommunityIcons } from '@expo/vector-icons'
import { JetBrainsMono_400Regular } from '@expo-google-fonts/jetbrains-mono'
import { NotoSans_400Regular } from '@expo-google-fonts/noto-sans'
import {
  DarkTheme as NavDarkTheme,
  DefaultTheme as NavLightTheme,
  ThemeProvider,
} from '@react-navigation/native'
import { useFonts } from 'expo-font'
import * as Localization from 'expo-localization'
import { SplashScreen, Stack, useRouter } from 'expo-router'
import * as SecureStore from 'expo-secure-store'
import { StatusBar } from 'expo-status-bar'
import React, { useEffect, useState } from 'react'
import {
  ActivityIndicator,
  Platform,
  Text,
  useColorScheme,
  View,
} from 'react-native'
import { adaptNavigationTheme, PaperProvider } from 'react-native-paper'

import { Locales, Setting, StackHeader, Themes } from '@/lib'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

// Catch any errors thrown by the Layout component.
export { ErrorBoundary } from 'expo-router'

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync()

const RootLayout = () => {
  const [loaded, error] = useFonts({
    NotoSans_400Regular,
    JetBrainsMono_400Regular,
    ...MaterialCommunityIcons.font,
  })

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  React.useEffect(() => {
    if (error) throw error
  }, [error])

  React.useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync()
    }
  }, [loaded])

  if (!loaded) {
    return null
  }

  return <RootLayoutNav />
}

const RootLayoutNav = () => {
  const router = useRouter()
  const colorScheme = useColorScheme()
  const [settings, setSettings] = React.useState<Setting>({
    theme: 'auto',
    color: 'default',
    language: 'auto',
  })

  // Load settings from the device
  React.useEffect(() => {
    if (Platform.OS !== 'web') {
      SecureStore.getItemAsync('settings').then((result) => {
        if (result === null) {
          SecureStore.setItemAsync('settings', JSON.stringify(settings)).then(
            (res) => console.log(res),
          )
        }

        setSettings(JSON.parse(result ?? JSON.stringify(settings)))
      })
    } else {
      setSettings({ ...settings, theme: colorScheme ?? 'light' })
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  React.useEffect(() => {
    if (settings.language === 'auto') {
      Locales.locale = Localization.getLocales()[0].languageCode ?? 'en'
    } else {
      Locales.locale = settings.language
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const theme =
    Themes[
      settings.theme === 'auto' ? (colorScheme ?? 'dark') : settings.theme
    ][settings.color]

  const { DarkTheme, LightTheme } = adaptNavigationTheme({
    reactNavigationDark: NavDarkTheme,
    reactNavigationLight: NavLightTheme,
    materialDark: Themes.dark[settings.color],
    materialLight: Themes.light[settings.color],
  })

  // const [loading, setLoading] = useState(false)

  // const fetchToken = async () => {
  //   setLoading(true)
  //   const token = await SecureStore.getItem('token')
  //   if (!token) {
  //     setTimeout(() => {
  //       router.push('/intro')
  //       setLoading(false)
  //     }, 2000)
  //   } else {
  //     setLoading(false)
  //   }
  // }
  // useEffect(() => {
  //   fetchToken()
  // }, [])

  // if (loading) {
  //   return (
  //     <View
  //       style={{
  //         flex: 1,
  //         display: 'flex',
  //         justifyContent: 'center',
  //         alignItems: 'center',
  //       }}
  //     >
  //       <Text
  //         style={{
  //           fontSize: 24,
  //           marginBottom: 20,
  //           fontWeight: '600',
  //         }}
  //       >
  //         Welcome to IRIA
  //       </Text>
  //       <ActivityIndicator size="large" color="#007AFF" />
  //     </View>
  //   )
  // }
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PaperProvider theme={theme}>
        <Stack
          screenOptions={{
            animation: 'slide_from_bottom',
            header: (props) => (
              <StackHeader navProps={props} children={undefined} />
            ),
          }}
        >
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="welcome" options={{ headerShown: false }} />
          <Stack.Screen name="intro" options={{ headerShown: false }} />
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="(scantabs)" options={{ headerShown: false }} />
          {/* <Stack.Screen name="drawer" options={{ headerShown: false }} /> */}
          <Stack.Screen name="event" options={{ headerShown: false }} />
          <Stack.Screen name="eventInfo" options={{ headerShown: false }} />
          <Stack.Screen name="speaker" options={{ headerShown: false }} />
          <Stack.Screen name="delegates" options={{ headerShown: false }} />
          <Stack.Screen name="exhibitor" options={{ headerShown: false }} />
          <Stack.Screen name="personInfo" options={{ headerShown: false }} />
          <Stack.Screen name="notification" options={{ headerShown: false }} />
          {/* Settings */}
          <Stack.Screen
            name="settingPages/downloads"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="settingPages/myscanner"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="settingPages/quick"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="settingPages/profile"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="settingPages/contact"
            options={{ headerShown: false }}
          />
          {/* Quiz */}
          <Stack.Screen
            name="quizPages/quiz"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="quizPages/exam"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="quizPages/result"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="quizPages/overallresult"
            options={{ headerShown: false }}
          />
        </Stack>
      </PaperProvider>
      <StatusBar style="auto" />
    </GestureHandlerRootView>
  )
}

export default RootLayout
