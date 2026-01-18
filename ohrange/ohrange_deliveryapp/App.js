import React, { useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import HomeScreen from './src/components/homepages/HomeScreen';
import BottomNavigator from './src/components/bottomnavigator/BottomNavigator';
import LoginScreen from './src/components/loginpages/Login';
import OtpScreen from './src/components/loginpages/OtpScreen';
import PersonalDetailsInformation from './src/components/loginpages/PersonalInformation';
import ApplicationSuccess from './src/components/loginpages/ApplicationSent';
import First from './src/components/first/First';
import { AuthProvider } from './context/MyContext';

const Stack = createStackNavigator();

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);

  const [fontsLoaded] = useFonts({
    'Raleway-Bold': require('./assets/fonts/Raleway-Bold.ttf'),
    'OpenSans-Bold': require('./assets/fonts/OpenSans-Bold.ttf'),
    'Raleway-Regular': require('./assets/fonts/Raleway-Regular.ttf'),
    'Raleway-Medium': require('./assets/fonts/Raleway-Medium.ttf'),
    'OpenSans-Regular': require('./assets/fonts/OpenSans-Regular.ttf'),
    'OpenSans-Medium': require('./assets/fonts/OpenSans-Medium.ttf'),
  });

  useEffect(() => {
    async function prepare() {
      try {
        await SplashScreen.preventAutoHideAsync();
        if (fontsLoaded) {
          setAppIsReady(true);
        }
      } catch (e) {
        console.warn(e);
      }
    }

    prepare();
  }, [fontsLoaded]);

  useEffect(() => {
    if (appIsReady) {
      SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  if (!appIsReady) return null;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <AuthProvider>
          <NavigationContainer>
            <Stack.Navigator
              initialRouteName="index"
              screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
              }}
            >
              <Stack.Screen name="index" component={First} />
              <Stack.Screen name="login" component={LoginScreen} />
              <Stack.Screen name="otpscreen" component={OtpScreen} />
              <Stack.Screen name="personaldetails" component={PersonalDetailsInformation} />
              <Stack.Screen name="applicationsuccess" component={ApplicationSuccess} />
              <Stack.Screen name="Home" component={BottomNavigator} />
            </Stack.Navigator>
          </NavigationContainer>
        </AuthProvider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff', // optional: ensures background is white behind content
  },
});
