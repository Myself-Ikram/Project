import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import style from '../theme/style';

const categories = [
  { id: '1', name: 'Womens Closet', image: require('../../../assets/images/clothing.png') },
  { id: '2', name: 'Mens Wardrobe', image: require('../../../assets/images/clothing.png') },
  { id: '3', name: 'Books & Magazines', image: require('../../../assets/images/clothing.png') },
  { id: '4', name: 'Musical Instruments', image: require('../../../assets/images/clothing.png') },
  { id: '5', name: 'Beauty & Wellness', image: require('../../../assets/images/clothing.png') },
  { id: '6', name: 'Gadgets & Gear', image: require('../../../assets/images/clothing.png') },
  { id: '7', name: 'Accessories', image: require('../../../assets/images/clothing.png') },
  { id: '8', name: 'Books & Magazines', image: require('../../../assets/images/clothing.png') },
];

const AllCategoriesScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
      }}
    >
      {/* Header */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 15,
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: '#eee',
          backgroundColor: '#fff',
        }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={[style.b16,{ fontSize: 18, color: '#000' }]}>All Categories</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => console.log('Notifications pressed')}>
            <Icon name="bell-outline" size={24} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => console.log('Cart pressed')}>
            <Icon name="cart-outline" size={24} color="#000" style={{ marginLeft: 15 }} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#f0f0f0',
          borderRadius: 10,
          marginHorizontal: 15,
          marginVertical: 10,
          paddingHorizontal: 10,
        }}
      >
        <Icon name="magnify" size={20} color="#888" style={{ marginRight: 10 }} />
        <TextInput
          style={{
            flex: 1,
            height: 40,
            fontSize: 16,
            color: '#333',
          }}
          placeholder="Search for products, brands, or categories..."
          placeholderTextColor="#888"
        />
      </View>

      {/* Categories Grid */}
      <ScrollView
        contentContainerStyle={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          paddingHorizontal: 10,
          paddingVertical: 5,
        }}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={{
              width: '48%',
              backgroundColor: '#f9f9f9',
              borderRadius: 15,
              padding: 15,
              alignItems: 'center',
              marginBottom: 15,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.05,
              shadowRadius: 2,
              elevation: 1,
            }}
            onPress={() => console.log(`${category.name} pressed`)}
          >
            <Image
              source={category.image}
              style={{
                width: 80,
                height: 80,
                resizeMode: 'contain',
                marginBottom: 10,
              }}
            />
            <Text
              style={{
                fontSize: 14,
                fontWeight: '600',
                color: '#333',
                textAlign: 'center',
              }}
            >
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default AllCategoriesScreen;
