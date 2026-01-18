import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { Stack } from 'expo-router'
import '../global.css'

const _layout = () => {
    return (
        <SafeAreaProvider>
            <Stack
                screenOptions={{
                    animation: 'slide_from_bottom',
                    header: (props) => (
                        <StackHeader navProps={props} children={undefined} />
                    ),
                }}
            >
                <Stack.Screen name="index" options={{ headerShown: false }} />
                {/* <Stack.Screen name="welcome" options={{ headerShown: false }} /> */}
                {/* <Stack.Screen name="intro" options={{ headerShown: false }} /> */}
                {/* <Stack.Screen name="(auth)" options={{ headerShown: false }} /> */}
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen name="login" options={{ headerShown: false }} />
                <Stack.Screen name="assessmentDetails" options={{ headerShown: false }} />
                <Stack.Screen name="inventory" options={{ headerShown: false }} />
                <Stack.Screen name="vehicleInventory" options={{ headerShown: false }} />
                <Stack.Screen name="assetInventory" options={{ headerShown: false }} />
            </Stack>
        </SafeAreaProvider>
    )
}

export default _layout

const styles = StyleSheet.create({})