// app / index.jsx
import { View, Text, ActivityIndicator } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';

export default function SplashScreen() {
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const checkToken = async () => {
            const token = await SecureStore.getItemAsync('token');
            setTimeout(() => {
                if (!token) {
                    router.replace('/home');
                } else {
                    router.replace('/login');
                }
            }, 1500); // splash wait
        };
        checkToken();
    }, []);

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 24 }}>🌤 Good Morning</Text>
            <ActivityIndicator size="large" style={{ marginTop: 20 }} />
        </View>
    );
}
