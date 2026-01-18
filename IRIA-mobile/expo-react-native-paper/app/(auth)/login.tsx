import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
  Image,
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
import { Button } from 'react-native-paper'

const Login = () => {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [snackbarVisible, setSnackbarVisible] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState('')
  const [forgotModalVisible, setForgotModalVisible] = useState(false)
  const [forgotEmail, setForgotEmail] = useState('')
  const [userType, setUserType] = useState<'user' | 'mobileUser'>('user') // default to speakers/delegates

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
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-end',
            alignItems: 'center',
          }}
        >
          {/* Scan login icon/button */}
          <TouchableOpacity
            style={{ padding: 10 }}
            onPress={() => router.push('/scanlogin')}
          >
            <Ionicons name="qr-code-outline" size={24} color="#772a84" />
          </TouchableOpacity>
        </View>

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

      {/* User Type Toggle Buttons */}
      <View
        style={{
          flexDirection: 'row',
          marginHorizontal: 20,
          marginTop: 20,
        }}
      >
        <TouchableOpacity
          style={{
            flex: 1,
            backgroundColor: userType === 'mobileUser' ? '#fff' : 'transparent',
            borderWidth: 1,
            borderColor: 'white',
            borderTopLeftRadius: 8,
            borderBottomLeftRadius: 8,
            paddingVertical: 12,
            alignItems: 'center',
          }}
          onPress={() => setUserType('mobileUser')}
        >
          <Text
            style={{
              color: userType === 'mobileUser' ? '#772a84' : '#fff',
              fontWeight: 'bold',
            }}
          >
            User
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            flex: 1,
            backgroundColor: userType === 'user' ? '#fff' : 'transparent',
            borderWidth: 1,
            borderColor: 'white',
            borderTopRightRadius: 8,
            borderBottomRightRadius: 8,
            paddingVertical: 12,
            alignItems: 'center',
          }}
          onPress={() => setUserType('user')}
        >
          <Text
            style={{
              color: userType === 'user' ? '#772a84' : '#fff',
              fontWeight: 'bold',
            }}
          >
            Speaker/Delegate
          </Text>
        </TouchableOpacity>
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
                type: userType,
              },
            )
            console.log('r', response?.data)

            // Store auth tokens or user data here if needed
            await SecureStore.setItemAsync('token', 'true')
            await SecureStore.setItemAsync('userId', response.data?.user?._id)
            await SecureStore.setItemAsync('name', response.data?.user?.name)
            await SecureStore.setItemAsync('email', response.data?.user?.email)
            if (response?.data?.user?.profilePic) {
              await SecureStore.setItemAsync(
                'profilePic',
                response.data?.user?.profilePic,
              )
            }
            await SecureStore.setItemAsync(
              'number',
              response.data?.user?.phoneNumber,
            )
            await SecureStore.setItemAsync('type', userType)
            router.replace('/(tabs)')
          } catch (error: any) {
            console.log('res', error)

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

                {userType === 'mobileUser' && (
                  <Pressable onPress={() => setForgotModalVisible(true)}>
                    <Text
                      style={{
                        color: 'white',
                        textAlign: 'right',
                        marginTop: 15,
                        fontSize: FONT.para,
                      }}
                    >
                      Forgot Password?
                    </Text>
                  </Pressable>
                )}

                {/* Register Link Below */}
                {userType === 'mobileUser' && (
                  <Pressable
                    style={{ marginTop: 50 }}
                    onPress={() => router.push('/signup')}
                  >
                    <Text
                      style={{
                        color: 'white',
                        textAlign: 'center',
                        fontSize: FONT.para,
                      }}
                    >
                      Don't have an account? Register
                    </Text>
                  </Pressable>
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

export default Login
