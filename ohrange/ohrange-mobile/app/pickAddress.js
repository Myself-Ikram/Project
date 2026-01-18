import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, ActivityIndicator } from 'react-native';
import MapView from 'react-native-maps';
import * as Location from 'expo-location';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Colors } from '../constants/styles';
import Fontisto from '@expo/vector-icons/Fontisto';
import { router, useLocalSearchParams } from 'expo-router';
const { width, height } = Dimensions.get('window');
import { BackHandler } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

export default function SmoothLocationPicker() {
    const { item, type, newUser } = useLocalSearchParams()
    const data = item ? JSON.parse(item) : {}

    const [region, setRegion] = useState(null);
    const [address, setAddress] = useState('');
    const [details, setDetails] = useState('');
    const [loading, setLoading] = useState(true);
    const [addressLoading, setAddressLoading] = useState(false);

    useEffect(() => {
        const initializeLocation = async () => {
            if (type === 'edit' && data?.latitude && data?.longitude) {
                const coords = {
                    latitude: parseFloat(data.latitude),
                    longitude: parseFloat(data.longitude),
                    latitudeDelta: 0.001,
                    longitudeDelta: 0.001,
                };
                setRegion(coords);
                await reverseGeocode(coords.latitude, coords.longitude);
                setLoading(false);
            } else {
                let { status } = await Location.requestForegroundPermissionsAsync();
                if (status !== 'granted') {
                    alert('Permission denied!');
                    return;
                }

                let location = await Location.getCurrentPositionAsync({});
                const coords = {
                    latitude: location.coords.latitude,
                    longitude: location.coords.longitude,
                    latitudeDelta: 0.001,
                    longitudeDelta: 0.001,
                };
                setRegion(coords);
                await reverseGeocode(coords.latitude, coords.longitude);
                setLoading(false);
            }
        };

        initializeLocation();
    }, []);


    const reverseGeocode = async (lat, lon) => {
        try {
            setAddressLoading(true);
            const [addr] = await Location.reverseGeocodeAsync({ latitude: lat, longitude: lon });
            if (addr) {
                setDetails(addr)
                setTimeout(() => {
                    setAddress(addr?.formattedAddress);
                }, 1000)

            } else {
                setAddress('Address not found');
            }
        } catch (err) {
            console.error('Reverse geocode failed', err);
            setAddress('Please try again!');
        } finally {
            setTimeout(() => {
                setAddressLoading(false);
            }, 1000)
        }
    };

    const onRegionChangeComplete = async (newRegion) => {
        setRegion(newRegion);
        await reverseGeocode(newRegion.latitude, newRegion.longitude);
    };

    const onConfirm = () => {
        router.replace({
            pathname: '/addAddress',
            params: {
                details: JSON.stringify(details),
                lat: region.latitude,
                lng: region.longitude,
                type,
                item: JSON.stringify(data),
                newUser
            }
        });
    };
    useFocusEffect(
        React.useCallback(() => {
            const onBackPress = () => {
                router.replace({ pathname: 'myAddress', params: { newUser } })
                return true; // prevent default behavior
            };

            BackHandler.addEventListener('hardwareBackPress', onBackPress);

            return () => BackHandler.removeEventListener('hardwareBackPress', onBackPress);
        }, [])
    );


    if (loading || !region) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={'white'} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <MapView
                style={styles.map}
                initialRegion={region}
                onRegionChangeComplete={onRegionChangeComplete}
            />

            {/* Center Pin (Animated for entry) */}
            <Animated.View
                entering={FadeInDown}
                style={styles.markerFixed}
                pointerEvents="none"
            >
                <Fontisto name="map-marker-alt" size={30} color={Colors.primaryColor} />
            </Animated.View>

            {/* Location Info Box */}
            <View style={styles.infoBox}>

                <View>
                    <Text style={{ ...styles.subtitle, fontWeight: '800', fontSize: 14, letterSpacing: 0.8, }}>{address}</Text>
                </View>
                <TouchableOpacity disabled={addressLoading} style={styles.button} onPress={onConfirm}>
                    {addressLoading ? <ActivityIndicator color={'white'} /> : <Text style={styles.buttonText}>Confirm Location</Text>
                    }
                </TouchableOpacity>
            </View>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    map: {
        width,
        height,
    },
    markerFixed: {
        left: '50%',
        marginLeft: -12,
        marginTop: -24,
        position: 'absolute',
        top: '50%',
        elevation: 10
    },

    infoBox: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        padding: 16,
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 10,
        gap: 10
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
        marginBottom: 12,
        textAlign: 'center'
    },
    button: {
        backgroundColor: Colors.primaryColor,
        borderRadius: 8,
        paddingVertical: 12,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.primaryColor
    },
});
