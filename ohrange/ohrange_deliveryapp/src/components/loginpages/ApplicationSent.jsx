import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    SafeAreaView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export default function ApplicationSuccess() {
    const navigation = useNavigation();
    const route = useRoute();

    // Get data passed from previous screen
    const {
        status = 'success', // or 'failure'
        heading = 'Your application is submitted successfully',
        subText = 'Please wait till the admin verifies the details and assign you to a vendor',
        nextScreen = 'home',
    } = route.params || {};

    const handleOkay = () => {
        navigation.navigate(nextScreen);
    };

    const isSuccess = status === 'success';

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            <View
                style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    paddingHorizontal: 30,
                }}
            >
                {/* Circle with check or close icon */}
                <View
                    style={{
                        backgroundColor: isSuccess ? '#33BE00' : '#FF5E5E',
                        width: 100,
                        height: 100,
                        borderRadius: 50,
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginBottom: 30,
                    }}
                >
                    <Ionicons
                        name={isSuccess ? 'checkmark' : 'close'}
                        size={50}
                        color="#fff"
                    />
                </View>

                {/* Heading */}
                <Text
                    style={{
                        fontSize: 20,
                        fontWeight: 'bold',
                        color: '#000',
                        textAlign: 'center',
                        marginBottom: 10,
                    }}
                >
                    {heading}
                </Text>

                {/* Sub Text */}
                <Text
                    style={{
                        fontSize: 14,
                        color: '#666',
                        textAlign: 'center',
                        marginBottom: 40,
                        lineHeight: 22,
                    }}
                >
                    {subText}
                </Text>
            </View>
        </SafeAreaView>
    );
}
