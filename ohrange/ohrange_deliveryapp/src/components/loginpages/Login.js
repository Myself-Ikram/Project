import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import image from '../../../assets/images/splashimage.png';    // adjust path if needed
import style from '../theme/style';
import { Colors } from '../theme/color';
import axios from 'axios'; // add this import at the top
import { Alert } from 'react-native'; // for error alerts
import { SERVER } from '../../../constants/constant';
import { ActivityIndicator } from 'react-native';
import { useAuth } from '../../../context/MyContext';
import * as SecureStore from 'expo-secure-store';

export default function LoginMobileNumber() {
  const { user } = useAuth()
  console.log(user, 'use');
  const u = SecureStore.getItem('user')
  console.log(u, 'sec');

  const [mobileNumber, setMobileNumber] = useState('');
  const [isChecked, setIsChecked] = useState(false);
  const navigation = useNavigation();

  const [loading, setLoading] = useState(false);

  const handleSendOTP = async () => {

    setLoading(true);
    try {
      const response = await axios.post(`${SERVER}/delivery/register/send/otp`, {
        phoneNumber: mobileNumber,
      });
      if (response.data.success) {
        navigation.navigate('otpscreen', { phoneNumber: mobileNumber });
      } else {
        Alert.alert(response?.data?.message || 'Failed to send OTP');
      }
    } catch (error) {
      Alert.alert('Something went wrong!');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* ---------- TOP SECTION ---------- */}
      <View
        style={{
          flex: 0.55,
          backgroundColor: '#f13636',
          borderBottomLeftRadius: 50,
          borderBottomRightRadius: 50,
          overflow: 'hidden',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ImageBackground
          source={image}
          style={{
            width: '80%',
            height: '80%',
            justifyContent: 'center',
            alignItems: 'center',
            marginLeft: 30,
          }}
          resizeMode="contain"
        />
        <View style={{ position: 'absolute', bottom: 40, width: '80%' }}>
          <Text
            style={[
              style.b16,
              { fontSize: 16, color: Colors.secondary, marginBottom: 5 },
            ]}
          >
            Be an ohrange Partner
          </Text>
          <Text
            style={[
              style.btntxt,
              { fontSize: 28, color: Colors.secondary, lineHeight: 34 },
            ]}
          >
            Get a stable monthly income
          </Text>
        </View>
      </View>

      {/* ---------- BOTTOM SECTION ---------- */}
      <View
        style={{
          flex: 0.45,
          backgroundColor: '#fff',
          paddingHorizontal: 30,
          paddingTop: 30,
        }}
      >
        <Text
          style={[
            style.btntxt,
            { fontSize: 16, color: '#333', marginBottom: 10 },
          ]}
        >
          Enter Mobile Number
        </Text>

        <TextInput
          style={[
            style.b14,
            {
              borderWidth: 1,
              borderColor: '#ddd',
              borderRadius: 8,
              paddingHorizontal: 15,
              paddingVertical: 12,
              fontSize: 16,
              marginBottom: 20,
            },
          ]}
          placeholder="e.g. 9999988888"
          keyboardType="numeric"
          value={mobileNumber}
          onChangeText={setMobileNumber}
          maxLength={10}
        />

        {/* Terms & conditions checkbox */}
        <View
          style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 30 }}
        >
          <TouchableOpacity
            onPress={() => setIsChecked(!isChecked)}
            style={{ padding: 5 }}
          >
            {isChecked ? (
              <Ionicons name="checkbox-outline" size={24} color="#33BE00" />
            ) : (
              <Ionicons name="square-outline" size={24} color="#666" />
            )}
          </TouchableOpacity>
          <Text style={{ fontSize: 14, color: '#666', flex: 1, marginLeft: 5 }}>
            By signing up I agree to the{' '}
            <Text style={{ color: '#F84B02', fontWeight: 'bold' }}>
              Terms of use
            </Text>{' '}
            and{' '}
            <Text style={{ color: '#F84B02', fontWeight: 'bold' }}>
              Privacy Policy.
            </Text>
          </Text>
        </View>

        {/* SEND OTP button */}
        <TouchableOpacity
          onPress={handleSendOTP}
          disabled={mobileNumber.length !== 10 || !isChecked || loading}
          style={{
            backgroundColor:
              mobileNumber.length === 10 && isChecked && !loading
                ? Colors.primary1
                : '#FFD4B8',
            borderRadius: 10,
            paddingVertical: 15,
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 20,
          }}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={[style.b16, { color: '#fff', fontSize: 18 }]}>Send OTP</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
