import React from 'react';
import { View, Text, Image, TouchableOpacity, Dimensions } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import style from '../theme/style';
import { Colors } from '../theme/color';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;


const products = [
  {
    id: '1',
    brand: 'H&M',
    title: 'Blouse Besaty White Blue Beau',
    expiresOn: '01-06-2024',
    image: 'https://www.flaticon.com/free-icon/clothing_925072',
    tag: null,
  },
  {
    id: '2',
    brand: 'H&M',
    title: 'Zara Classic White Shirt - White - M',
    expiresOn: '01-06-2024',
    image: 'https://yourdomain.com/assets/images/product2.png',
    tag: 'Like New',
  },
  {
    id: '3',
    brand: 'Vrinda',
    title: 'Zara Classic Man Black Shirt',
    expiresOn: '01-06-2024',
    image: 'https://yourdomain.com/assets/images/product3.png',
    tag: 'Grade A',
  },
  {
    id: '4',
    brand: 'Barbara',
    title: 'Sleeveless Rock Black Marita',
    expiresOn: '01-06-2024',
    image: 'https://yourdomain.com/assets/images/product4.png',
    tag: 'Like New',
  },
];

const RecommendedProducts = () => (
  <View>
        <View style={{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 10,
    }}>
    <Text style={[style.b16, { color: Colors.dark }]}>Recommended for you</Text>
    <TouchableOpacity
        onPress={() => navigation.navigate('AllCategories')}
        style={{ flexDirection: 'row', alignItems: 'center' }}
    >
        {/* <Text style={[style.b14, { color: Colors.primary, marginRight: 4 }]}>See all</Text> */}
    <MaterialCommunityIcons name="chevron-right-circle" size={24} color={Colors.primary} />
    </TouchableOpacity>
    </View>
    <View style={{
      flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between',
      marginHorizontal: 16, marginTop: 10,
    }}>
      {products.map((item) => (
        <View key={item.id} style={{
          width: CARD_WIDTH, backgroundColor: '#fff',
          borderRadius: 14, marginBottom: 16, overflow: 'hidden',
          elevation: 2, shadowColor: '#000', shadowOpacity: 0.05,
          shadowRadius: 4, shadowOffset: { width: 0, height: 2 },
          position: 'relative',
        }}>
          <Image source={{ uri: item.image }} style={{ width: '100%', height: 120 }} />
          <View style={{ padding: 10 }}>
            <Text style={{ fontSize: 13, color: '#888', marginBottom: 2 }}>
              {item.brand}
              {/* {item.tag && (
                <Text style={{
                  backgroundColor: '#eee', color: '#d32f2f',
                  fontSize: 11, borderRadius: 6, paddingHorizontal: 6,
                  marginLeft: 6,
                }}>{item.tag}</Text>
              )} */}
            </Text>
            <Text style={{ fontSize: 15, fontWeight: 'bold', marginBottom: 4 }}>{item.title}</Text>
            <Text style={{ color: '#d32f2f', fontWeight: 'bold', fontSize: 14 }}>
              Expires on: {item.expiresOn}
            </Text>
          </View>
          <TouchableOpacity style={{
            position: 'absolute', top: 10, right: 10,
            backgroundColor: '#fff', borderRadius: 16, padding: 4, elevation: 2,
          }}>
            <MaterialIcons name="favorite-border" size={22} color="#aaa" />
          </TouchableOpacity>
        </View>
      ))}
    </View>
  </View>
);

export default RecommendedProducts;
