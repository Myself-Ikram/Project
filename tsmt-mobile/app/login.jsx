// app/login.jsx
import { View, Text, TextInput, Button } from 'react-native';
import { useState } from 'react';
import * as SecureStore from 'expo-secure-store';
import { useRouter } from 'expo-router';

export default function Login() {
    const [email, setEmail] = useState('');
    const router = useRouter();

    const login = async () => {
        await SecureStore.setItemAsync('token', 'demo_token');
        router.replace('/home');
    };

    return (
        <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
            <Text style={{ fontSize: 20, marginBottom: 10 }}>Login</Text>
            <TextInput
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
            />
            <Button title="Login" onPress={login} />
        </View>
    );
}
