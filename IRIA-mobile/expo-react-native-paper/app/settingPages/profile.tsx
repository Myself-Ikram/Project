import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  ScrollView,
  ActivityIndicator,
} from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '@/components/header'
import { StatusBar } from 'expo-status-bar'
import { COLORS, SERVER, URL } from '@/constants/constants'
import { Feather } from '@expo/vector-icons'
import * as SecureStore from 'expo-secure-store'
import axios from 'axios'
import * as ImagePicker from 'expo-image-picker'
import { Menu, Divider, Provider, Snackbar } from 'react-native-paper'
const countries = [
  'India',
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'Germany',
  'France',
  'Brazil',
  'Japan',
  'China',
  'Russia',
  'South Africa',
  'New Zealand',
  'Italy',
  'Mexico',
  'Indonesia',
  'Pakistan',
  'Bangladesh',
  'Nepal',
  'Sri Lanka',
  'Spain',
  'Netherlands',
  'Afghanistan',
  'Albania',
  'Algeria',
  'Andorra',
  'Angola',
  'Antigua and Barbuda',
  'Argentina',
  'Armenia',
  'Austria',
  'Azerbaijan',
  'Bahamas',
  'Bahrain',
  'Barbados',
  'Belarus',
  'Belgium',
  'Belize',
  'Benin',
  'Bhutan',
  'Bolivia',
  'Bosnia and Herzegovina',
  'Botswana',
  'Brunei',
  'Bulgaria',
  'Burkina Faso',
  'Burundi',
  'Cabo Verde',
  'Cambodia',
  'Cameroon',
  'Central African Republic',
  'Chad',
  'Chile',
  'Colombia',
  'Comoros',
  'Congo (Brazzaville)',
  'Costa Rica',
  "Côte d'Ivoire",
  'Croatia',
  'Cuba',
  'Cyprus',
  'Czechia',
  'Democratic Republic of the Congo',
  'Denmark',
  'Djibouti',
  'Dominica',
  'Dominican Republic',
  'Ecuador',
  'Egypt',
  'El Salvador',
  'Equatorial Guinea',
  'Eritrea',
  'Estonia',
  'Eswatini',
  'Ethiopia',
  'Fiji',
  'Finland',
  'Gabon',
  'Gambia',
  'Georgia',
  'Ghana',
  'Greece',
  'Grenada',
  'Guatemala',
  'Guinea',
  'Guinea-Bissau',
  'Guyana',
  'Haiti',
  'Honduras',
  'Hungary',
  'Iceland',
  'Iran',
  'Iraq',
  'Ireland',
  'Israel',
  'Jamaica',
  'Jordan',
  'Kazakhstan',
  'Kenya',
  'Kiribati',
  'Kuwait',
  'Kyrgyzstan',
  'Laos',
  'Latvia',
  'Lebanon',
  'Lesotho',
  'Liberia',
  'Libya',
  'Liechtenstein',
  'Lithuania',
  'Luxembourg',
  'Madagascar',
  'Malawi',
  'Malaysia',
  'Maldives',
  'Mali',
  'Malta',
  'Marshall Islands',
  'Mauritania',
  'Mauritius',
  'Micronesia',
  'Moldova',
  'Monaco',
  'Mongolia',
  'Montenegro',
  'Morocco',
  'Mozambique',
  'Myanmar (Burma)',
  'Namibia',
  'Nauru',
  'Nicaragua',
  'Niger',
  'Nigeria',
  'North Korea',
  'North Macedonia',
  'Norway',
  'Oman',
  'Palau',
  'Panama',
  'Papua New Guinea',
  'Paraguay',
  'Peru',
  'Philippines',
  'Poland',
  'Portugal',
  'Qatar',
  'Romania',
  'Rwanda',
  'Saint Kitts and Nevis',
  'Saint Lucia',
  'Saint Vincent and the Grenadines',
  'Samoa',
  'San Marino',
  'Sao Tome and Principe',
  'Saudi Arabia',
  'Senegal',
  'Serbia',
  'Seychelles',
  'Sierra Leone',
  'Singapore',
  'Slovakia',
  'Slovenia',
  'Solomon Islands',
  'Somalia',
  'South Korea',
  'South Sudan',
  'Sudan',
  'Suriname',
  'Sweden',
  'Switzerland',
  'Syria',
  'Taiwan',
  'Tajikistan',
  'Tanzania',
  'Thailand',
  'Timor-Leste',
  'Togo',
  'Tonga',
  'Trinidad and Tobago',
  'Tunisia',
  'Turkey',
  'Turkmenistan',
  'Tuvalu',
  'Uganda',
  'Ukraine',
  'United Arab Emirates',
  'Uruguay',
  'Uzbekistan',
  'Vanuatu',
  'Vatican City',
  'Venezuela',
  'Vietnam',
  'Yemen',
  'Zambia',
  'Zimbabwe',
]

