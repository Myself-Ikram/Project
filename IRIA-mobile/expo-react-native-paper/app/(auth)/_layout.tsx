import { Stack } from 'expo-router'

import { Locales, StackHeader } from '@/lib'

const Layout = () => (
  <Stack
    screenOptions={{
      animation: 'slide_from_bottom',
      header: (props) => <StackHeader navProps={props} children={undefined} />,
    }}
  >
    <Stack.Screen name="login" options={{ headerShown: false }} />
    <Stack.Screen name="scanlogin" options={{ headerShown: false }} />
    <Stack.Screen name="signup" options={{ headerShown: false }} />
  </Stack>
)

export default Layout
