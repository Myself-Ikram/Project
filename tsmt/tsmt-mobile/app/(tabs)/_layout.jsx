// app/_layout.jsx
import { Tabs } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { View, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

export default function Layout() {
    return (

        <SafeAreaView style={{ flex: 1 }}>
            <StatusBar />
            <Tabs
                screenOptions={{
                    tabBarShowLabel: false,
                    headerShown: false,
                    tabBarStyle: {
                        height: 70,
                        position: 'absolute',
                        borderTopWidth: 0,
                        backgroundColor: '#fff',
                        elevation: 10,
                    },
                }}
            >
                <Tabs.Screen
                    name="home"
                    options={{
                        tabBarIcon: ({ color }) => (
                            <Ionicons name="home-outline" size={24} color={color} />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="assessment"
                    options={{
                        tabBarIcon: ({ color }) => (
                            <MaterialCommunityIcons name="clipboard-text-outline" size={24} color={color} />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="qrscanner"
                    options={{
                        tabBarButton: (props) => (
                            <TouchableOpacity
                                {...props}
                                style={{
                                    position: 'absolute',
                                    top: -30,
                                    alignSelf: 'center',
                                    backgroundColor: '#007BFF',
                                    width: 70,
                                    height: 70,
                                    borderRadius: 35,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    shadowColor: '#000',
                                    shadowOffset: { width: 0, height: 4 },
                                    shadowOpacity: 0.3,
                                    shadowRadius: 4,
                                    elevation: 6,
                                }}
                            >
                                <Ionicons name="scan" size={32} color="white" />
                            </TouchableOpacity>
                        ),
                    }}
                />
                <Tabs.Screen
                    name="notifications"
                    options={{
                        tabBarIcon: ({ color }) => (
                            <Ionicons name="notifications-outline" size={24} color={color} />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="settings"
                    options={{
                        tabBarIcon: ({ color }) => (
                            <Ionicons name="settings-outline" size={24} color={color} />
                        ),
                    }}
                />
            </Tabs>
        </SafeAreaView>
    );
}
