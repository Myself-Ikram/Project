import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Feather, Entypo } from '@expo/vector-icons'
import { COLORS, FONT, SERVER, URL } from '@/constants/constants'
import Header from '@/components/header'
import { StatusBar } from 'expo-status-bar'
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated'
import { router } from 'expo-router'
import { delegatesAllApi, delegatesApi, speakerApi } from '@/lib/apis/api'
import Loading from '@/components/loading'
import NotFound from '@/components/notfound'

const DelegatesScreen = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [nationalActive, setNationalActive] = useState(true)
  const [delegates, setDelegates] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const fetchDelegateData = async () => {
    setLoading(true)
    try {
      const response = await delegatesAllApi()
      if (response && Array.isArray(response)) {
        const formattedDelegates = response.map((delegate) => {
          const userName = [
            delegate?.firstName,
            delegate?.middleName,
            delegate?.lastName,
          ]
            .filter(Boolean) // Removes any falsy values (null, undefined, '')
            .join(' ') // Joins the parts with a space

          return {
            ...delegate,
            userName: userName,
          }
        })
        // Set the state with the new, formatted data
        setDelegates(formattedDelegates)
      }
    } catch (error) {
      console.error('Error fetching delegate data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDelegateData()
  }, [])
  const filteredDelegates = delegates.filter(
    (delegate) =>
      delegate.userName?.toLowerCase().includes(searchQuery.toLowerCase()) &&
      delegate?.category ===
        (nationalActive ? 'Indian_Delegate' : 'Foreign_Delegate'),
  )

  const renderDelegate = ({ item, index }: { item: any; index: number }) => {
    // console.log();

    const imageUri = item?.profilePic ? `${URL}/${item.profilePic}` : null
    const firstLetter =
      item?.userName && typeof item.userName === 'string'
        ? item.userName.charAt(0).toUpperCase()
        : '?'

    return (
      <Animated.View
        entering={FadeInDown.duration(200).delay(index * 100)}
        exiting={FadeOutUp.duration(300)}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: 'white',
          borderRadius: 10,
          marginHorizontal: 20,
          marginBottom: 15,
          padding: 7.5,
          elevation: 3,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.2,
        }}
      >
        <View style={{ flexDirection: 'row', flex: 1, alignItems: 'center' }}>
          <View
            style={{
              width: 75,
              height: 75,
              marginRight: 15,
              borderRadius: 35,
              overflow: 'hidden',
              backgroundColor: '#f0f0f0',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {imageUri ? (
              <Image
                style={{ height: 75, width: 75, borderRadius: 35 }}
                source={{ uri: imageUri }}
                onError={(e) =>
                  console.log('Image load error', e.nativeEvent.error)
                }
              />
            ) : (
              <Text
                style={{
                  fontSize: 36,
                  color: COLORS.primary,
                  fontWeight: 'bold',
                }}
              >
                {firstLetter}
              </Text>
            )}
          </View>
          <View style={{ flex: 1, justifyContent: 'center' }}>
            <Text
              style={{
                fontSize: FONT.subHeading,
                fontWeight: 'bold',
                color: 'black',
              }}
            >
              {item.userName}
            </Text>
            <Text
              style={{ fontSize: FONT.para, color: 'gray', marginBottom: 5 }}
            >
              {item?.registrationId}
            </Text>
          </View>
          <TouchableOpacity
            style={{}}
            onPress={() => {
              router.push({
                pathname: '/personInfo',
                params: { item: JSON.stringify(item) },
              })
            }}
          >
            <Image
              style={{ height: 30, width: 30 }}
              source={require('../assets/images/icons/arrow.png')}
            />
          </TouchableOpacity>
        </View>
      </Animated.View>
    )
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <StatusBar backgroundColor={COLORS.primary} />
      <Header title="Delegates" />
      <View style={{ backgroundColor: 'white' }}>
        {/* Search */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginHorizontal: 20,
            marginTop: 20,
            marginBottom: 10,
            borderRadius: 20,
            paddingHorizontal: 10,
            backgroundColor: 'white',
            borderColor: COLORS.primary,
            borderWidth: 1,
          }}
        >
          <TextInput
            style={{
              flex: 1,
              height: 40,
              fontSize: FONT.para,
              paddingLeft: 0,
            }}
            placeholder="Search"
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="gray"
          />
          {searchQuery ? (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              style={{ padding: 5 }}
            >
              <Entypo name="circle-with-cross" color="gray" size={20} />
            </TouchableOpacity>
          ) : (
            <View style={{ padding: 5 }}>
              <Feather name="search" color="gray" size={20} />
            </View>
          )}
        </View>

        {/* Toggle */}
        <View
          style={{
            flexDirection: 'row',
            marginHorizontal: 20,
            marginTop: 10,
            marginBottom: 20,
            borderRadius: 10,
            overflow: 'hidden',
            backgroundColor: COLORS.primary_1,
            padding: 5,
          }}
        >
          <TouchableOpacity
            style={{
              flex: 1,
              paddingVertical: 13,
              borderRadius: 10,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: nationalActive
                ? COLORS.primary
                : COLORS.primary_1,
            }}
            onPress={() => setNationalActive(true)}
          >
            <Text
              style={{
                color: nationalActive ? 'white' : COLORS.gray,
                fontWeight: 'bold',
                fontSize: FONT.para,
              }}
            >
              National
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              flex: 1,
              paddingVertical: 10,
              alignItems: 'center',
              borderRadius: 10,
              justifyContent: 'center',
              backgroundColor: !nationalActive
                ? COLORS.primary
                : COLORS.primary_1,
            }}
            onPress={() => setNationalActive(false)}
          >
            <Text
              style={{
                color: !nationalActive ? 'white' : COLORS.gray,
                fontWeight: 'bold',
                fontSize: FONT.para,
              }}
            >
              International
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Speaker List */}
      {loading ? (
        <Loading />
      ) : (
        <FlatList
          data={filteredDelegates}
          keyExtractor={(_, index) => index.toString()}
          renderItem={renderDelegate}
          contentContainerStyle={{
            paddingBottom: 20,
            backgroundColor: 'white',
          }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={<NotFound title="delegates" />}
        />
      )}
    </SafeAreaView>
  )
}

export default DelegatesScreen
