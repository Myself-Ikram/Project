import React from 'react'
import {
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
  Linking,
} from 'react-native'
import { Feather, MaterialCommunityIcons, Ionicons } from '@expo/vector-icons'
import { COLORS, FONT, SERVER, URL } from '@/constants/constants'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import * as Clipboard from 'expo-clipboard'
import { ToastAndroid, Platform, Alert } from 'react-native'
import { Card, Snackbar } from 'react-native-paper'
import { useLocalSearchParams } from 'expo-router'

export default function ProfileScreen() {
  const params = useLocalSearchParams()
  const item = params.item ? JSON.parse(params.item as string) : null
  console.log(item)

  const router = useRouter()
  const [snackbarVisible, setSnackbarVisible] = React.useState(false)
  const [snackbarMessage, setSnackbarMessage] = React.useState('')

  const handleMail = () => {
    if (item?.email) {
      Linking.openURL(`mailto:${item.email}`)
    }
  }

  const handleCall = () => {
    if (item?.phoneNumber) {
      Linking.openURL(`tel:${item.phoneNumber}`)
    }
  }

  const handleWhatsApp = () => {
    if (item?.phoneNumber) {
      const phone = item.phoneNumber.replace(/[^0-9]/g, '')
      Linking.openURL(`https://wa.me/${phone}`)
    }
  }

  const handleBellPress = () => {
    setSnackbarMessage(
      'Once all paper and posters are finalised, this will set alert of that particular event 15 mins before',
    )
    setSnackbarVisible(true)
  }

  const renderCard = (item: any, idx: number, isPoster = false) => (
    <Card
      key={idx}
      style={{
        marginBottom: 15,
        elevation: 2,
        backgroundColor: 'white',
        borderRadius: 12,
        shadowColor: COLORS.primary,
      }}
    >
      <Card.Content>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 5,
          }}
        >
          <Text
            style={{
              fontWeight: '600',
              color: COLORS.primary,
              fontSize: 13, // smaller category
              marginRight: 10,
              flex: 1,
            }}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {item?.categoryName}
          </Text>
          {!isPoster && (
            <TouchableOpacity onPress={handleBellPress}>
              <Feather
                name="bell"
                size={18}
                color={COLORS.primary}
                style={{ marginLeft: 'auto' }}
              />
            </TouchableOpacity>
          )}
        </View>
        <Text
          style={{
            fontSize: 13,
            color: '#444',
            marginBottom: 5,
          }}
          numberOfLines={3}
          ellipsizeMode="tail"
        >
          {item?.title}
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginRight: 15,
            }}
          >
            <Feather name="map-pin" size={15} color={COLORS.primary} />
            <Text style={{ marginLeft: 5, color: '#555', fontSize: 13 }}>
              Hall {item?.hallNo}
            </Text>
          </View>
          {isPoster ? (
            <>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginRight: 15,
                }}
              >
                <MaterialCommunityIcons
                  name="television-classic"
                  size={15}
                  color={COLORS.primary}
                />
                <Text style={{ marginLeft: 5, color: '#555', fontSize: 13 }}>
                  {item?.screenNo}
                </Text>
              </View>
            </>
          ) : (
            <>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginRight: 15,
                }}
              >
                <Feather name="calendar" size={15} color={COLORS.primary} />
                <Text style={{ marginLeft: 5, color: '#555', fontSize: 13 }}>
                  {item.day}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginRight: 15,
                }}
              >
                <Feather name="clock" size={15} color={COLORS.primary} />
                <Text style={{ marginLeft: 5, color: '#555', fontSize: 13 }}>
                  {item.startTime}
                </Text>
              </View>
            </>
          )}
        </View>
      </Card.Content>
    </Card>
  )

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
        {/* Header */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: COLORS.primary,
            paddingVertical: 10,
            paddingHorizontal: 20,
          }}
        >
          <TouchableOpacity onPress={() => router.back()}>
            <Image
              style={{ height: 20, width: 20 }}
              source={require('../assets/images/icons/arrow-white.png')}
            />
          </TouchableOpacity>
          <Text
            style={{
              color: 'white',
              fontWeight: 'bold',
              flex: 1,
              marginLeft: 10,
            }}
          >
            {item?.userName}
          </Text>
        </View>

        {/* Profile Info */}
        <View
          style={{
            alignItems: 'center',
            paddingVertical: 20,
            backgroundColor: COLORS.primary,
            paddingBottom: 30,
            borderBottomRightRadius: 50,
            borderBottomLeftRadius: 50,
          }}
        >
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              height: 200,
              width: 200,
              borderRadius: 100,
              borderWidth: 1,
              borderColor: '#8c3c97',
            }}
          >
            <ImageBackground
              style={{
                height: 175,
                width: 175,
                justifyContent: 'center',
                alignItems: 'center',
              }}
              source={require('../assets/images/pro-frame.png')}
            >
              {item?.profilePic && item.profilePic.trim() !== '' ? (
                <Image
                  source={{
                    uri: `${URL}/${item.profilePic}`,
                  }}
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: 45,
                  }}
                />
              ) : (
                <View
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: 45,
                    backgroundColor: '#e0e0e0',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <Text
                    style={{
                      fontSize: 40,
                      color: COLORS.primary,
                      fontWeight: 'bold',
                    }}
                  >
                    {item?.userName?.charAt(0)?.toUpperCase() || 'U'}
                  </Text>
                </View>
              )}
            </ImageBackground>
          </View>
          <Text
            style={{
              fontSize: FONT.subHeading,
              fontWeight: 'bold',
              color: 'white',
              marginBottom: 15,
              marginTop: 15,
            }}
          >
            {item?.userName}
          </Text>
          <View
            style={{
              flexDirection: 'row',
              marginTop: 10,
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                width: '50%',
                justifyContent: 'space-around',
                borderEndColor: 'white',
                borderEndWidth: 2,
              }}
            >
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  borderRadius: 40,
                  padding: 10,
                  marginHorizontal: 5,
                  width: 50,
                  height: 50,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
                onPress={handleMail}
              >
                <MaterialCommunityIcons
                  name="email-outline"
                  size={30}
                  color="#673AB7"
                />
              </TouchableOpacity>
              {/* <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  borderRadius: 40,
                  padding: 10,
                  marginHorizontal: 5,
                  width: 50,
                  height: 50,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
                onPress={handleCall}
              >
                <Feather name="phone" size={30} color="#673AB7" />
              </TouchableOpacity> */}
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-around',
                width: '50%',
              }}
            >
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  borderRadius: 40,
                  padding: 10,
                  marginHorizontal: 5,
                  width: 50,
                  height: 50,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
                onPress={handleWhatsApp}
              >
                <MaterialCommunityIcons
                  name="whatsapp"
                  size={30}
                  color="#25D366"
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  borderRadius: 40,
                  padding: 10,
                  marginHorizontal: 5,
                  width: 50,
                  height: 50,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
                onPress={() =>
                  Alert.alert('Coming Soon', 'Chat feature coming soon!')
                }
              >
                <MaterialCommunityIcons name="chat" size={30} color="blue" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
        {/* Paper Section */}
        {item?.abstracts?.length > 0 && (
          <View style={{ paddingHorizontal: 20, paddingTop: 25 }}>
            <Text
              style={{
                fontSize: FONT.heading,
                fontWeight: 'bold',
                color: COLORS.primary,
                marginBottom: 10,
              }}
            >
              Paper
            </Text>
            {/* @ts-ignore */}
            {item?.abstracts.map((item, idx) => renderCard(item, idx, false))}
          </View>
        )}
        {/* Poster Section */}
        {item?.posters?.length > 0 && (
          <View style={{ paddingHorizontal: 20, paddingTop: 25 }}>
            <Text
              style={{
                fontSize: FONT.heading,
                fontWeight: 'bold',
                color: COLORS.primary,
                marginBottom: 10,
              }}
            >
              Poster
            </Text>
            {/* @ts-ignore */}
            {item?.poster?.map((item, idx) => renderCard(item, idx, true))}
          </View>
        )}

        {/* Social Media Links */}
        <View
          style={{
            paddingHorizontal: 20,
            paddingVertical: 15,
            borderBottomWidth: 1,
            borderBottomColor: '#f2f2f2',
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: COLORS.primary,
              marginBottom: 10,
            }}
          >
            Social Media Links
          </Text>

          {/* {[
            {
              name: 'Facebook',
              icon: 'facebook',
              color: '#3b5998',
              url: 'https://www.facebook.com/helpook',
            },
            {
              name: 'Instagram',
              icon: 'instagram',
              color: '#E1306C',
              url: 'https://www.instagram.com/helpook',
            },
            {
              name: 'Linked in',
              icon: 'linkedin',
              color: '#0077B5',
              url: 'https://www.linkedin.com/helpook',
            },
          ].map((item, idx) => (
            <View
              key={idx}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 10,
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 15,
                }}
              >
                <MaterialCommunityIcons
                  // @ts-ignore
                  name={item.icon}
                  size={30}
                  color={item.color}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontWeight: 'bold',
                    fontSize: 16,
                    color: COLORS.primary,
                  }}
                >
                  {item.name}
                </Text>
                <Text style={{ fontSize: 12, color: 'gray' }}>{item.url}</Text>
              </View>
              <TouchableOpacity
                style={{ padding: 10 }}
                onPress={() => {
                  Clipboard.setStringAsync(item.url)
                  if (Platform.OS === 'android') {
                    ToastAndroid.show(
                      'Copied to clipboard!',
                      ToastAndroid.SHORT,
                    )
                  } else {
                    Alert.alert('Copied to clipboard!')
                  }
                }}
              >
                <Feather name="copy" size={20} color="gray" />
              </TouchableOpacity>
            </View>
          ))} */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 10,
            }}
          >
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 15,
              }}
            >
              <MaterialCommunityIcons
                // @ts-ignore
                name={'facebook'}
                size={30}
                color={'#3b5998'}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 16,
                  color: COLORS.primary,
                }}
              >
                Facebook
              </Text>
              <Text style={{ fontSize: 12, color: 'gray' }}>
                {item?.facebookLink || 'NA'}
              </Text>
            </View>
            {item?.facebookLink && (
              <TouchableOpacity
                style={{ padding: 10 }}
                onPress={() => {
                  Clipboard.setStringAsync(item?.facebookLink)
                  if (Platform.OS === 'android') {
                    ToastAndroid.show(
                      'Copied to clipboard!',
                      ToastAndroid.SHORT,
                    )
                  } else {
                    Alert.alert('Copied to clipboard!')
                  }
                }}
              >
                <Feather name="copy" size={20} color="gray" />
              </TouchableOpacity>
            )}
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 10,
            }}
          >
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 15,
              }}
            >
              <MaterialCommunityIcons
                // @ts-ignore
                name={'instagram'}
                size={30}
                color={'#E1306C'}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 16,
                  color: COLORS.primary,
                }}
              >
                Instagram
              </Text>
              <Text style={{ fontSize: 12, color: 'gray' }}>
                {item?.instagramLink || 'NA'}
              </Text>
            </View>
            {item?.instagramLink && (
              <TouchableOpacity
                style={{ padding: 10 }}
                onPress={() => {
                  Clipboard.setStringAsync(item?.instagramLink)
                  if (Platform.OS === 'android') {
                    ToastAndroid.show(
                      'Copied to clipboard!',
                      ToastAndroid.SHORT,
                    )
                  } else {
                    Alert.alert('Copied to clipboard!')
                  }
                }}
              >
                <Feather name="copy" size={20} color="gray" />
              </TouchableOpacity>
            )}
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 10,
            }}
          >
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 15,
              }}
            >
              <MaterialCommunityIcons
                name={'linkedin'}
                size={30}
                color={'#0077B5'}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 16,
                  color: COLORS.primary,
                }}
              >
                LinkedIn
              </Text>
              <Text style={{ fontSize: 12, color: 'gray' }}>
                {item?.linkedinLink || 'NA'}
              </Text>
            </View>
            {item?.linkedinLink && (
              <TouchableOpacity
                style={{ padding: 10 }}
                onPress={() => {
                  Clipboard.setStringAsync(item?.linkedinLink)
                  if (Platform.OS === 'android') {
                    ToastAndroid.show(
                      'Copied to clipboard!',
                      ToastAndroid.SHORT,
                    )
                  } else {
                    Alert.alert('Copied to clipboard!')
                  }
                }}
              >
                <Feather name="copy" size={20} color="gray" />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </ScrollView>
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3500}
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
