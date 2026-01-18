import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { router, Stack, useNavigationContainerRef } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';

// You might need to adjust these paths based on your actual project structure
import { useColorScheme } from '@/hooks/useColorScheme'; // Assuming '@/hooks' maps to a 'hooks' folder at your project root
import { AuthProvider } from '../context/AuthContext';
import { Alert, BackHandler, Platform } from 'react-native';
import { ToastProvider } from '../hooks/ToastProvider';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme(); // Hook 1: useColorScheme
  const [loaded] = useFonts({ // Hook 2: useFonts
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  // Hook 3: useNavigationContainerRef - MUST be called unconditionally at the top level
  const navigationRef = useNavigationContainerRef();
  useEffect(() => {
    const onBackPress = () => {
      // Only apply this logic on Android, as iOS handles dismissal differently
      if (Platform.OS === 'android') {
        // Check if there are no screens left in the current navigator and router history
        // This makes it more robust for nested navigators
        if (!navigationRef.current?.canGoBack() && !router.canGoBack()) {
          Alert.alert(
            'Exit App?',
            'Are you sure you want to exit the app?',
            [
              {
                text: 'Cancel',
                onPress: () => null,
                style: 'cancel',
              },
              {
                text: 'Exit',
                onPress: () => BackHandler.exitApp(),
              },
            ],
            { cancelable: true } // Allows dismissing the alert by tapping outside
          );
          return true; // Prevent default back action
        }
        // If there are screens left, let the default back action occur (router.goBack())
        return false;
      }
      return false; // For iOS, let default behavior handle it
    };

    // Add the event listener when the component mounts
    BackHandler.addEventListener('hardwareBackPress', onBackPress);

    // Remove the event listener when the component unmounts
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    };
  }, [router, navigationRef]); // Add navigationRef to dependencies as well


  // Hook 5: useEffect for SplashScreen - Also moved to the top level
  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  // This conditional return is fine AFTER all hooks have been called
  if (!loaded) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AuthProvider>
        <ToastProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <StatusBar style="auto" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="productDetails" />
            {/* <Stack.Screen name="subscriptionScreen" /> */}
            <Stack.Screen name="addAddress" />
            <Stack.Screen name="pickAddress" />
            <Stack.Screen name="myAddress" />
            <Stack.Screen name="cart" />
            <Stack.Screen name="auth/login" />
            <Stack.Screen name="auth/otp" />
            <Stack.Screen name="auth/askLocation" />
            <Stack.Screen name="+not-found" />
          </Stack>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}