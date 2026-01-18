import {
  Button,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '@/components/header'
import { StatusBar } from 'expo-status-bar'
import { COLORS } from '@/constants/constants'
import QRCode from 'react-native-qrcode-svg'
import * as SecureStore from 'expo-secure-store'

const QrCode = () => {
  const [qrValue, setQRValue] = useState('')

  useEffect(() => {
    const fetchUserId = async () => {
      try {
        const userId = await SecureStore.getItemAsync('userId')
        if (userId) {
          setQRValue(userId)
          console.log('User ID for QR:', userId)
        } else {
          console.warn('No user_id found in SecureStore')
        }
      } catch (error) {
        console.error('Error reading user_id from SecureStore:', error)
      }
    }

    fetchUserId()
  }, [])

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <StatusBar backgroundColor={COLORS.primary} />
      <Header title="QR Code" />
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <View
          style={{
            marginTop: 30,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {qrValue ? (
            <QRCode
              value={qrValue}
              size={200}
              color="black"
              backgroundColor="white"
            />
          ) : (
            <Text style={{ color: '#aaa', marginTop: 20 }}>
              No QR available
            </Text>
          )}
        </View>
      </View>
    </SafeAreaView>
  )
}

export default QrCode

const styles = StyleSheet.create({})
