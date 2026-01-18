import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import catimg from '../../../assets/images/clothing.png';
import { useNavigation } from '@react-navigation/native';
import style from '../theme/style';
import { Colors } from '../theme/color';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const categories = [
  { name: "Men's Wardrobe", icon: 'https://www.flaticon.com/free-icon/clothing_925072' },
  { name: "Women's Closet", icon: 'https://yourdomain.com/assets/images/women.png' },
  { name: 'Books & Magazines', icon: 'https://yourdomain.com/assets/images/book.png' },
  { name: 'Gadgets & Gear', icon: 'https://yourdomain.com/assets/images/gadget.png' },
  { name: 'Books & Magazines', icon: 'https://yourdomain.com/assets/images/book.png' },
  { name: 'Gadgets & Gear', icon: 'https://yourdomain.com/assets/images/gadget.png' },
];

const CategoryList = () => {
  const navigation = useNavigation();
  return(
  <View style={{  backgroundColor: '#fff', }}>
     <View style={{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 10,
    }}>
    <Text style={[style.b16, { color: Colors.dark }]}>Shop by category</Text>
    <TouchableOpacity
        onPress={() => navigation.navigate('AllCategories')}
        style={{ flexDirection: 'row', alignItems: 'center' }}
    >
        {/* <Text style={[style.b14, { color: Colors.primary, marginRight: 4 }]}>See all</Text> */}
    <MaterialCommunityIcons name="chevron-right-circle" size={24} color={Colors.primary} />
    </TouchableOpacity>
    </View>

    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 12, marginLeft: 20 }}>
      {categories.map((cat, idx) => (
        <View key={idx} style={{ alignItems: 'center', marginRight: 24 }}>
          <View style={{
            backgroundColor: '#f3f3f3', borderRadius: 32, width: 64, height: 64,
            justifyContent: 'center', alignItems: 'center', marginBottom: 6,
          }}>
            <Image source={catimg} style={{ width: 40, height: 40, resizeMode: 'contain' }} />
          </View>
          <Text style={{ fontSize: 13, textAlign: 'center', width: 70 }}>{cat.name}</Text>
        </View>
      ))}
    </ScrollView>
  </View>
  )
}
export default CategoryList;
