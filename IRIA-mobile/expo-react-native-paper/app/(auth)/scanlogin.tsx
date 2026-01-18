import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
  Modal,
  ActivityIndicator,
} from 'react-native'
import { useRouter } from 'expo-router'
import { Formik } from 'formik'
import * as Yup from 'yup'
import { Ionicons } from '@expo/vector-icons'
import { COLORS, FONT, SERVER } from '@/constants/constants'
import axios, { Axios } from 'axios'
import * as SecureStore from 'expo-secure-store'
import { Snackbar } from 'react-native-paper'

const ScanLogin = () => {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [snackbarVisible, setSnackbarVisible] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState('')
  const [forgotModalVisible, setForgotModalVisible] = useState(false)
  const [forgotEmail, setForgotEmail] = useState('')

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.primary }}>
      {/* Top curved white area */}
      <View
        style={{
          backgroundColor: 'white',
          borderBottomRightRadius: 120,
          paddingTop: 60,
          paddingHorizontal: 20,
          paddingBottom: 40,
        }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: 'bold',
            color: '#772a84',
            marginTop: 10,
            textAlign: 'center',
          }}
        >
          Welcome Back!
        </Text>
        <Text
          style={{
            fontSize: 16,
            color: '#772a84',
            marginTop: 4,
            textAlign: 'center',
          }}
        >
          Explore the App Now
        </Text>
      </View>

      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={Yup.object({
          email: Yup.string().email('Invalid email').required('Required'),
          password: Yup.string().required('Required'),
        })}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            const response = await axios.post(
              `${SERVER}/iria/mobile-user/login`,
              {
                email: values.email,
                password: values.password,
                type: 'scanner',
              },
            )
            console.log(response.data)

            // Store auth tokens or user data here if needed
            await SecureStore.setItemAsync('token', 'true')
            await SecureStore.setItemAsync('userId', response.data?.user?._id)
            await SecureStore.setItemAsync('name', response.data?.user?.name)
            await SecureStore.setItemAsync('email', response.data?.user?.email)
            await SecureStore.setItemAsync('type', 'scanner')

            router.replace('/(scantabs)')
          } catch (error: any) {
            console.log('res', error?.response?.data)

            setSnackbarMessage(
              error?.resposne?.data?.message ||
                'Login failed. Please check your credentials.',
            )
            setSnackbarVisible(true)
          } finally {
            setTimeout(() => {
              setSubmitting(false)
            }, 1000)
          }
        }}
      >
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          isSubmitting,
          values,
          errors,
          touched,
        }) => (
          <View
            style={{
              padding: 20,
              flex: 1,
              paddingBottom: 50,
              gap: 40,
              // marginTop: 30,
            }}
          >
            <View style={{ gap: 30, flex: 1 }}>
              {/* Email Input */}
              <View>
                <TextInput
                  placeholderTextColor="white"
                  placeholder="Enter Your Mail Id"
                  style={{
                    borderBottomWidth: 1,
                    borderBottomColor: 'white',
                    color: 'white',
                    paddingVertical: 8,
                  }}
                  onChangeText={handleChange('email')}
                  onBlur={handleBlur('email')}
                  value={values.email}
                />
                {touched.email && errors.email && (
                  <Text style={{ color: 'pink', marginTop: 4 }}>
                    {errors.email}
                  </Text>
                )}
              </View>

              {/* Password Input */}
              <View>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    borderBottomWidth: 1,
                    borderBottomColor: 'white',
                  }}
                >
                  <TextInput
                    placeholder="Password"
                    style={{
                      flex: 1,
                      paddingVertical: 8,
                      color: 'white',
                    }}
                    secureTextEntry={!showPassword}
                    placeholderTextColor="white"
                    onChangeText={handleChange('password')}
                    onBlur={handleBlur('password')}
                    value={values.password}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Ionicons
                      name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                      size={24}
                      color="white"
                    />
                  </TouchableOpacity>
                </View>
                {touched.password && errors.password && (
                  <Text style={{ color: 'pink', marginTop: 4 }}>
                    {errors.password}
                  </Text>
                )}
              </View>
            </View>
            {/* Login Button */}
            <TouchableOpacity
              //  @ts-ignore
              onPress={handleSubmit}
              disabled={isSubmitting}
              style={{
                backgroundColor: 'white',
                paddingVertical: 14,
                borderRadius: 8,
                alignItems: 'center',
                opacity: isSubmitting ? 0.7 : 1,
                flexDirection: 'row',
                justifyContent: 'center',
              }}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#000" />
              ) : (
                <Text
                  style={{ fontSize: 16, fontWeight: 'bold', color: '#000' }}
                >
                  Login
                </Text>
              )}
            </TouchableOpacity>
          </View>
        )}
      </Formik>
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        action={{
          label: 'Close',
          onPress: () => setSnackbarVisible(false),
        }}
        style={{ backgroundColor: 'white', marginBottom: 150, zIndex: 100 }}
      >
        {snackbarMessage}
      </Snackbar>
      <Modal
        transparent
        visible={forgotModalVisible}
        animationType="fade"
        onRequestClose={() => setForgotModalVisible(false)}
      >
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0,0.6)',
            paddingHorizontal: 20,
          }}
        >
          <View
            style={{
              backgroundColor: 'white',
              padding: 20,
              borderRadius: 10,
              width: '100%',
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: 'bold',
                color: '#772a84',
                marginBottom: 10,
              }}
            >
              Forgot Password
            </Text>
            <TextInput
              placeholder="Enter your registered email"
              style={{
                borderWidth: 1,
                borderColor: '#ccc',
                borderRadius: 5,
                padding: 10,
                marginBottom: 15,
              }}
              value={forgotEmail}
              onChangeText={setForgotEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-end',
                gap: 10,
              }}
            >
              <TouchableOpacity onPress={() => setForgotModalVisible(false)}>
                <Text style={{ color: '#772a84', fontWeight: 'bold' }}>
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={async () => {
                  setForgotModalVisible(false)
                  try {
                    const res = await axios.post(
                      `${SERVER}/iria/mobile-user/forgot-password`,
                      {
                        email: forgotEmail,
                      },
                    )
                    setSnackbarMessage(
                      res.data?.message || 'Password sent to your email.',
                    )
                    setSnackbarVisible(true)
                    setForgotEmail('')
                  } catch (err: any) {
                    console.log(err?.response?.data)

                    setSnackbarMessage(
                      err?.response?.data?.message ||
                        'Failed to send password. Please check email.',
                    )
                    setSnackbarVisible(true)
                  }
                }}
              >
                <Text style={{ color: '#772a84', fontWeight: 'bold' }}>
                  Submit
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  )
}

export default ScanLogin
