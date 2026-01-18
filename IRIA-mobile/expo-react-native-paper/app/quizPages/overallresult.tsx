import Loading from '@/components/loading'
import { COLORS, FONT, SERVER, URL } from '@/constants/constants'
import { dayResultApi, overallResultApi } from '@/lib/apis/api'
import { useLocalSearchParams, useRouter } from 'expo-router'
import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ImageBackground,
  FlatList,
  ActivityIndicator,
} from 'react-native'

export default function QuizResults() {
  const [results, setResults] = useState<any[]>([])
  const [loading, setLoading] = useState(true) // <-- Add loading state

  const router = useRouter()
  const params = useLocalSearchParams()
  // @ts-ignore
  const dayItem = params.day ? JSON.parse(params.day) : null

  const fetchResults = async () => {
    try {
      const response = dayItem
        ? await dayResultApi(dayItem?._id)
        : await overallResultApi()
      if (response) {
        setResults(response)
      }
    } catch (error) {
      console.error('Error fetching questions:', error)
    } finally {
      setTimeout(() => {
        setLoading(false) // <-- Set loading to false after fetch
      }, 1000)
    }
  }
  useEffect(() => {
    fetchResults()
  }, [])
  // if (loading) {
  //   return (
  //   )
  // }
  return (
    <ImageBackground
      source={require('../../assets/images/quiz/frame.png')}
      style={{ flex: 1, paddingTop: 60 }}
    >
      {loading ? (
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <Loading />
        </View>
      ) : (
        <>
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
                style={{
                  color: 'white',
                  fontSize: FONT.subHeading,
                  padding: 10,
                }}
              >
                Quiz Results {dayItem?.name ? `- ${dayItem?.name}` : ''}
              </Text>
            </View>
          </View>
          <View
            style={{
              alignItems: 'center',
              marginTop: 20,
              paddingHorizontal: 20,
            }}
          >
            <View
              style={{
                width: 100,
                height: 100,
                borderRadius: 70,

                backgroundColor: 'white',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                }}
              >
                <Text
                  style={{
                    fontSize: FONT.heading,
                    fontWeight: 'bold',
                    color: '#86198f',
                  }}
                >
                  {results?.[0]?.correctAnswers} / {results?.[0]?.totalAnswers}
                </Text>
              </View>
            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-around',
                alignItems: 'flex-end',
                width: '100%',
                marginTop: 20,
              }}
            >
              {/* 2 */}
              <View style={{ alignItems: 'center' }}>
                <Image
                  source={
                    results?.[1]?.profilePic
                      ? { uri: `${URL}/${results?.[1]?.profilePic}` }
                      : require('../../assets/images/person/1.png') // path to your local fallback image
                  }
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                  }}
                />
                <Text
                  style={{
                    color: 'white',
                    marginTop: 5,
                    fontSize: FONT.para,
                  }}
                >
                  {results?.[1]?.fullName?.length > 13
                    ? `${results?.[1]?.fullName?.slice(0, 10)}...`
                    : results?.[1]?.fullName}
                </Text>
                <View
                  style={{
                    backgroundColor: COLORS.primary_1,
                    padding: 5,
                    borderTopRightRadius: 5,
                    borderTopLeftRadius: 5,
                    marginTop: 10,
                    height: 80,
                    width: 75,
                    justifyContent: 'center',
                  }}
                >
                  <Text
                    style={{
                      color: COLORS.primary,
                      fontSize: 35,
                      fontWeight: 'bold',
                      textAlign: 'center',
                    }}
                  >
                    2
                  </Text>
                  <Text
                    style={{
                      color: '#86198f',
                      fontSize: 12,
                      textAlign: 'center',
                    }}
                  >
                    {results?.[1]?.timeTaken}
                  </Text>
                </View>
              </View>
              {/* 1 */}
              <View style={{ alignItems: 'center' }}>
                <Image
                  source={require('../../assets/images/icons/king.png')}
                  style={{ height: 20, width: 20 }}
                />
                <Image
                  source={
                    results?.[0]?.profilePic
                      ? { uri: `${URL}/${results?.[0]?.profilePic}` }
                      : require('../../assets/images/person/1.png') // path to your local fallback image
                  }
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                  }}
                />
                <Text
                  style={{
                    color: 'white',
                    marginTop: 5,
                    fontSize: FONT.para,
                  }}
                >
                  {results?.[0]?.fullName?.length > 13
                    ? `${results?.[0]?.fullName?.slice(0, 10)}...`
                    : results?.[0]?.fullName}
                </Text>
                <View
                  style={{
                    backgroundColor: COLORS.primary_1,
                    // paddingVertical: 10,
                    padding: 5,
                    borderTopRightRadius: 5,
                    borderTopLeftRadius: 5,
                    marginTop: 10,
                    width: 75,
                    height: 100,
                    justifyContent: 'center',
                  }}
                >
                  <Text
                    style={{
                      color: COLORS.primary,
                      fontSize: 35,
                      fontWeight: 'bold',
                      textAlign: 'center',
                    }}
                  >
                    1
                  </Text>
                  <Text
                    style={{
                      color: '#86198f',
                      fontSize: 12,
                      textAlign: 'center',
                    }}
                  >
                    {results?.[0]?.timeTaken}
                  </Text>
                </View>
              </View>
              {/* 3 */}
              <View style={{ alignItems: 'center' }}>
                <Image
                  source={
                    results?.[2]?.profilePic
                      ? { uri: `${URL}/${results?.[2]?.profilePic}` }
                      : require('../../assets/images/person/1.png') // path to your local fallback image
                  }
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                  }}
                />
                <Text
                  style={{
                    color: 'white',
                    marginTop: 5,
                    fontSize: FONT.para,
                  }}
                >
                  {results?.[2]?.fullName?.length > 13
                    ? `${results?.[2]?.fullName?.slice(0, 10)}...`
                    : results?.[2]?.fullName}{' '}
                </Text>
                <View
                  style={{
                    backgroundColor: COLORS.primary_1,
                    // paddingVertical: 10,
                    padding: 5,
                    borderTopRightRadius: 5,
                    borderTopLeftRadius: 5,
                    marginTop: 10,
                    height: 70,
                    width: 75,
                    justifyContent: 'center',
                  }}
                >
                  <Text
                    style={{
                      color: COLORS.primary,
                      fontSize: 35,
                      fontWeight: 'bold',
                      textAlign: 'center',
                    }}
                  >
                    3
                  </Text>
                  <Text
                    style={{
                      color: '#86198f',
                      fontSize: 12,
                      textAlign: 'center',
                    }}
                  >
                    {results?.[2]?.timeTaken}
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <View
            style={{
              backgroundColor: 'white',
              paddingHorizontal: 20,
              borderTopLeftRadius: 40,
              borderTopRightRadius: 40,
              flex: 1,
            }}
          >
            <Text
              style={{
                color: COLORS.primary,
                fontSize: 18,
                fontWeight: 'bold',
                textAlign: 'center',
                marginTop: 30,
              }}
            >
              All Winners List
            </Text>
            <FlatList
              style={{ flex: 1 }}
              showsVerticalScrollIndicator={false}
              data={results}
              renderItem={({ item, index }) => (
                <>
                  <View
                    key={index}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      backgroundColor: COLORS.primary_1,
                      padding: 10,
                      marginTop: 15,
                      borderRadius: 10,
                      justifyContent: 'space-between',
                      marginBottom: index === results?.length - 1 ? 20 : 0,
                    }}
                  >
                    <View
                      style={{ flexDirection: 'row', alignItems: 'center' }}
                    >
                      <Image
                        source={
                          item?.profilePic
                            ? { uri: `${URL}/${item.profilePic}` }
                            : require('../../assets/images/person/1.png') // path to your local fallback image
                        }
                        style={{
                          width: 50,
                          height: 50,
                          borderRadius: 25,
                          marginRight: 10,
                        }}
                      />

                      <View>
                        <Text
                          style={{ color: COLORS.primary, fontWeight: 'bold' }}
                        >
                          {item?.fullName}
                        </Text>
                        <Text
                          style={{
                            color: COLORS.primary,
                            fontSize: FONT.subPara,
                          }}
                        >
                          In {item?.timeTaken} minutes{' '}
                          {dayItem ? '' : `(${item?.day?.name})`}
                        </Text>
                      </View>
                    </View>
                    <View
                      style={{
                        backgroundColor: 'white',
                        width: 30,
                        height: 30,
                        borderRadius: 15,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <Text
                        style={{ color: COLORS.primary, fontWeight: 'bold' }}
                      >
                        {index + 1}
                      </Text>
                    </View>
                  </View>
                  {/* {userList.length - 1 === index && (
                <TouchableOpacity
                  style={{
                    backgroundColor: COLORS.primary,
                    paddingVertical: 12,
                    paddingHorizontal: 30,
                    borderRadius: 5,
                    marginVertical: 30,
                    alignSelf: 'center',
                  }}
                >
                  <Text
                    style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}
                  >
                    View More
                  </Text>
                </TouchableOpacity>
              )} */}
                </>
              )}
            />
          </View>
        </>
      )}
    </ImageBackground>
  )
}
