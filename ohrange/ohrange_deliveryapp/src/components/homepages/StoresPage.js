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
import { Colors } from '../theme/color';
import { MaterialCommunityIcons } from '@expo/vector-icons';
const categories = [
  { id: '1', name: 'Womens Closet', image: require('../../../assets/images/clothing.png') },
  { id: '2', name: 'Mens Wardrobe', image: require('../../../assets/images/clothing.png') },
  { id: '3', name: 'Books & Magazines', image: require('../../../assets/images/clothing.png') },
  { id: '4', name: 'Musical Instruments', image: require('../../../assets/images/clothing.png') },
];

const StoresPage = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView
      style={{
        // flex: 1,
        backgroundColor: '#fff',marginHorizontal:0, marginTop:10,
      }}
    >
  
    <View style={{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 10,
    }}>
    <Text style={[style.b16, { color: Colors.dark }]}>Shop by Stores</Text>
    <TouchableOpacity
        onPress={() => navigation.navigate('AllCategories')}
        style={{ flexDirection: 'row', alignItems: 'center' }}
    >
        {/* <Text style={[style.b14, { color: Colors.primary, marginRight: 4 }]}>See all</Text> */}
    <MaterialCommunityIcons name="chevron-right-circle" size={24} color={Colors.primary} />
    </TouchableOpacity>
    </View>

      {/* Categories Grid */}
      <ScrollView
        contentContainerStyle={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          marginHorizontal: 20,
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
              style={[style.b14, {
                fontSize: 14,
                textAlign: 'center',
              }]}
            >
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default StoresPage;
