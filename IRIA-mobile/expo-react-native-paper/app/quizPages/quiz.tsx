import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import Header from '@/components/header'
import { COLORS, FONT } from '@/constants/constants'
import { useRouter, useLocalSearchParams } from 'expo-router'
import { availabilityApi } from '@/lib/apis/api'
import * as SecureStore from 'expo-secure-store'

const QuizIntro = () => {
  const router = useRouter()
  const params = useLocalSearchParams()
  // @ts-ignore
  const item = params.item ? JSON.parse(params.item) : null
  const [isAva, setIsAva] = useState<boolean>(false)
  const fetchQuestions = async (userId: string, dayId: string) => {
    try {
      const response = await availabilityApi(userId, dayId)
      if (response) {
        setIsAva(response)
      }
    } catch (error) {
      console.error('Error fetching questions:', error)
    }
  }

  useEffect(() => {
    SecureStore.getItemAsync('userId').then((data) => {
      if (data) {
        fetchQuestions(data, item?._id)
      }
    })
  }, [])

  // Helper to check if quiz is available now
  const isQuizAvailable = () => {
    if (!item?.date || !item?.start_time || !item?.end_time) return false

    const today = new Date()
    const quizDate = new Date(item.date)
    // Compare only date part
    if (
      today.getFullYear() !== quizDate.getFullYear() ||
      today.getMonth() !== quizDate.getMonth() ||
      today.getDate() !== quizDate.getDate()
    ) {
      return false
    }

    // Parse start and end time (assumes format "HH:mm" or "HH:mm:ss")
    const [startHour, startMinute] = item.start_time.split(':').map(Number)
    const [endHour, endMinute] = item.end_time.split(':').map(Number)
    const nowMinutes = today.getHours() * 60 + today.getMinutes()
    const startMinutes = startHour * 60 + startMinute
    const endMinutes = endHour * 60 + endMinute

    return nowMinutes >= startMinutes && nowMinutes <= endMinutes
  }

  const quizAvailable = isQuizAvailable()
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.primary }}>
      {/* Header */}
      <Header title="Quiz" />

      <ScrollView
        contentContainerStyle={{
          backgroundColor: COLORS.primary_1,
        }}
      >
        <View style={{ marginVertical: 25 }}>
          {/* Title */}
          <Text
            style={{
              fontSize: FONT.heading,
              fontWeight: 'bold',
              color: COLORS.primary,
              textAlign: 'center',
            }}
          >
            Daily Quiz Challenge
          </Text>
          <Text
            style={{
              fontSize: 14,
              textAlign: 'center',
              color: COLORS.primary,
              marginBottom: 20,
            }}
          >
            Test your knowledge & win exciting prizes!
          </Text>
        </View>
        <View
          style={{
            backgroundColor: 'white',
            padding: 20,
            borderTopRightRadius: 60,
            borderTopLeftRadius: 60,
          }}
        >
          {/* Quiz Duration */}
          <Text
            style={{
              fontSize: FONT.subHeading,
              fontWeight: 'bold',
              color: COLORS.primary,
            }}
          >
            Quiz Duration
          </Text>

          <Image
            source={require('../../assets/images/quiz/time.png')} // Replace with your image path
            style={{
              height: 180,
              width: '100%',
              resizeMode: 'contain',
              marginVertical: 10,
            }}
          />

          <Text style={{ fontSize: 14, color: '#000', marginBottom: 4 }}>
            {item?.start_time} – {item?.end_time} {item?.date?.slice(0, 10)}
          </Text>
          <Text style={{ fontSize: 14, color: '#000', marginBottom: 4 }}>
            You have a limited window – don’t miss it!
          </Text>
          <Text style={{ fontSize: 14, color: '#000', marginBottom: 20 }}>
            Total Questions: {item?.total_questions} Per/ Day
          </Text>

          {/* Prizes Info */}
          <Text
            style={{
              fontSize: FONT.subHeading,
              fontWeight: 'bold',
              color: COLORS.primary,
            }}
          >
            Prizes & Winners Info
          </Text>

          <Image
            source={require('../../assets/images/quiz/winner.png')} // Replace with your image path
            style={{
              height: 180,
              width: '100%',
              resizeMode: 'contain',
              marginVertical: 10,
            }}
          />

          <Text style={{ fontSize: 14, color: '#000' }}>
            Prizes & Winners Info
          </Text>
          <Text style={{ fontSize: 14, color: '#000' }}>
            Winners Announced At: 4:00 PM
          </Text>
          <Text style={{ fontSize: 14, color: '#000' }}>Winning Criteria:</Text>
          <Text style={{ fontSize: 14, color: '#000' }}>Highest Score</Text>
          <Text style={{ fontSize: 14, color: '#000', marginBottom: 20 }}>
            Fastest Finger (Quickest correct answers)
          </Text>

          {/* Quiz Availability */}
          <Text
            style={{
              fontSize: FONT.subHeading,
              fontWeight: 'bold',
              color: COLORS.primary,
            }}
          >
            Quiz is available from
          </Text>

          <Image
            source={require('../../assets/images/quiz/list.png')} // Replace with your image path
            style={{
              height: 180,
              width: '100%',
              resizeMode: 'contain',
              marginVertical: 10,
            }}
          />

          <Text style={{ fontSize: 14, color: '#000' }}>
            Active between {item?.start_time} – {item?.end_time}
          </Text>
          <Text style={{ fontSize: 14, color: '#000' }}>
            If accessed outside this time, you’ll see this message:
          </Text>
          <Text style={{ fontSize: 14, color: '#000', marginBottom: 20 }}>
            Quiz is available from {item?.start_time} to {item?.end_time}.
          </Text>

          {/* Tips & Announcements */}
          <Text
            style={{
              fontSize: FONT.subHeading,
              fontWeight: 'bold',
              color: COLORS.primary,
            }}
          >
            Tips & Announcements
          </Text>

          <Image
            source={require('../../assets/images/quiz/ballon.png')} // Replace with your image path
            style={{
              height: 180,
              width: '100%',
              resizeMode: 'contain',
              marginVertical: 10,
            }}
          />

          <Text style={{ fontSize: 14, color: '#000', marginBottom: 30 }}>
            Answer quickly and correctly to increase your chances! Winners list
            will be displayed here after 4:00 PM.
          </Text>
          {quizAvailable ? (
            // SUNDAYTIME
            !isAva ? (
              <View
                style={{
                  backgroundColor: 'green',
                  padding: 16,
                  borderRadius: 8,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text
                  style={{
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: FONT.subHeading,
                  }}
                >
                  Submitted
                </Text>
              </View>
            ) : (
              <TouchableOpacity
                onPress={() => {
                  router.replace({
                    pathname: '/quizPages/exam',
                    params: { item: JSON.stringify(item) }, // pass the item as a string
                  })
                }}
                style={{
                  backgroundColor: COLORS.primary,
                  padding: 16,
                  borderRadius: 8,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text
                  style={{
                    color: '#fff',
                    fontWeight: 'bold',
                    fontSize: FONT.subHeading,
                  }}
                >
                  Start Now
                </Text>
              </TouchableOpacity>
            )
          ) : (
            <View
              style={{
                backgroundColor: '#ccc',
                padding: 16,
                borderRadius: 8,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  color: '#555',
                  fontWeight: 'bold',
                  fontSize: FONT.subHeading,
                }}
              >
                Mark the date: {item?.date?.slice(0, 10)}
              </Text>
            </View>
          )}
          {/* TESTING */}
          {/* <TouchableOpacity
            onPress={() => {
              router.replace({
                pathname: '/quizPages/exam',
                params: { item: JSON.stringify(item) }, // pass the item as a string
              })
            }}
            style={{
              backgroundColor: COLORS.primary,
              padding: 16,
              borderRadius: 8,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text
              style={{
                color: '#fff',
                fontWeight: 'bold',
                fontSize: FONT.subHeading,
              }}
            >
              Start Now
            </Text>
          </TouchableOpacity> */}
          {/* TESTING */}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default QuizIntro
