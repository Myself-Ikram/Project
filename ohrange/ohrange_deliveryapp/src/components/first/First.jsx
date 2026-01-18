import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import * as SecureStore from 'expo-secure-store';
import { useNavigation } from '@react-navigation/native';

export default function First() {
    const router = useNavigation()
    useEffect(() => {
        setTimeout(async () => {
            const token = await SecureStore.getItemAsync('token');
            if (!token) {
                router.reset({
                    index: 0,
                    routes: [{ name: 'login' }],
                });
            } else {
                router.reset({
                    index: 0,
                    routes: [{ name: 'Home' }],
                });
            }
        }, 2000);
    }, []);
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size={30} />
        </View>
    )
}

const styles = StyleSheet.create({})