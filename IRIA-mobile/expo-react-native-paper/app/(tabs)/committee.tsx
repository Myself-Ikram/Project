import React, { useEffect, useState } from 'react' // 1. Import useState
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
import { Chip, Card, Button } from 'react-native-paper'
import { COLORS, FONT, URL } from '../../constants/constants'
import { useRouter } from 'expo-router'
import MainHeader from '@/components/MainHeader'
import { committeeApi } from '@/lib/apis/api'
import { MaterialCommunityIcons } from '@expo/vector-icons' // 2. Import an icon library

const typeOptions = [
  'organising',
  'scientific',
  'advisory',
  'preferred paper',
  'posters',
  'scientific exhibits',
  'quiz',
  'workshops',
  'website',
  'audio visual',
  'souvenir',
  'international faculty coordination',
  'venue coordination',
  'trade relations',
  'print & electronic faculty media',
  'finance',
  'registrations',
  'transport',
  'accommodation',
  'catering',
  'tours & travels',
  'cultural',
  'reception',
  'spouse & kids entertainment',
  'central office bearers iria 2025',
  'indian college of radiology & imaging 2025 - 2026',
  'indian journal of radiology imaging 2025-2026',
  'central office bearers iria 2026',
]

const Committee = () => {
  const router = useRouter()
  const [actOrg, setActOrg] = useState('organising')
  const [committee, setCommittee] = useState([])

  const fetchCommitteeData = async () => {
    try {
      const response = await committeeApi()
      if (response) {
        setCommittee(response)
      }
    } catch (error) {
      console.error('Error fetching committee data:', error)
    }
  }

  useEffect(() => {
    fetchCommitteeData()
  }, [])
  console.log(committee?.[0])

  return (
    <View style={{ backgroundColor: 'white', flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 20,
        }}
      >
        <MainHeader />

        {/* Category Tabs/Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{
            paddingHorizontal: 16,
            marginTop: 16,
          }}
        >
          {typeOptions.map((item, idx) => (
            <Chip
              key={idx}
              style={{
                marginRight: 8,
                backgroundColor: actOrg === item ? COLORS.primary : 'white',
                borderColor: COLORS.primary,
                borderWidth: 1,
              }}
              onPress={() => setActOrg(item)}
            >
              <Text style={{ color: actOrg === item ? 'white' : 'black' }}>
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </Text>
            </Chip>
          ))}
        </ScrollView>
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            margin: 10,
            rowGap: 15,
            marginTop: 20,
          }}
        >
          {committee
            ?.filter((i: any) => i?.type === actOrg)
            ?.map((card: any, index) => (
              <View
                key={card?._id}
                style={{
                  width: '50%',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Card1
                  key={card?._id}
                  card={card}
                  index={index}
                  router={router}
                  listLength={
                    committee?.filter((i: any) => i?.type === actOrg)?.length
                  }
                />
              </View>
            ))}
        </View>
      </ScrollView>
    </View>
  )
}

export default Committee

const Card1 = ({
  card,
  index,
  router,
  listLength,
}: {
  card: { profilePic: any; name: string; country: string; category: string }
  index: number
  router: any
  listLength: number
}) => {
  // 3. Add state to track image loading errors
  const [imageError, setImageError] = useState(false)

  // Determine if we should show the image or the fallback icon
  const showImage = card?.profilePic && !imageError

  return (
    <Card
      style={{
        width: '90%', // Adjust card width as needed
        borderRadius: 15,
        elevation: 5,
        borderColor: COLORS.primary,
        borderWidth: 1,
        overflow: 'hidden',
      }}
    >
      {/* 4. Implement conditional rendering for the image/icon */}
      {showImage ? (
        <Card.Cover
          source={{
            uri: `${URL}/${card?.profilePic}`,
          }}
          style={{
            height: 100,
            backgroundColor: 'white',
            borderBottomColor: COLORS.primary,
            borderBottomWidth: 1,
            borderBottomRightRadius: 0,
            borderBottomLeftRadius: 0,
          }}
          resizeMode="contain"
          // If the image fails to load, update the state
          onError={() => setImageError(true)}
        />
      ) : (
        // Fallback View with an icon
        <View
          style={{
            height: 100,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'white',
            borderBottomColor: COLORS.primary,
            borderBottomWidth: 1,
          }}
        >
          <MaterialCommunityIcons
            name="account-circle"
            size={80}
            color={COLORS.primary}
          />
        </View>
      )}

      <Card.Content
        style={{
          padding: 10,
          backgroundColor: 'white',
          borderBottomEndRadius: 15,
          borderBottomStartRadius: 15,
          alignItems: 'center',
        }}
      >
        <Text
          style={{ fontSize: FONT.para, fontWeight: 'bold' }}
          numberOfLines={1}
        >
          {card?.name}
        </Text>
        <Text
          numberOfLines={2}
          style={{ fontSize: FONT.subPara, color: 'gray', textAlign: 'center' }}
        >
          {card?.category}
        </Text>
        <Text style={{ fontSize: FONT.subPara, color: 'gray' }}>
          {card?.country}
        </Text>
      </Card.Content>
    </Card>
  )
}
