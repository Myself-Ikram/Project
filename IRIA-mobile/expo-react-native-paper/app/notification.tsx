import React from 'react'
import { View, Text, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Button } from 'react-native-paper'
import { COLORS, FONT } from '@/constants/constants'
import Header from '@/components/header'

const Notification = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.primary }}>
      <Header title={'Notifications'} />
    </SafeAreaView>
  )
}

export default Notification
