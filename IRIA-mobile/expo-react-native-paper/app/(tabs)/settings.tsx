import React, { useEffect, useState } from 'react'
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
import { Chip, Card, Button } from 'react-native-paper'
import { COLORS, FONT } from '../../constants/constants'
import { router, useRouter } from 'expo-router'
import MainHeader from '@/components/MainHeader'
import * as SecureStore from 'expo-secure-store'

const SettingsTab = () => {
  const [type, setType] = useState<string | null>(null)

  useEffect(() => {
    SecureStore.getItemAsync('type').then(setType)
  }, [])
  return (
    <View style={{ backgroundColor: 'white', flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 20,
        }}
      >
        <MainHeader />
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            // gap: 10,
            margin: 10,
            rowGap: 15,
            marginTop: 20,
          }}
        >
          {[
            { name: 'Profile', route: '/settingPages/profile' },
            { name: 'Downloads', route: '/settingPages/downloads' },
            { name: 'Quick Links', route: '/settingPages/quick' },
            { name: 'Contact Us', route: '/settingPages/contact' },
            { name: 'My QR Code', route: '/settingPages/myscanner' },

            { name: 'Log Out', route: 'NA' },
          ]
            ?.filter((item) => !(type === 'user' && item.name === 'Profile'))
            ?.filter((item) => !(type !== 'user' && item.name === 'My QR Code'))
            ?.map((card, index) => (
              <Card1 key={index} item={card} index={index} />
            ))}
        </View>
      </ScrollView>
    </View>
  )
}

export default SettingsTab

const Card1 = ({
  item,
  index,
}: {
  item: { name: string; route: string }
  index: number
}) => {
  return (
    <TouchableOpacity
      style={{
        width: '100%',
        borderRadius: 10,
        borderColor: COLORS.primary,
        borderWidth: 1,
        // marginHorizontal: 10,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        height: 50,
      }}
      onPress={async () => {
        // @ts-ignore
        if (item.route === 'NA') {
          await SecureStore.deleteItemAsync('token')
          await SecureStore.deleteItemAsync('userId')
          await SecureStore.deleteItemAsync('name')
          await SecureStore.deleteItemAsync('email')
          await SecureStore.deleteItemAsync('number')
          router.replace('/intro')
          return
        }
        // @ts-ignore
        router.push(item.route)
      }}
    >
      <Text style={{ fontSize: FONT.subHeading, fontWeight: 'bold', flex: 1 }}>
        {item.name}
      </Text>
      <Image
        style={{ height: 30, width: 30 }}
        source={require('../../assets/images/icons/arrow.png')}
      />
    </TouchableOpacity>
  )
}
