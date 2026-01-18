import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { COLORS } from '@/constants/constants'
import { useRouter } from 'expo-router'

const MainHeader = ({ showBell = true }) => {
  const router = useRouter()
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 15,
        elevation: 10,
        marginBottom: 10,
        borderBottomColor: 'pink',
        backgroundColor: 'white',
        paddingHorizontal: 10,
      }}
    >
      <Text
        style={{
          fontSize: 24,
          fontWeight: 'bold',
          color: COLORS.primary,
        }}
      >
        IRIA
      </Text>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 20,
          paddingHorizontal: 10,
        }}
      >
        {/* <TouchableOpacity>
          <Image
            source={require('../assets/images/icons/mode.png')}
            style={{ height: 25, width: 25 }}
          />
        </TouchableOpacity> */}
        {showBell && (
          <TouchableOpacity
            onPress={() => {
              router.push('/notification')
            }}
          >
            <Image
              source={require('../assets/images/icons/bell.png')}
              style={{ height: 25, width: 25 }}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  )
}

export default MainHeader

const styles = StyleSheet.create({})
