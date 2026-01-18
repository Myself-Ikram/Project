import React, { useMemo } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons, Entypo, FontAwesome5 } from '@expo/vector-icons';
import { Colors } from '../constants/styles';

export default function CustomTabBar({ state, descriptors, navigation }) {
    // Reorder routes to place 'index' in the center (3rd position)
    const routes = useMemo(() => {
        const copy = [...state.routes];
        const homeIdx = copy.findIndex(r => r.name === 'index');
        if (homeIdx !== -1) {
            const [home] = copy.splice(homeIdx, 1);
            copy.splice(2, 0, home); // Insert at index 2 (center)
        }
        return copy;
    }, [state.routes]);

    const currentKey = state.routes[state.index].key;

    return (
        <View style={styles.container}>
            {routes.map((route) => {
                const isFocused = currentKey === route.key;

                const onPress = () => {
                    const event = navigation.emit({ type: 'tabPress', target: route.key });
                    if (!isFocused && !event.defaultPrevented) {
                        navigation.navigate(route.name);
                    }
                };

                let icon = null;
                let label = '';
                let color = isFocused ? Colors.primaryColor : 'black';

                switch (route.name) {
                    case 'categories':
                        icon = <MaterialCommunityIcons name="view-grid" size={22} color={color} />;
                        label = 'Categories';
                        break;
                    case 'profile':
                        icon = <Ionicons name="person" size={20} color={color} />;
                        label = 'Profile';
                        break;
                    case 'index':
                        icon = <Ionicons name="home-outline" size={28} color="#fff" />;
                        break;
                    case 'wallet':
                        icon = <Entypo name="wallet" size={22} color={color} />;
                        label = 'Wallet';
                        break;
                    case 'orders':
                        icon = <FontAwesome5 name="box-open" size={20} color={color} />;
                        label = 'Orders';
                        break;
                }

                if (route.name === 'index') {
                    return (
                        <TouchableOpacity
                            key={route.key}
                            onPress={onPress}
                            style={styles.centerButton}
                            activeOpacity={0.8}
                        >
                            {icon}
                            <Text style={styles.centerLabel}>Home</Text>
                        </TouchableOpacity>
                    );
                }

                return (
                    <TouchableOpacity
                        key={route.key}
                        onPress={onPress}
                        style={[
                            styles.tab,
                            {
                                borderTopWidth: isFocused ? 2 : 0,
                                borderTopColor: isFocused ? 'green' : 'white'
                            }
                        ]}
                        activeOpacity={0.7}
                    >
                        <View style={{ alignItems: 'center' }}>
                            {icon}
                            <Text style={[styles.label, { color }]}>{label}</Text>
                        </View>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        height: 70,
        backgroundColor: '#fff',
        elevation: 10,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: -2 },
        shadowRadius: 4,
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    tab: {
        flex: 1,
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
        marginHorizontal: 10,
    },
    label: {
        fontSize: 10,
        marginTop: 3,
        textAlign: 'center',
    },
    centerButton: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: Colors.voilentRed,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 25,
        elevation: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    centerLabel: {
        color: '#fff',
        fontSize: 11,
        marginTop: 2,
    },
});
