import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, SafeAreaView,
  StatusBar, ScrollView, Image, Platform, Alert
} from 'react-native';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import style from '../theme/style';
import { Colors } from '../theme/color';

export default function drivinglicenceupload({ navigation }) {
  const [dlImage, setDlImage] = useState(null);

  const handleUploadPhoto = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        alert('Permission to access media library is required!');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: false,
        quality: 1,
      });

      if (!result.canceled) {
        const uri = result.assets[0].uri;
        setDlImage(uri);
      }
    } catch (err) {
      console.log(err);
      alert('Something went wrong while picking the image.');
    }
  };


  const handleSubmit = () => {
    if (!dlImage) {
      Alert.alert('Upload Required', 'Please upload your driving license image.');
      return;
    }

    console.log('Submitted Driving License:', dlImage);
    Alert.alert('Success', 'Driving license submitted for verification!');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 15 : 0 }}>
        <TouchableOpacity style={{ marginBottom: 20 }} onPress={() => navigation.goBack?.()}>
          <Ionicons name="chevron-back" size={28} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 30, paddingBottom: 30 }}>
        <Text style={[style.btntxt, { fontSize: 24, color: '#000', marginBottom: 10 }]}>Driving Licence</Text>
        <Text style={[style.m16, { fontSize: 16, color: '#666', marginBottom: 30, lineHeight: 22 }]}>
          Upload a clear photo of your Driving Licence for verification.
        </Text>

        <View style={{
          borderWidth: 2,
          borderColor: '#ddd',
          borderStyle: 'dotted',
          borderRadius: 8,
          padding: 20,
          alignItems: 'center',
          marginBottom: 20,
        }}>
          <Text style={{ fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 15, lineHeight: 22 }}>
            Upload a clear image showing your Driving Licence number and name.
          </Text>

          {dlImage && (
            <Image source={{ uri: dlImage }} style={{ width: 220, height: 140, marginBottom: 10, borderRadius: 10 }} />
          )}

          <TouchableOpacity
            onPress={handleUploadPhoto}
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
          <Text style={[style.b16, { color: '#fff', fontSize: 18 }]}>Submit</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
