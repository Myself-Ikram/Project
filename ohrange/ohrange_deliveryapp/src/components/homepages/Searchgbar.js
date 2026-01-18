import React from 'react';
import { View, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SearchBar = () => (
  <View style={{
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#f3f3f3', marginHorizontal: 20,
    borderRadius: 12, paddingHorizontal: 12, height: 44,paddingVertical: 0, marginTop: 5, marginBottom: 10, borderWidth: 1, borderColor: '#ddd',
  }}>
    <Ionicons name="search" size={20} color="#aaa" style={{ marginRight: 8 }} />
    <TextInput
      placeholder="Search for products, brands, or categories..."
      style={{ flex: 1 }}
      placeholderTextColor="#aaa"
    />
  </View>
);

export default SearchBar;
