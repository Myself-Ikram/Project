import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native'
import { COLORS, FONT } from '../../constants/constants'
import { useRouter } from 'expo-router'
import MainHeader from '@/components/MainHeader'
import { daysApi } from '@/lib/apis/api'
import { MaterialIcons } from '@expo/vector-icons'
import * as SecureStore from 'expo-secure-store'

const Case = () => {
  const router = useRouter()
  const [quizzes, setQuizzes] = useState([])
  const [userType, setUserType] = useState<string | null>(null)

  const isCompleted = (item: any) => {
    if (!item?.date || !item?.end_time) return false
    const now = new Date()
    const [year, month, day] = item.date?.slice(0, 10).split('-').map(Number) // "YYYY-MM-DD"
    const [endHour, endMinute] = item.end_time.split(':').map(Number)
    const quizEnd = new Date(year, month - 1, day, endHour, endMinute, 0)

    return now > quizEnd
  }
  const fetchDaysData = async () => {
    try {
      const response = await daysApi()
      if (response) {
        setQuizzes(response)
      }
    } catch (error) {
      console.error('Error fetching days data:', error)
    }
  }

  useEffect(() => {
    fetchDaysData()
    SecureStore.getItemAsync('type').then(setUserType)
  }, [])

  return (
    <View style={{ backgroundColor: 'white', flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 20,
        }}
      >
        <MainHeader />
        <View style={{ padding: 20, paddingHorizontal: 10 }}>
          {/* Header */}
          <Text style={{ fontSize: FONT.subHeading, marginBottom: 10 }}>
            Quiz
          </Text>
          {quizzes?.map((item: any, index) => {
            const completed = isCompleted(item)
            return (
              <View
                key={index}
                style={{
                  backgroundColor: completed ? '#ACE1AF' : COLORS.primary_1,
                  borderRadius: 12,
                  padding: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 12,
                }}
              >
                <View
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: 10,
                  }}
                >
                  <Image
                    resizeMode="center"
                    style={{ height: 30, width: 30 }}
                    source={
                      index === 0
                        ? require(`../../assets/images/1.png`)
                        : index === 1
                          ? require(`../../assets/images/2.png`)
                          : require(`../../assets/images/3.png`)
                    }
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <Text
                    style={{ fontSize: 14, fontWeight: '600', color: '#000' }}
                  >
                    1 TO {item?.total_questions} Questions Per / Day
                  </Text>
                  <Text style={{ fontSize: 14, color: '#000' }}>
                    {item?.start_time} - {item?.end_time}
                  </Text>
                </View>
                {userType === 'user' && (
                  <TouchableOpacity
                    onPress={() => {
                      if (completed) {
                        Alert.alert(
                          'Quiz Completed',
                          'This quiz has already been completed.',
                        )
                      } else {
                        router.push({
                          pathname: '/quizPages/quiz',
                          params: { item: JSON.stringify(item) },
                        })
                      }
                    }}
                    style={{
                      backgroundColor: completed ? 'green' : '#902a9d',
                      padding: 10,
                      borderRadius: 50,
                    }}
                  >
                    {completed ? (
                      <MaterialIcons
                        name="check-circle"
                        size={20}
                        color="white"
                      />
                    ) : (
                      <Image
                        style={{ height: 10, width: 10 }}
                        source={require('../../assets/images/icons/arrow-swipe.png')}
                      />
                    )}
                  </TouchableOpacity>
                )}
              </View>
            )
          })}

          {/* Results */}
          <Text
            style={{
              fontSize: FONT.heading,
              fontWeight: 'bold',
              marginTop: 20,
              marginBottom: 12,
              color: COLORS.primary,
            }}
          >
            Results
          </Text>

          {quizzes
            ?.filter((i) => isCompleted(i))
            ?.map((day: any, index) => (
              <TouchableOpacity
                onPress={() => {
                  router.push({
                    pathname: '/quizPages/overallresult',
                    params: { day: JSON.stringify(day) },
                  })
                }}
                key={index}
                style={{
                  borderWidth: 1,
                  borderColor: COLORS.primary_1,
                  borderRadius: 12,
                  padding: 16,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 12,
                }}
              >
                <Text
                  style={{ fontSize: 16, fontWeight: 'bold' }}
                >{`${day?.name}`}</Text>
                <Image
                  style={{ height: 20, width: 20 }}
                  source={require('../../assets/images/icons/arrow.png')}
                />
              </TouchableOpacity>
            ))}

          <TouchableOpacity
            onPress={() => {
              router.push('/quizPages/overallresult')
            }}
            style={{
              borderWidth: 1,
              borderColor: COLORS.primary_1,
              borderRadius: 12,
              padding: 16,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 20,
              marginHorizontal: 50,
            }}
          >
            <Text style={{ fontSize: FONT.subHeading, fontWeight: 'bold' }}>
              Overall Result
            </Text>
            <Image
              style={{ height: 25, width: 25 }}
              source={require('../../assets/images/icons/arrow.png')}
            />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  )
}

export default Case
