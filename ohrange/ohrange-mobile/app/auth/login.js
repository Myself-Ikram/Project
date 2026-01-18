import React, { useState } from 'react';
import {
    View, Text, TextInput, TouchableOpacity, Image,
} from 'react-native'; // Removed Alert
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import MyStatusBar from '../../components/myStatusBar';
import { Colors, SERVER } from '../../constants/styles';
import axios from 'axios';
import { useToast } from '../../hooks/ToastProvider';

export default function LoginScreen() {

    const [mobileNumber, setMobileNumber] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const { showToast } = useToast(); // Get the showToast function from the toast context

    const handleRequestOtp = async () => {
        if (mobileNumber.length !== 10) {
            // Replaced Alert with Toast
            showToast('Please enter a valid 10-digit mobile number', 'warning', 3000); // Auto-dismiss after 3s
            return;
        }

        try {
            setIsLoading(true);

            const response = await axios.post(SERVER + '/user/auth/sendotp', {
                phoneNumber: `${mobileNumber}`,
            });

            if (response.status === 200) {
                // Replaced Alert with Toast for success feedback (optional, as you navigate immediately)
                showToast('OTP sent successfully!', 'success', 2000); // Short auto-dismiss
                router.push({
                    pathname: 'auth/otp',
                    params: { mobile: mobileNumber },
                });
            } else {
                // Replaced Alert with Toast
                showToast('Failed to send OTP. Please try again later.', 'error'); // Persistent error toast
            }
        } catch (error) {
            console.log(error?.response?.data, 'err');
            // Replaced Alert with Toast
            showToast('Network error! Please check your connection or try again.', 'error'); // Persistent error toast
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <MyStatusBar />

            {/* Background Image */}
            <View style={{ position: 'absolute', top: 0, right: 0, bottom: 0 }}>
                <Image
                    source={require('../../assets/images/login_image.png')}
                    style={{ ...styles.topImage, transform: [{ scale: 1 }] }} // Corrected transform syntax for React Native
                    resizeMode="contain"
                />
            </View>

            {/* Back Arrow */}
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                <Ionicons name="arrow-back" size={30} color="black" />
            </TouchableOpacity>

            {/* Main Content */}
            <View style={{ padding: 20, marginTop: 200, gap: 10 }}>
                <Text style={styles.welcomeText}>Welcome to</Text>

                {/* Logo */}
                <View style={styles.logoContainer}>
                    <Image
                        source={require('../../assets/logo-nobg.png')}
                        style={styles.logo}
                        resizeMode='center'
                    />
                </View>

                {/* Input */}
                <Text style={styles.inputLabel}>Enter Mobile Number</Text>
                <View style={styles.inputContainer}>
                    <Text style={styles.countryCode}>+91</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter 10 digit mobile number"
                        keyboardType="numeric"
                        maxLength={10}
                        value={mobileNumber}
                        onChangeText={setMobileNumber}
                    />
                </View>

                <Text style={styles.otpText}>We will send a 6-digit OTP</Text>

                {/* Request OTP Button */}
                <TouchableOpacity
                    onPress={handleRequestOtp}
                    style={styles.otpButton}
                    disabled={isLoading}
                >
                    <Text style={styles.otpButtonText}>{isLoading ? 'Requesting...' : 'Request OTP'}</Text>
                </TouchableOpacity>

                {/* Terms & Conditions */}
                <View style={styles.checkboxContainer}>
                    <Text style={styles.termsText}>
                        I agree to <Text style={styles.linkText}>terms of use</Text> and <Text style={styles.linkText}>privacy policy</Text>.
                    </Text>
                </View>
            </View>
        </View>
    );
}

const styles = {
    container: {
        flex: 1,
        backgroundColor: 'white',
        // justifyContent: 'center', // Removed this to let content flow from top after StatusBar
    },
    backButton: {
        position: 'absolute',
        top: 40, // Adjust this based on your MyStatusBar height and desired spacing
        left: 15,
        zIndex: 10, // Ensure back button is above the image
    },
    topImage: {
        width: '100%', // Make the image take full width
        height: 300, // Give it a fixed height or adjust as needed
        position: 'absolute',
        top: 0,
        right: 0,
        // Make sure it doesn't push down the content too much if it's purely decorative
    },
    welcomeText: {
        textAlign: 'center',
        fontSize: 24,
        letterSpacing: 0.8,
        fontWeight: '600',
        marginTop: 10,
    },
    logoContainer: {
        alignItems: 'center',
    },
    logo: {
        width: 200,
        height: 120,
    },
    inputLabel: {
        fontSize: 16,
        fontWeight: '600',
        marginTop: 20,
        marginBottom: 5,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
    },
    countryCode: {
        fontSize: 16,
        fontWeight: '600',
        marginRight: 10,
    },
    input: {
        flex: 1,
        fontSize: 16,
    },
    otpText: {
        color: '#777',
        fontSize: 12,
        marginTop: 5,
    },
    otpButton: {
        backgroundColor: Colors.primaryColor,
        borderRadius: 8,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 20,
    },
    otpButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
    checkboxContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 15,
    },
    termsText: {
        color: '#777',
        fontSize: 13,
        // marginLeft: 10, // Removed as it was pushing text, centered now
        textAlign: 'center',
    },
    linkText: {
        color: '#007bff',
        fontSize: 13,
    },
};