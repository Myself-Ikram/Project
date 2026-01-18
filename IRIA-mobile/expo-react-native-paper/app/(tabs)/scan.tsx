import React, { useState } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ImageBackground,
} from 'react-native'
import { CameraView, useCameraPermissions } from 'expo-camera'
import { FONT, URL } from '@/constants/constants'
import * as SecureStore from 'expo-secure-store'
import { Snackbar } from 'react-native-paper'
import { useRouter } from 'expo-router'

const QRScanner = () => {
  const router = useRouter()

  const [permission, requestPermission] = useCameraPermissions()
  const [scanned, setScanned] = useState(false)
  const [snackVisible, setSnackVisible] = useState(false)
  const [snackMsg, setSnackMsg] = useState('')
  const [snackError, setSnackError] = useState(false)

  const serverUrl = `${URL}/api/admin/exhibitor-attendance`

  const showSnack = (message: string, isError = false) => {
    setSnackMsg(message)
    setSnackError(isError)
    setSnackVisible(true)
  }
  const handleScan = async ({ data }: { data: any }) => {
    if (scanned) return

    setScanned(true)

    try {
      const userId = await SecureStore.getItemAsync('userId')

      const res = await fetch(serverUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          exhibitorId: data,
        }),
      })

      const json = await res.json()

      if (res.ok) {
        showSnack(`Attendance marked!`)
      } else {
        showSnack(json?.error || 'Failed to mark attendance', true)
        console.error('Error:', json)
      }
    } catch (error) {
      console.error('Request failed:', error)
      showSnack('Network error. Try again.', true)
    }

    setTimeout(() => setScanned(false), 3000)
  }

  if (!permission || scanned) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#000',
        }}
      >
        <ActivityIndicator size="large" color="#fff" />
      </View>
    )
  }

  if (!permission.granted) {
    return (
      <ImageBackground
        source={require('../../assets/images/quiz/frame.png')}
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'white',
          padding: 20,
        }}
      >
        <Text
          style={{
            color: '#fff',
            fontSize: FONT.subHeading,
            textAlign: 'center',
            marginBottom: 20,
          }}
        >
          We need your permission to access the camera to scan QR codes.
        </Text>
        <TouchableOpacity
          onPress={requestPermission}
          style={{
            backgroundColor: '#00cc66',
            paddingVertical: 12,
            paddingHorizontal: 30,
            borderRadius: 8,
          }}
        >
          <Text style={{ color: 'white', fontSize: FONT.subHeading }}>
            Allow Camera
          </Text>
        </TouchableOpacity>
      </ImageBackground>
    )
  }

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        style={{ flex: 1 }}
        // facing={facing}
        barcodeScannerSettings={{
          barcodeTypes: [
            'qr',
            'ean13',
            'ean8',
            'upc_a',
            'upc_e',
            'code39',
            'code128',
          ],
        }}
        onBarcodeScanned={handleScan}
      >
        {/* Overlay for scan area */}
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <View
            style={{
              width: 250,
              height: 250,
              borderWidth: 2,
              borderColor: 'white',
              borderRadius: 10,
            }}
          />
        </View>
      </CameraView>
      <Snackbar
        visible={snackVisible}
        onDismiss={() => setSnackVisible(false)}
        duration={3000}
        style={{
          backgroundColor: snackError ? '#D32F2F' : '#388E3C',
          marginBottom: 100,
        }}
      >
        {snackMsg}
      </Snackbar>
    </View>
  )
}

export default QRScanner
