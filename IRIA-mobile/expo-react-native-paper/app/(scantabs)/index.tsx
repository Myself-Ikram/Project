import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native'
import { Chip, Card, Button } from 'react-native-paper'
import { COLORS, FONT } from '../../constants/constants'
import MainHeader from '@/components/MainHeader'
import { Image as EImage } from 'expo-image'
const cardData = [
  {
    title: 'Kristin Persson',
    description: 'Cardiologist',
    cty: 'America',
    imageUrl: require('../../assets/images/person/1.png'), // Replace with actual image paths
  },
  {
    title: 'Kristin Persson',
    description: 'Cardiologist',
    cty: 'America',
    imageUrl: require('../../assets/images/person/2.png'), // Replace with actual image paths
  },
  {
    title: 'Kristin Persson',
    description: 'Cardiologist',
    cty: 'America',
    imageUrl: require('../../assets/images/person/3.png'), // Replace with actual image paths
  },
  {
    title: 'Kristin Persson',
    description: 'Cardiologist',
    cty: 'America',
    imageUrl: require('../../assets/images/person/4.png'), // Replace with actual image paths
  },
]

const TabsHome = () => {
  return (
    <View style={{ backgroundColor: 'white', flex: 1 }}>
      {/* Header */}
      <MainHeader showBell={false} />
      {/* Body */}
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 20,
        }}
      >
        <EImage
          style={{ height: 100, width: 100 }}
          source={require('../../assets/images/logo-animation.gif')}
        />
        <Text
          style={{
            fontSize: 20,
            fontWeight: 'bold',
            letterSpacing: 1.4,
            textAlign: 'center',
          }}
        >
          Welcome to IRIA Scanner Application
        </Text>
      </View>
    </View>
  )
}

export default TabsHome

const Card1 = ({
  card,
  index,
  router,
}: {
  card: { imageUrl: any; title: string; description: string; cty: string }
  index: number
  router: any
}) => {
  return (
    <Card
      key={index}
      style={{
        width: 180, // Adjust card width as needed
        borderRadius: 15,
        elevation: 5,
        borderColor: COLORS.primary,
        borderWidth: 1,
        marginRight: cardData.length - 1 === index ? 20 : 0,
      }}
    >
      <Card.Cover
        source={card.imageUrl}
        style={{
          height: 100,
        }}
        resizeMode="cover"
      />
      <TouchableOpacity
        onPress={() => {
          router.push('/personInfo')
        }}
      >
        <Card.Content
          style={{
            padding: 10,
            backgroundColor: 'white',
            borderBottomEndRadius: 15,
            borderBottomStartRadius: 15,
            alignItems: 'center',
          }}
        >
          <Text style={{ fontSize: FONT.subHeading, fontWeight: 'bold' }}>
            {card.title}
          </Text>
          <Text style={{ fontSize: FONT.para, color: 'gray' }}>
            {card.description}
          </Text>
          <Text style={{ fontSize: FONT.subPara, color: 'gray' }}>
            {card.cty}
          </Text>
        </Card.Content>
      </TouchableOpacity>
    </Card>
  )
}
