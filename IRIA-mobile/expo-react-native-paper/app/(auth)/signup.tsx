import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native'
import { useRouter } from 'expo-router'
import { Formik } from 'formik'
import * as Yup from 'yup'
import { Ionicons } from '@expo/vector-icons'
import axios from 'axios'
import { COLORS, SERVER } from '@/constants/constants'
import { Snackbar } from 'react-native-paper'

const Signup = () => {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [snackbarVisible, setSnackbarVisible] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState('')

  const signupValidationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    mobile: Yup.string()
      .matches(/^\d{10}$/, 'Mobile number must be 10 digits')
      .required('Mobile number is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    password: Yup.string().required('Password is required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password')], 'Passwords must match')
      .required('Confirm password is required'),
  })

  const handleSignup = async (
    values: any,
    { setSubmitting }: { setSubmitting: any },
  ) => {
    try {
      const body = {
        name: values.name,
        phoneNumber: values.mobile,
        email: values.email,
        password: values.password,
      }
      const res = await axios.post(`${SERVER}/iria/mobile-user/signup`, body)

      // Show success snackbar message
      setSnackbarMessage(res.data?.message || 'Signup successful!')
      setSnackbarVisible(true)

      // Redirect after a short delay so user can see the snackbar
      setTimeout(() => {
        router.replace('/login')
      }, 2000)
    } catch (error: any) {
      console.log(error?.response?.data)

      const errMsg =
        error?.response?.data?.message || 'Signup failed. Please try again.'
      setSnackbarMessage(errMsg)
      setSnackbarVisible(true)
    } finally {
      setTimeout(() => {
        setSubmitting(false)
      }, 1000)
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.primary }}>
      {/* Header */}
      <View
        style={{
          backgroundColor: 'white',
          borderBottomRightRadius: 120,
          paddingTop: 60,
          paddingHorizontal: 20,
          paddingBottom: 40,
        }}
      >
        <TouchableOpacity style={{ padding: 10 }} onPress={() => router.back()}>
          <Image
            style={{ height: 15, width: 15 }}
            source={require('../../assets/images/icons/arrow-black.png')}
          />
        </TouchableOpacity>
        <Text
          style={{
            fontSize: 28,
            fontWeight: 'bold',
            color: COLORS.primary,
            // marginTop: 10,
            textAlign: 'center',
          }}
        >
          Create account.
        </Text>
      </View>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
      >
        <ScrollView
          contentContainerStyle={{
            // padding: 20,
            flexGrow: 1,
            justifyContent: 'space-between',
            paddingBottom: 30,
            gap: 40,
            marginTop: 30,
          }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Formik Form */}
          <Formik
            initialValues={{
              name: '',
              mobile: '',
              email: '',
              password: '',
              confirmPassword: '',
            }}
            validationSchema={signupValidationSchema}
            onSubmit={handleSignup}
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
                  marginTop: 30,
                }}
              >
                <View style={{ gap: 30, flex: 1 }}>
                  {/* Name */}
                  <View>
                    <TextInput
                      placeholder="Enter Your Name"
                      style={{
                        borderBottomWidth: 1,
                        borderBottomColor: 'white',
                        color: 'white',
                        paddingVertical: 8,
                      }}
                      placeholderTextColor="white"
                      onChangeText={handleChange('name')}
                      onBlur={handleBlur('name')}
                      value={values.name}
                    />
                    {touched.name && errors.name && (
                      <Text style={{ color: 'pink', marginTop: 4 }}>
                        {errors.name}
                      </Text>
                    )}
                  </View>

                  {/* Mobile */}
                  <View>
                    <TextInput
                      style={{
                        borderBottomWidth: 1,
                        borderBottomColor: 'white',
                        color: 'white',
                        paddingVertical: 8,
                      }}
                      maxLength={10}
                      placeholder="Mobile Number"
                      keyboardType="phone-pad"
                      placeholderTextColor="white"
                      onChangeText={handleChange('mobile')}
                      onBlur={handleBlur('mobile')}
                      value={values.mobile}
                    />
                    {touched.mobile && errors.mobile && (
                      <Text style={{ color: 'pink', marginTop: 4 }}>
                        {errors.mobile}
                      </Text>
                    )}
                  </View>

                  {/* Email */}
                  <View>
                    <TextInput
                      style={{
                        borderBottomWidth: 1,
                        borderBottomColor: 'white',
                        color: 'white',
                        paddingVertical: 8,
                      }}
                      placeholder="Enter Your Mail Id"
                      placeholderTextColor="white"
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

                  {/* Password */}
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
                        style={{ flex: 1, color: 'white', paddingVertical: 8 }}
                        secureTextEntry={!showPassword}
                        placeholderTextColor="white"
                        placeholder="Password"
                        onChangeText={handleChange('password')}
                        onBlur={handleBlur('password')}
                        value={values.password}
                      />
                      <TouchableOpacity
                        onPress={() => setShowPassword(!showPassword)}
                      >
                        <Ionicons
                          name={
                            showPassword ? 'eye-off-outline' : 'eye-outline'
                          }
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

                  {/* Confirm Password */}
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
                        style={{ flex: 1, color: 'white', paddingVertical: 8 }}
                        secureTextEntry={!showConfirmPassword}
                        placeholderTextColor="white"
                        placeholder="Confirm Password"
                        onChangeText={handleChange('confirmPassword')}
                        onBlur={handleBlur('confirmPassword')}
                        value={values.confirmPassword}
                      />
                      <TouchableOpacity
                        onPress={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                      >
                        <Ionicons
                          name={
                            showConfirmPassword
                              ? 'eye-off-outline'
                              : 'eye-outline'
                          }
                          size={24}
                          color="white"
                        />
                      </TouchableOpacity>
                    </View>
                    {touched.confirmPassword && errors.confirmPassword && (
                      <Text style={{ color: 'pink', marginTop: 4 }}>
                        {errors.confirmPassword}
                      </Text>
                    )}
                  </View>
                </View>

                {/* Sign Up Button */}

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
                      style={{
                        fontSize: 16,
                        fontWeight: 'bold',
                        color: '#000',
                      }}
                    >
                      Sign Up
                    </Text>
                  )}
                </TouchableOpacity>
              </View>
            )}
          </Formik>
        </ScrollView>
      </KeyboardAvoidingView>
      {/* Snackbar */}
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        action={{
          label: 'Close',
          onPress: () => setSnackbarVisible(false),
        }}
        style={{ backgroundColor: 'white', marginBottom: 150 }}
      >
        {snackbarMessage}
      </Snackbar>
    </View>
  )
}

export default Signup
