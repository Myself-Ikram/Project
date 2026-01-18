import React from 'react';
import { View, Text } from 'react-native';
import { Feather } from '@expo/vector-icons';
import style from '../theme/style';

const Header = () => (
  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingBottom:10, paddingTop:30,  }}>
    <Text style={[style.btntxt,{ fontSize: 24,color:'black'  }]}>Local Loots</Text>
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Feather name="bell" size={24} color="black" style={{ marginRight: 16 }} />
      <View>
        <Feather name="shopping-cart" size={24} color="black" />
        <View style={{
          position: 'absolute', right: -8, top: -6,
          backgroundColor: '#d32f2f', borderRadius: 8,
          paddingHorizontal: 4, paddingVertical: 1,
        }}>
          <Text style={{ color: '#fff', fontSize: 10, fontWeight: 'bold' }}>9</Text>
        </View>
      </View>
    </View>
  </View>
);

export default Header;
