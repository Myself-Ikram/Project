import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  Dimensions,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { COLORS, FONT } from '@/constants/constants'
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated'
import { router, useNavigation } from 'expo-router'
import { CommonActions } from '@react-navigation/native'

const Welcome = () => {
  const [upcoming, setUpcoming] = useState(true)
  const navigation = useNavigation()

  const speakers = [
    { name: 'IRIA 2026', date: '24-12-2020', city: 'Chennai' },
    { name: 'IRIA 2026', date: '24-12-2020', city: 'Chennai' },
    { name: 'IRIA 2026', date: '24-12-2020', city: 'Chennai' },
    { name: 'IRIA 2026', date: '24-12-2020', city: 'Chennai' },
    { name: 'IRIA 2026', date: '24-12-2020', city: 'Chennai' },
    { name: 'IRIA 2026', date: '24-12-2020', city: 'Chennai' },
    { name: 'IRIA 2026', date: '24-12-2020', city: 'Chennai' },
  ]

  const renderSpeaker = ({ item, index }: { item: any; index: number }) => {
    return (
      <Animated.View
        entering={FadeInDown.duration(700).delay(index * 200)}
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
          borderColor: COLORS.primary_1,
          borderWidth: 1,
        }}
      >
        <View style={{ flexDirection: 'row', flex: 1 }}>
          <View
            style={{
              width: 75,
              height: 75,
              marginRight: 15,
            }}
          >
            <Image
              style={{ height: 75, width: 75, borderRadius: 10 }}
              source={require('../assets/images/place.png')}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: FONT.subHeading,
                fontWeight: 'bold',
                color: 'black',
              }}
            >
              {item.name}
            </Text>
            <Text
              style={{ fontSize: FONT.para, color: 'gray', marginBottom: 5 }}
            >
              {item.date}
            </Text>
            <Text style={{ fontSize: FONT.para, color: 'black' }}>
              {item.city}
            </Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => {
            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [{ name: '(tabs)' }],
              }),
            )
          }}
          style={{ padding: 5 }}
        >
          <Image
            source={require('../assets/images/icons/arrow.png')}
            style={{ height: 25, width: 25 }}
          />
        </TouchableOpacity>
      </Animated.View>
    )
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <View style={{ backgroundColor: 'white' }}>
        <Text
          style={{
            fontSize: 24,
            textAlign: 'center',
            fontWeight: 'bold',
            color: COLORS.primary,
          }}
        >
          Welcome To IRIA
        </Text>
        <Text style={{ fontSize: FONT.subHeading, textAlign: 'center' }}>
          Empowering Radiology through & Innvation
        </Text>
        {/* GOOD */}
        <Image
          source={require('../assets/images/hyd.png')}
          style={{
            height: 150,
            width: Dimensions.get('window').width,
            marginVertical: 20,
          }}
          resizeMode="contain"
        />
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
              backgroundColor: upcoming ? COLORS.primary : COLORS.primary_1,
            }}
            onPress={() => setUpcoming(true)}
          >
            <Text
              style={{
                color: upcoming ? 'white' : COLORS.gray,
                fontWeight: 'bold',
                fontSize: FONT.para,
              }}
            >
              Upcoming Events
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              flex: 1,
              paddingVertical: 10,
              alignItems: 'center',
              borderRadius: 10,
              justifyContent: 'center',
              backgroundColor: !upcoming ? COLORS.primary : COLORS.primary_1,
            }}
            onPress={() => setUpcoming(false)}
          >
            <Text
              style={{
                color: !upcoming ? 'white' : COLORS.gray,
                fontWeight: 'bold',
                fontSize: FONT.para,
              }}
            >
              Past Events
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Speaker List */}
      <FlatList
        data={speakers}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderSpeaker}
        contentContainerStyle={{ paddingBottom: 20, backgroundColor: 'white' }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  )
}

export default Welcome
