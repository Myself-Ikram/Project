import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ImageBackground,
} from 'react-native'
import { useRouter } from 'expo-router'
import { COLORS, FONT, URL } from '@/constants/constants'
import { useLocalSearchParams } from 'expo-router'
import * as SecureStore from 'expo-secure-store'

const ResultScreen = () => {
  const router = useRouter()
  const params = useLocalSearchParams()
  // @ts-ignore
  const payload = params.payload ? JSON.parse(params.payload) : null
  console.log(payload)

  const [userName, setUserName] = useState<null | string>('')
  const [proifle, setProfile] = useState<null | string>('')

  useEffect(() => {
    SecureStore.getItemAsync('name').then(setUserName)
    SecureStore.getItemAsync('profilePic').then(setProfile)
  }, [])

  return (
    <ImageBackground
      style={{
        flex: 1,
        paddingTop: 60,
      }}
      source={require('../../assets/images/quiz/frame.png')}
    >
      {/* Header */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 20,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity
            onPress={() => {
              router.back()
            }}
          >
            <Image
              style={{ height: 20, width: 20 }}
              source={require('../../assets/images/icons/arrow-white.png')}
            />
          </TouchableOpacity>
          <Text
            style={{ color: 'white', fontSize: FONT.subHeading, padding: 10 }}
          >
            Your Results
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => {
            router.replace('/(tabs)')
          }}
        >
          <Text style={{ color: 'white' }}>Exit</Text>
        </TouchableOpacity>
      </View>
      {/* Profile Image */}
      <View
        style={{
          alignItems: 'center',
          marginTop: 30,
        }}
      >
        <View
          style={{
            borderWidth: 1,
            borderColor: '#FFFFFF33',
            padding: 10,
            borderRadius: 60,
          }}
        >
          <Image
            source={
              proifle
                ? { uri: `${URL}/${proifle}` }
                : require('../../assets/images/person/1.png')
            }
            style={{
              width: 90,
              height: 90,
              borderRadius: 60,
              borderWidth: 2,
              borderColor: '#fff',
            }}
          />
        </View>
      </View>

      {/* Name */}
      <Text
        style={{
          textAlign: 'center',
          color: '#fff',
          fontSize: FONT.subHeading,
          fontWeight: 'bold',
        }}
      >
        {userName}
      </Text>

      {/* Result Box */}
      <View
        style={{
          backgroundColor: 'white',
          borderTopRightRadius: 40,
          borderTopLeftRadius: 40,
          padding: 20,
          marginTop: 30,
          alignItems: 'center',
          flex: 1,
        }}
      >
        <Text
          style={{
            fontSize: FONT.subHeading,
            fontWeight: '600',
            marginBottom: 15,
          }}
        >
          {/* You can format the date if you want */}
          Today
        </Text>

        <View
          style={{
            backgroundColor: COLORS.primary_1,
            width: '100%',
            padding: 15,
            borderRadius: 10,
            marginVertical: 8,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Text
            style={{
              fontSize: FONT.heading,
              fontWeight: 'bold',
              color: '#333',
            }}
          >
            Attempted Questions
          </Text>
          <Text
            style={{
              fontSize: 20,
              color: '#74217d',
              fontWeight: 'bold',
              marginTop: 5,
            }}
          >
            {payload?.attemptedAnswers}/{payload?.totalAnswers}
          </Text>
        </View>

        <View
          style={{
            backgroundColor: COLORS.primary_1,
            width: '100%',
            padding: 15,
            borderRadius: 10,
            marginVertical: 8,
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              fontSize: 20,
              fontWeight: 'bold',
              marginTop: 5,
            }}
          >
            In {payload?.timeTaken} Minutes
          </Text>
        </View>
        {/* Congrats Image */}
        <Image
          source={require('../../assets/images/quiz/congratulations.png')}
          style={{
            alignSelf: 'center',
            marginTop: 20,
            height: 200,
            resizeMode: 'center',
          }}
        />
        {/* Footer */}
        <Text
          style={{
            textAlign: 'center',
            fontSize: FONT.subHeading,
            marginTop: 10,
            fontWeight: 'bold',
          }}
        >
          Thank You {userName} For Participant
        </Text>
      </View>
    </ImageBackground>
  )
}

export default ResultScreen
