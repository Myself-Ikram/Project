import React, { useEffect, useState } from 'react'
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '@/components/header'
import { StatusBar } from 'expo-status-bar'
import { COLORS, FONT, SERVER } from '@/constants/constants'
import axios from 'axios'
import { Snackbar } from 'react-native-paper'
import * as SecureStore from 'expo-secure-store'

const Contact = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [number, setNumber] = useState('')
  const [message, setMessage] = useState('')
  const [snackbarVisible, setSnackbarVisible] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState('')

  useEffect(() => {
    ;(async () => {
      await SecureStore.getItemAsync('name').then((data) => setName(data || ''))
      await SecureStore.getItemAsync('email').then((data) =>
        setEmail(data || ''),
      )
      await SecureStore.getItemAsync('number').then((data) =>
        setNumber(data || ''),
      )
    })()
  }, [])

  const handleSubmit = async () => {
    if (!name || !email || !number || !message) {
      setSnackbarMessage('Please fill all fields')
      setSnackbarVisible(true)
      return
    }
    try {
      await axios.post(`${SERVER}/admin/contactus`, {
        name,
        email,
        number,
        message,
      })
      setSnackbarMessage('Message sent successfully!')
      setSnackbarVisible(true)
      setName('')
      setEmail('')
      setNumber('')
      setMessage('')
    } catch (error) {
      console.log(error)

      setSnackbarMessage('Failed to send message')
      setSnackbarVisible(true)
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <StatusBar backgroundColor={COLORS.primary} />
      <Header title="Contact Us" />

      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20 }}>
        <View style={styles.infoBlock}>
          <Text style={styles.boldText}>IRIA Conference Secretariat</Text>
          <Text style={styles.normalText}>Dr. P Krishna Mohan</Text>
          <Text style={[styles.normalText]}>
            IRIA HOUSE, 101, First Floor, 8-2-675/1/A
          </Text>
          <Text style={[styles.normalText]}>Email: iriahyd2026@gmail.com</Text>
          <Text style={[styles.normalText]}>Number: +91 8008056363</Text>
        </View>

        <TextInput
          placeholder="Name"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />
        <TextInput
          placeholder="Email"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          placeholder="Phone Number"
          style={styles.input}
          value={number}
          onChangeText={setNumber}
          keyboardType="phone-pad"
        />
        <TextInput
          placeholder="Write Message"
          style={[styles.input, styles.messageInput]}
          multiline
          numberOfLines={6}
          value={message}
          onChangeText={setMessage}
        />
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>Submit</Text>
        </TouchableOpacity>
      </ScrollView>
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        action={{
          label: 'Close',
          onPress: () => setSnackbarVisible(false),
        }}
        style={{ backgroundColor: 'white', marginBottom: 50, zIndex: 100 }}
      >
        {snackbarMessage}
      </Snackbar>
    </SafeAreaView>
  )
}

export default Contact

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
  },
  infoBlock: {
    marginBottom: 20,
  },
  boldText: {
    fontSize: FONT.subHeading,
    fontWeight: '700',
    color: '#000',
  },
  normalText: {
    fontSize: 16,
    color: '#000',
    marginTop: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    // backgroundColor: '#fff8f9',
    fontSize: 16,
  },
  messageInput: {
    height: 150,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    marginVertical: 50,
    // margin: 20,
  },
  submitText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
})