const Profile = () => {
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    gender: '',
    country: '',
    profilePic: '',
  })
  const [loading, setLoading] = useState(true)

  const [genderMenuVisible, setGenderMenuVisible] = useState(false)
  const [countryMenuVisible, setCountryMenuVisible] = useState(false)
  const [snackbarVisible, setSnackbarVisible] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState('')

  const fetchUserProfile = async () => {
    try {
      const userId = await SecureStore.getItemAsync('userId')
      if (!userId) return

      const res = await axios.get(`${SERVER}/iria/mobile-user/me/${userId}`)

      const user = res.data?.user || {}
      setUserData({
        name: user.name || '',
        email: user.email || '',
        phoneNumber: user.phoneNumber || '',
        gender: user.gender || '',
        country: user.country || '',
        profilePic: user.profilePic || '',
      })
    } catch (error) {
      console.error('Failed to fetch profile:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUserProfile()
  }, [])

  const handlePickImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (!permissionResult.granted) {
      alert('Permission to access gallery is required!')
      return
    }

    const pickerResult = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      base64: false,
    })

    if (!pickerResult.canceled) {
      setUserData((prev) => ({
        ...prev,
        profilePic: pickerResult.assets[0].uri,
      }))
    }
  }

  const validateEmail = (email: string) => {
    // Simple email regex
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const handleSubmit = async () => {
    // Input validation
    if (!userData.name.trim()) {
      setSnackbarMessage('Name is required')
      setSnackbarVisible(true)
      return
    }
    if (!userData.email.trim() || !validateEmail(userData.email)) {
      setSnackbarMessage('Please enter a valid email')
      setSnackbarVisible(true)
      return
    }
    if (!userData.phoneNumber.trim() || !/^\d+$/.test(userData.phoneNumber)) {
      setSnackbarMessage('Please enter a valid phone number')
      setSnackbarVisible(true)
      return
    }
    if (!userData.gender) {
      setSnackbarMessage('Please select gender')
      setSnackbarVisible(true)
      return
    }
    if (!userData.country) {
      setSnackbarMessage('Please select country')
      setSnackbarVisible(true)
      return
    }

    try {
      setLoading(true)
      const formData = new FormData()
      formData.append('name', userData.name)
      formData.append('email', userData.email)
      formData.append('phoneNumber', userData.phoneNumber)
      formData.append('gender', userData.gender)
      formData.append('country', userData.country)

      if (userData.profilePic && !userData.profilePic.startsWith('uploads')) {
        const uriParts = userData.profilePic.split('.')
        const fileType = uriParts[uriParts.length - 1]
        formData.append('profilePic', {
          uri: userData.profilePic,
          name: `profile.${fileType}`,
          type: `image/${fileType}`,
        } as any)
      }

      await axios.patch(`${SERVER}/iria/mobile-user/update-me`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      setSnackbarMessage('Profile updated successfully!')
      setSnackbarVisible(true)
      fetchUserProfile()
    } catch (error) {
      setSnackbarMessage('Failed to update profile')
      setSnackbarVisible(true)
      console.error('Failed to update profile:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Provider>
      <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
        <StatusBar backgroundColor={COLORS.primary} />
        <Header title="Profile" />

        <ScrollView style={{ flex: 1, backgroundColor: 'white' }}>
          <View
            style={{
              margin: 20,
              borderWidth: 1,
              borderColor: COLORS.primary,
              borderRadius: 15,
              paddingTop: 60,
              paddingBottom: 30,
              paddingHorizontal: 15,
              backgroundColor: 'white',
              // alignItems: 'center',
              marginTop: 120,
            }}
          >
            {/* Profile Image */}
            <View
              style={{
                position: 'absolute',
                top: -60,
                alignSelf: 'center',
                width: 120,
                height: 120,
                borderRadius: 60,
                borderWidth: 1,
                borderColor: '#7B1FA2',
                backgroundColor: '#fff',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {userData.profilePic ? (
                <Image
                  source={{
                    uri: userData?.profilePic?.startsWith('uploads')
                      ? `${URL}/${userData.profilePic}`
                      : userData.profilePic,
                  }}
                  style={{ width: '100%', height: '100%', borderRadius: 60 }}
                  resizeMode="cover"
                />
              ) : (
                <Feather name="user" size={50} color="#ccc" />
              )}
              <TouchableOpacity
                onPress={handlePickImage}
                style={{
                  position: 'absolute',
                  bottom: 0,
                  right: 15,
                  backgroundColor: '#fff',
                  borderColor: '#000',
                  borderWidth: 1,
                  borderRadius: 5,
                  padding: 2,
                }}
              >
                <Feather name="edit-2" size={12} color="#000" />
              </TouchableOpacity>
            </View>

            {loading ? (
              <ActivityIndicator
                size="large"
                color={COLORS.primary}
                style={{ marginTop: 30 }}
              />
            ) : (
              <>
                {/* Name */}
                <TextInput
                  placeholder="Name"
                  placeholderTextColor="#000"
                  value={userData.name}
                  onChangeText={(text) =>
                    setUserData((prev) => ({ ...prev, name: text }))
                  }
                  style={styles.input}
                />

                {/* Email */}
                <TextInput
                  placeholder="Email"
                  placeholderTextColor="#000"
                  value={userData.email}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  onChangeText={(text) =>
                    setUserData((prev) => ({ ...prev, email: text }))
                  }
                  style={[styles.input]}
                />

                {/* Phone */}
                <TextInput
                  placeholder="Phone Number"
                  placeholderTextColor="#000"
                  value={userData.phoneNumber}
                  keyboardType="numeric"
                  onChangeText={(text) =>
                    setUserData((prev) => ({
                      ...prev,
                      phoneNumber: text.replace(/[^0-9]/g, ''),
                    }))
                  }
                  style={[styles.input]}
                />

                {/* Gender Menu */}
                <Menu
                  visible={genderMenuVisible}
                  onDismiss={() => setGenderMenuVisible(false)}
                  anchor={
                    <TouchableOpacity
                      style={styles.input}
                      onPress={() => setGenderMenuVisible(true)}
                    >
                      <Text
                        style={{ color: userData.gender ? '#000' : '#999' }}
                      >
                        {userData.gender || 'Select Gender'}
                      </Text>
                    </TouchableOpacity>
                  }
                  // contentStyle={{ width: 'auto' }}
                >
                  {['Male', 'Female'].map((g) => (
                    <Menu.Item
                      key={g}
                      onPress={() => {
                        setUserData((prev) => ({ ...prev, gender: g }))
                        setGenderMenuVisible(false)
                      }}
                      title={g}
                    />
                  ))}
                </Menu>

                {/* Country Menu */}
                <Menu
                  style={{ marginTop: 100 }}
                  visible={countryMenuVisible}
                  onDismiss={() => setCountryMenuVisible(false)}
                  anchor={
                    <TouchableOpacity
                      style={styles.input}
                      onPress={() => setCountryMenuVisible(true)}
                    >
                      <Text
                        style={{ color: userData.country ? '#000' : '#999' }}
                      >
                        {userData.country || 'Select Country'}
                      </Text>
                    </TouchableOpacity>
                  }
                >
                  {countries.map((country) => (
                    <Menu.Item
                      // style={{ width: 300 }}
                      key={country}
                      onPress={() => {
                        setUserData((prev) => ({ ...prev, country }))
                        setCountryMenuVisible(false)
                      }}
                      title={country}
                    />
                  ))}
                </Menu>

                {/* Submit Button */}
                <TouchableOpacity
                  style={styles.submitBtn}
                  onPress={handleSubmit}
                >
                  <Text style={styles.submitText}>Submit</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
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
    </Provider>
  )
}

export default Profile

const styles = StyleSheet.create({
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 10,
    padding: 12,
    width: '100%',
    marginTop: 15,
  },
  submitBtn: {
    backgroundColor: '#7B1FA2',
    marginTop: 30,
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 20,
  },
  submitText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
})
