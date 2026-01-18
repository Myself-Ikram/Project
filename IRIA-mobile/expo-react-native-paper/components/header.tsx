import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { COLORS, FONT } from '@/constants/constants'

const Header = ({ title }: { title: string }) => {
  const router = useRouter()
  return (
    <View
      style={{
        backgroundColor: COLORS.primary,
        flexDirection: 'row',
        // alignItems: 'center',
        paddingHorizontal: 20,
        // justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <TouchableOpacity
        onPress={() => {
          router.back()
        }}
      >
        <Image
          style={{ height: 20, width: 20 }}
          source={require('../assets/images/icons/arrow-white.png')}
        />
      </TouchableOpacity>
      <Text
        style={{ color: 'white', fontSize: FONT.subHeading, padding: 10 }}
        numberOfLines={1}
      >
        {title}
      </Text>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({})
