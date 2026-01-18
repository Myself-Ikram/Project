import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const FloatingSellButton = () => (
  <TouchableOpacity style={{
    position: 'absolute', right: 24, bottom: 40,
    backgroundColor: '#d32f2f', borderRadius: 24,
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 18, paddingVertical: 12,
  }}>
    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16, marginRight: 8 }}>Pincode</Text>
    <Ionicons name="add" size={22} color="#fff" />
  </TouchableOpacity>
);

export default FloatingSellButton;
