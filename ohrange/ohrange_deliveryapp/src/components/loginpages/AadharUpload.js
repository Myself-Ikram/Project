import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Image,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import style from '../theme/style';
import { Colors } from '../theme/color';

export default function AadharUpload({ navigation }) {
  const [frontImage, setFrontImage] = useState(null);
  const [backImage, setBackImage] = useState(null);

  // Open image picker for front/back side
  const handleUploadPhoto = async (side) => {
    try {
      // Ask for permissions
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        alert('Permission to access media library is required!');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: false,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        const uri = result.assets[0].uri;
        if (side === 'Front Side') {
          setFrontImage(uri);
        } else {
          setBackImage(uri);
        }
      }
    } catch (err) {
      console.log(err);
      alert('Something went wrong while picking the image.');
    }
  };

  const handleSubmit = () => {
    if (!frontImage || !backImage) {
      Alert.alert('Upload Required', 'Please upload both front and back images.');
      return;
    }

    console.log('Submitted Aadhar front:', frontImage);
    console.log('Submitted Aadhar back:', backImage);
    Alert.alert('Success', 'Aadhar card details submitted for verification!');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 15 : 0,
      }}>
        <TouchableOpacity style={{ marginBottom: 20 }} onPress={() => navigation.goBack?.()}>
          <Ionicons name="chevron-back" size={28} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 30, paddingBottom: 30 }}>
        <Text style={[style.btntxt,{
          fontSize: 24,
          color: '#000',
          marginBottom: 10,
        }]}>
          Aadhar card details
        </Text>

        <Text style={[style.m16,{
          fontSize: 16,
          color: '#666',
          marginBottom: 30,
          lineHeight: 22,
        }]}>
          Upload focused photo of your Aadhar Card for faster verification
        </Text>

        {/* FRONT SIDE UPLOAD */}
        <View style={{
          borderWidth: 2,
          borderColor: '#ddd',
          borderStyle: 'dotted',
          borderRadius: 8,
          padding: 20,
          alignItems: 'center',
          marginBottom: 20,
        }}>
          <Text style={{
            fontSize: 16,
            color: '#666',
            textAlign: 'center',
            marginBottom: 15,
            lineHeight: 22,
          }}>
            Front side photo of your Aadhar card with your clear name and photo
          </Text>

          {frontImage && (
            <Image source={{ uri: frontImage }} style={{
              width: 220,
              height: 140,
              marginBottom: 10,
              borderRadius: 10,
            }} />
          )}

          <TouchableOpacity
            onPress={() => handleUploadPhoto('Front Side')}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              borderWidth: 1,
              borderColor: '#007bff',
              borderRadius: 20,
              paddingVertical: 8,
              paddingHorizontal: 20,
            }}
          >
            <FontAwesome5 name="camera" size={16} color="#007bff" style={{ marginRight: 5 }} />
            <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#007bff' }}>Upload Photo</Text>
          </TouchableOpacity>
        </View>

        {/* BACK SIDE UPLOAD */}
        <View style={{
          borderWidth: 2,
          borderColor: '#ddd',
          borderStyle: 'dotted',
          borderRadius: 8,
          padding: 20,
          alignItems: 'center',
          marginBottom: 20,
        }}>
          <Text style={{
            fontSize: 16,
            color: '#666',
            textAlign: 'center',
            marginBottom: 15,
            lineHeight: 22,
          }}>
            Back side photo of your Aadhar card with your clear address
          </Text>

          {backImage && (
            <Image source={{ uri: backImage }} style={{
              width: 220,
              height: 140,
              marginBottom: 10,
              borderRadius: 10,
            }} />
          )}

          <TouchableOpacity
            onPress={() => handleUploadPhoto('Back Side')}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              borderWidth: 1,
              borderColor: '#007bff',
              borderRadius: 20,
              paddingVertical: 8,
              paddingHorizontal: 20,
            }}
          >
            <FontAwesome5 name="camera" size={16} color="#007bff" style={{ marginRight: 5 }} />
            <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#007bff' }}>Upload Photo</Text>
          </TouchableOpacity>
        </View>

        {/* SUBMIT BUTTON */}
        <TouchableOpacity
          onPress={handleSubmit}
          style={{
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
          }}
        >
          <Text style={[style.b16,{ color: '#fff', fontSize: 18, }]}>Submit</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
