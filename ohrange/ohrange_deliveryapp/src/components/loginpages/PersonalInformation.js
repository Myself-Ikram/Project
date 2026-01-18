import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  SafeAreaView,
  Alert,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors } from '../theme/color';
import style from '../theme/style';
import { SERVER } from '../../../constants/constant';
import axios from 'axios'

export default function DeliveryPartnerRegistration() {
  const navigation = useNavigation();
  const route = useRoute();
  const phoneNumber = route.params?.phoneNumber || '';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [aadharImage, setAadharImage] = useState(null);
  const [licenseImage, setLicenseImage] = useState(null);
  const [ifsc, setIFSC] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [holderName, setHolderName] = useState('');
  const [selfie, setSelfie] = useState(null);

  const handleImagePicker = async (setter) => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      alert('Permission to access gallery is required!');
      return;
    }

    const pickerResult = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });

    if (!pickerResult.canceled) {
      setter(pickerResult.assets[0].uri);
    }
  };

  const handleSubmit = async () => {
    if (!fullName || !email || !aadharImage || !licenseImage || !selfie || !ifsc || !accountNumber || !holderName) {
      Alert.alert('Missing Fields', 'Please fill all required fields and upload all images.');
      return;
    }

    const formData = new FormData();

    formData.append('phoneNumber', phoneNumber);
    formData.append('username', fullName);
    formData.append('email', email);

    const bankDetails = [
      {
        accountnumber: accountNumber,
        name: holderName,
        ifsc: ifsc
      }
    ];
    formData.append('bankdetails', JSON.stringify(bankDetails));

    formData.append('aadhar', {
      uri: aadharImage,
      name: 'aadhar.jpg',
      type: 'image/jpeg'
    });

    formData.append('license', {
      uri: licenseImage,
      name: 'license.jpg',
      type: 'image/jpeg'
    });

    formData.append('profilePic', {
      uri: selfie,
      name: 'selfie.jpg',
      type: 'image/jpeg'
    });

    try {
      const res = await axios.post(`${SERVER}/delivery/register/details`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (res.data.success) {
        // Alert.alert('Success', 'Details submitted successfully!', [
        //   { text: 'OK', onPress: () => }
        // ]);
        navigation.navigate('applicationsuccess')
      } else {
        console.log('API Error:', res.data);
        Alert.alert('Error', res.data.error || 'Something went wrong.');
      }
    } catch (error) {
      console.error('Submission failed:', error);
      Alert.alert('Submission Failed', 'Something went wrong. Please try again.');
    }
  };


  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', paddingTop: 50 }}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingTop: 15, marginBottom: 10 }}
      >
        <Ionicons name="chevron-back" size={28} color="#000" />
        <Text style={[style.b16, { fontSize: 18, color: '#000' }]}>Delivery Partner Registration</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 30, paddingBottom: 40, paddingTop: 20 }}>
        {/* Full Name */}
        <Text style={styleLabel}>Full Name</Text>
        <TextInput style={styleInput} value={fullName} onChangeText={setFullName} placeholder="Enter full name" />

        {/* Phone Number (Read-only) */}
        <Text style={styleLabel}>Phone Number</Text>
        <TextInput
          style={[styleInput, { backgroundColor: '#f5f5f5', color: '#888' }]}
          value={phoneNumber}
          editable={false}
          selectTextOnFocus={false}
        />

        {/* Email */}
        <Text style={styleLabel}>Email</Text>
        <TextInput style={styleInput} value={email} onChangeText={setEmail} placeholder="Enter email" keyboardType="email-address" />

        {/* Bank Details */}
        <Text style={styleLabel}>IFSC Code</Text>
        <TextInput style={styleInput} value={ifsc} onChangeText={setIFSC} placeholder="Enter IFSC Code" />
        <Text style={styleLabel}>Account Number</Text>
        <TextInput style={styleInput} value={accountNumber} onChangeText={setAccountNumber} placeholder="Enter Account Number" keyboardType="number-pad" />
        <Text style={styleLabel}>Account Holder Name</Text>
        <TextInput style={styleInput} value={holderName} onChangeText={setHolderName} placeholder="Enter Account Holder Name" />

        {/* Aadhar Upload */}
        <Text style={styleLabel}>Aadhar Upload (Front/Back)</Text>
        <UploadField image={aadharImage} onUpload={() => handleImagePicker(setAadharImage)} />

        {/* License Upload */}
        <Text style={styleLabel}>License Upload</Text>
        <UploadField image={licenseImage} onUpload={() => handleImagePicker(setLicenseImage)} />

        {/* Selfie Photo */}
        <Text style={styleLabel}>Selfie Photo (for ID display)</Text>
        <UploadField image={selfie} onUpload={() => handleImagePicker(setSelfie)} />

        {/* Submit */}
        <TouchableOpacity style={styleButton} onPress={handleSubmit}>
          <Text style={[style.b16, { color: '#fff', fontSize: 18 }]}>Submit</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// Label style
const styleLabel = {
  fontSize: 16,
  color: '#333',
  marginBottom: 10,
  fontWeight: '500',
};

// Input style
const styleInput = {
  borderWidth: 1,
  borderColor: '#ddd',
  borderRadius: 8,
  paddingHorizontal: 15,
  paddingVertical: 12,
  fontSize: 16,
  marginBottom: 20,
};

// Submit button style
const styleButton = {
  backgroundColor: Colors.primary1,
  borderRadius: 10,
  paddingVertical: 15,
  alignItems: 'center',
  justifyContent: 'center',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.2,
  shadowRadius: 5,
  elevation: 8,
};

// Reusable Image Upload Component
function UploadField({ image, onUpload }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 30 }}>
      {image ? (
        <Image source={{ uri: image }} style={{ width: 60, height: 60, borderRadius: 30 }} />
      ) : (
        <Ionicons name="image-outline" size={60} color="#999" />
      )}
      <TouchableOpacity
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          borderWidth: 1,
          borderColor: Colors.primary1,
          borderRadius: 20,
          paddingVertical: 8,
          paddingHorizontal: 15,
          marginLeft: 20,
        }}
        onPress={onUpload}
      >
        <FontAwesome5 name="camera" size={16} color={Colors.primary1} style={{ marginRight: 5 }} />
        <Text style={{ fontSize: 16, fontWeight: 'bold', color: Colors.primary1 }}>
          Upload
        </Text>
      </TouchableOpacity>
    </View>
  );
}
