import React from 'react'
import { View, Text, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '@/components/header'
import { COLORS, FONT } from '@/constants/constants'
import { useLocalSearchParams } from 'expo-router'
import RenderHtml from 'react-native-render-html'
import { useWindowDimensions } from 'react-native'

const EventInfoScreen = () => {
  const { item } = useLocalSearchParams()
  const { width } = useWindowDimensions()

  // @ts-ignore
  const event = item ? JSON.parse(item) : {}
  const title = event?.title || 'Event Info'
  const description = event?.description

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.primary }}>
      <Header title={title} />
      {description ? (
        <ScrollView
          style={{
            paddingHorizontal: 20,
            paddingBottom: 20,
            backgroundColor: 'white',
          }}
        >
          <RenderHtml contentWidth={width} source={{ html: description }} />
        </ScrollView>
      ) : (
        <View
          style={{
            flex: 1,
            backgroundColor: 'white',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: 'bold' }}>
            No Description found!
          </Text>
        </View>
      )}
    </SafeAreaView>
  )
}

export default EventInfoScreen
