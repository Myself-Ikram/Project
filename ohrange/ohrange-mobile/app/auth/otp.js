import React, { useEffect, useRef, useState } from 'react';
import {
    View,
    Text,
    Image,
    Alert,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    ScrollView,
    Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { Colors, SERVER } from '../../constants/styles';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../hooks/ToastProvider';

export default function OtpScreen() {
    const { showToast } = useToast()
    const { loadAuthData } = useAuth()
    const router = useRouter();
    const { mobile } = useLocalSearchParams();
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [loading, setLoading] = useState(false);
    const [resending, setResending] = useState(false);
    const [timer, setTimer] = useState(60);

    const inputRefs = useRef([]);

    // Start countdown timer on mount or after resend
    useEffect(() => {
        let interval = null;

        if (timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        }

        return () => clearInterval(interval);
    }, [timer]);

    const handleChange = (text, index) => {
        if (text.length > 1) return;
        const newOtp = [...otp];
        newOtp[index] = text;
        setOtp(newOtp);
        if (text && index < 5) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleBackspace = (e, index) => {
        if (e.nativeEvent.key === 'Backspace' && otp[index] === '' && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };


    const handleSubmit = async () => {
        const fullOtp = otp.join('');
        if (fullOtp.length !== 6) {
            showToast('Please enter a 6-digit OTP', 'warning', 3000); // Auto-dismiss after 3s
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post(`${SERVER}/user/auth/verifyotp`, {
                verificationId: `${mobile}`,
                otp: fullOtp,
            });
            if (res.status === 200 && res.data.success) {
                const { token, user } = res.data;
                // Save token and userId securely

                await SecureStore.setItemAsync('token', token);
                await SecureStore.setItemAsync('user', JSON.stringify(user));
                await loadAuthData()
                router.replace({
                    pathname: 'auth/askLocation',
                    params: {
                        user: JSON.stringify(user),
                    },
                });
            } else {
                showToast('Please try again!', 'error', 3000); // Auto-dismiss after 3s

            }
        } catch (err) {
            console.error(err?.response?.data || err, 'hi');
            showToast('Something went wrong. Please try again.', 'error', 3000); // Auto-dismiss after 3s
        } finally {
            setLoading(false);
        }
    };

    const handleResend = async () => {
        try {
            setResending(true);
            setOtp(['', '', '', '', '', '']);
            inputRefs.current[0]?.focus();
            const response = await axios.post(`${SERVER}/user/auth/sendotp`, {
                phoneNumber: `${mobile}`,
            });

            if (response.status === 200) {
                setTimer(60); // Reset the timer
                showToast('A new OTP has been sent to your mobile number.', 'success', 3000); // Auto-dismiss after 3s

            } else {
                showToast('Something went wrong. Please try again.', 'error', 3000); // Auto-dismiss after 3s
            }
        } catch (err) {
            console.error(err);
            showToast('Unable to resend OTP!', 'error', 3000); // Auto-dismiss after 3s
        } finally {
            setResending(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
                <View style={{ position: 'absolute', top: 0, right: 0, bottom: 0 }}>
                    <Image
                        source={require('../../assets/images/login_image.png')}
                        style={styles.topImage}
                        resizeMode="contain"
                    />
                </View>

                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={30} color="black" />
                </TouchableOpacity>

                <View style={{ padding: 20, marginTop: 280, gap: 10 }}>
                    <View style={styles.logoContainer}>
                        <Image
                            source={require('../../assets/images/appIcon.png')}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                    </View>

                    <Text style={styles.enterOtpText}>Enter OTP</Text>

                    <View style={styles.otpContainer}>
                        {otp.map((digit, index) => (
                            <TextInput
                                key={index}
                                style={styles.otpInput}
                                keyboardType="numeric"
                                maxLength={1}
                                ref={(ref) => (inputRefs.current[index] = ref)}
                                value={digit}
                                onChangeText={(text) => handleChange(text, index)}
                                onKeyPress={(e) => handleBackspace(e, index)}
                            />
                        ))}
                    </View>

                    <Text style={styles.verifyText}>OTP sent to +91 {mobile}</Text>

                    <TouchableOpacity onPress={handleSubmit} style={styles.otpButton} disabled={loading}>
                        <Text style={styles.otpButtonText}>
                            {loading ? 'Verifying...' : 'Submit'}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={handleResend}
                        style={{ marginTop: 15, alignItems: 'center' }}
                        disabled={timer > 0 || resending}
                    >
                        <Text style={{ color: timer > 0 ? '#999' : Colors.primaryColor, fontWeight: 'bold' }}>
                            {resending
                                ? 'Resending OTP...'
                                : timer > 0
                                    ? `Resend OTP in ${timer}s`
                                    : 'Resend OTP'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = {
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    topImage: {},
    backButton: {
        position: 'absolute',
        top: 15,
        left: 15,
    },
    logoContainer: {
        alignItems: 'center',
        marginVertical: 10,
    },
    logo: {
        width: 200,
        height: 120,
    },
    enterOtpText: {
        fontSize: 18,
        fontWeight: '600',
        textAlign: 'center',
        marginTop: 20,
    },
    verifyText: {
        fontSize: 12,
        color: '#777',
        textAlign: 'center',
        marginBottom: 15,
        marginTop: 10,
    },
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10,
        marginVertical: 20,
    },
    otpInput: {
        width: 50,
        height: 50,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        textAlign: 'center',
        fontSize: 22,
        fontWeight: 'bold',
    },
    otpButton: {
        backgroundColor: Colors.primaryColor,
        borderRadius: 8,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 10,
    },
    otpButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
};
