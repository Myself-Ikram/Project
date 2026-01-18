import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import style from '../theme/style';

export default function PersonalDocumentsLayout({ navigation }) {
 const handleDocumentPress = (documentName) => {
  if (documentName === 'Aadhar Card') {
    navigation.navigate('aadharupload');
  } else if (documentName === 'PAN Card') {
    navigation.navigate('pancardupload');
  } else if (documentName === 'Driving License') {
    navigation.navigate('drivinglicenceupload');
  }
};


  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={{
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginTop: 30,
      }}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 20 }}>
          <Ionicons name="chevron-back" size={28} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 30, paddingBottom: 30 }}>
        <Text style={[style.btntxt,{
          fontSize: 24,
          color: '#000',
          marginBottom: 10,
        }]}>
          Personal documents
        </Text>

        <Text style={[style.m16,{
          fontSize: 14,
          color: '#666',
          marginBottom: 30,
          lineHeight: 22,
        }]}>
          Upload focused photos of below documents for faster verification
        </Text>

        {['Aadhar Card', 'PAN Card', 'Driving License'].map((doc, idx) => (
          <TouchableOpacity
            key={idx}
            onPress={() => handleDocumentPress(doc)}
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderWidth: 1,
              borderColor: '#ddd',
              borderRadius: 8,
              paddingHorizontal: 15,
              paddingVertical: 18,
              marginBottom: 15,
            }}>
            <Text style={[style.m16,{ fontSize: 18, color: '#333',  }]}>
              {doc}
            </Text>
            <Ionicons name="chevron-forward" size={24} color="#666" />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
