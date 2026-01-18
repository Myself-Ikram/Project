import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Keyboard,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import OTPTextInput from 'react-native-otp-textinput';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import style from '../theme/style';
import { Colors } from '../theme/color';
import { SERVER } from '../../../constants/constant';
import { ActivityIndicator } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { useAuth } from '../../../context/MyContext';
// Replace with your actual backend URL

export default function OtpScreen() {
  const { login } = useAuth()
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();
  const route = useRoute();

  const phoneNumber = route.params?.phoneNumber || '';
  const verificationId = phoneNumber; // Assuming verificationId is same as phoneNumber

  const handleVerifyOTP = async () => {
    Keyboard.dismiss();

    if (otp.length !== 6) {
      Alert.alert('Please enter a 6-digit OTP.');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${SERVER}/delivery/register/verify/otp`, {
        verificationId: phoneNumber, // or adjust based on actual verificationId
        otp,
      });

      if (response.data.success) {
        console.log(response.data.success, 'hi');

        if (response.data.newUser) {
          navigation.navigate('personaldetails', { phoneNumber });

        } else {
          if (response.data.isApproved) {
            await login({ user: response.data?.user, token: response.data?.token })
            navigation.reset({
              index: 0,
              routes: [{ name: 'Home' }],
            });

          } else {
            navigation.navigate('applicationsuccess', {
              status: 'success', // or 'failure'
              heading: 'Your application is in review!',
              subText: 'Please wait till the admin verifies the details and assign you to a vendor',
              nextScreen: 'home',
            });
          }


        }
      } else {
        Alert.alert(response?.data?.message || 'Invalid OTP');
      }
    } catch (error) {
      Alert.alert('Something went wrong!');
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={{ paddingHorizontal: 30, paddingTop: 50, flex: 1 }}>
        {/* Back button */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 10 }}>
          <Ionicons name="chevron-back" size={28} color="#000" />
        </TouchableOpacity>

        {/* Title */}
        <Text style={[style.btntxt, { fontSize: 24, color: '#000', marginBottom: 10 }]}>
          Enter OTP to verify
        </Text>

        {/* Subtext */}
        <Text style={{ fontSize: 16, color: '#666', marginBottom: 30, lineHeight: 22 }}>
          A 6‑digit OTP has been sent to your phone number{' '}
          <Text style={{ color: '#333', fontWeight: 'bold' }}>+91 {phoneNumber}</Text>
        </Text>

        {/* OTP Input */}
        <OTPTextInput
          inputCount={6}
          handleTextChange={setOtp}
          tintColor="#33BE00"
          offTintColor="#ddd"
          textInputStyle={{
            borderRadius: 10,
            borderWidth: 1,
            fontSize: 20,
            fontWeight: 'bold',
            color: '#333',
            width: 40,
            height: 50,
            textAlign: 'center',
          }}
          containerStyle={{ justifyContent: 'space-between', marginBottom: 40, }}
        />

        {/* VERIFY Button */}
        <TouchableOpacity
          onPress={handleVerifyOTP}
          disabled={otp.length !== 6 || loading}
          style={{
            backgroundColor: otp.length === 6 && !loading ? Colors.primary1 : '#FFD4B8',
            paddingVertical: 15,
            borderRadius: 10,
            alignItems: 'center',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.2,
            shadowRadius: 5,
            elevation: 8,
          }}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={[style.b16, { color: '#fff', fontSize: 18 }]}>
              Verify OTP
            </Text>
          )}
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}
