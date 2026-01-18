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
import { COLORS, FONT, SERVER, URL } from '../../constants/constants'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import MainHeader from '@/components/MainHeader'
import {
  FontAwesome5,
  FontAwesome6,
  MaterialCommunityIcons,
} from '@expo/vector-icons'
import { committeeApi, abstractApi } from '@/lib/apis/api' // Adjust the import path as necessary
import * as FileSystem from 'expo-file-system'
import * as Sharing from 'expo-sharing'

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

const TabsHome = () => {
  const router = useRouter()
  const [actOrg, setActOrg] = useState('organising') // Default active categor
  const [committee, setCommittee] = useState([])
  const [abstract, setAbstract] = useState<{ title: ''; document: '' }>()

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
  const fetchAbstractData = async () => {
    try {
      const response = await abstractApi()
      if (response) {
        setAbstract(response)
      }
    } catch (error) {
      console.error('Error fetching abstract data:', error)
    }
  }
  const handleDownload = async () => {
    if (!abstract?.document) return
    try {
      const fileUrl = `${URL}/${abstract.document}` // Use your base URL
      const fileUri =
        FileSystem.documentDirectory + (abstract.title || 'abstract') + '.pdf'
      const downloadResumable = FileSystem.createDownloadResumable(
        fileUrl,
        fileUri,
      )
      // @ts-ignore
      const { uri } = await downloadResumable.downloadAsync()
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri)
      } else {
        alert('File downloaded to: ' + uri)
      }
    } catch (e) {
      alert('Download failed')
      console.error(e)
    }
  }
  useEffect(() => {
    fetchCommitteeData()
    fetchAbstractData()
  }, [])

  return (
    <View style={{ backgroundColor: 'white', flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 20,
        }}
      >
        {/* Header */}
        <MainHeader />
        {/* Image Banner */}
        <View style={{ elevation: 10, alignItems: 'center' }}>
          <Image
            source={require('../../assets/images/home-first.png')}
            resizeMode="contain"
            style={{
              height: 180,
              width: Dimensions.get('window').width - 20,
              borderRadius: 20,
              // paddingHorizontal: 10,
            }}
          />
        </View>

        {/* Circular Buttons */}
        <GridMenu router={router} />
        {/* Event */}
        <TouchableOpacity
          onPress={() => {
            router.navigate('/event')
          }}
          style={{
            borderRadius: 10,
            borderColor: COLORS.primary,
            borderWidth: 1,
            marginHorizontal: 10,
            paddingHorizontal: 20,
            marginTop: 20,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            height: 50,
          }}
        >
          <Image
            style={{ height: 30, width: 30 }}
            source={require('../../assets/images/icons/doubtbox.png')}
          />
          <Text
            style={{ fontSize: FONT.subHeading, fontWeight: 'bold', flex: 1 }}
          >
            IRIA 2026 Event Info
          </Text>
          <Image
            style={{ height: 30, width: 30 }}
            source={require('../../assets/images/icons/arrow.png')}
          />
        </TouchableOpacity>
        {/* Organising Committee Section */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 16,
            marginTop: 24,
          }}
        >
          <Text style={{ fontSize: FONT.heading, fontWeight: 'bold' }}>
            Organising Committee
          </Text>
          <TouchableOpacity
            onPress={() => {
              router.push('/committee')
            }}
          >
            <Text>See All</Text>
          </TouchableOpacity>
        </View>

        {/* Category Tabs/Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ paddingHorizontal: 16, marginTop: 16 }}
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

        {/* Horizontal Card List */}
        <ScrollView
          horizontal
          style={{ paddingHorizontal: 10, marginTop: 20, paddingBottom: 20 }}
          showsHorizontalScrollIndicator={false} // Optional: Hide scroll indicator
        >
          <View style={{ flexDirection: 'row', gap: 10 }}>
            {committee
              ?.filter((i: any) => i?.type === actOrg)
              ?.map((card, index) => (
                <Card1
                  key={index}
                  card={card}
                  index={index}
                  router={router}
                  listLength={
                    committee?.filter((i: any) => i?.type === actOrg)?.length
                  }
                />
              ))}
          </View>
        </ScrollView>

        {/* Download */}
        <View style={{ paddingHorizontal: 10, elevation: 10 }}>
          <TouchableOpacity activeOpacity={0.9} onPress={handleDownload}>
            <Image
              source={require('../../assets/images/download.png')}
              resizeMode="cover"
              style={{ height: 180, width: 'auto', borderRadius: 20 }}
            />
          </TouchableOpacity>
        </View>

        {/* Quiz */}
        <View
          style={{
            paddingHorizontal: 10,
            marginTop: 20,
          }}
        >
          <View
            style={{
              borderRadius: 20,
              padding: 20,
              alignItems: 'center',
              justifyContent: 'center',
              borderColor: COLORS.primary,
              borderWidth: 1,
            }}
          >
            <Image
              source={require('../../assets/images/icons/doubt.png')}
              style={{ height: 200 }}
              resizeMode="contain"
            />
            <Text
              style={{
                // color: 'white',
                fontSize: FONT.subHeading,
                fontWeight: 'bold',
              }}
            >
              Today&apos;s Case of the day Quiz is Live !
            </Text>
            <Text
              style={{
                //  color: 'white',
                fontSize: FONT.subHeading,
                fontWeight: 'bold',
                marginTop: 5,
              }}
            >
              Test your knowledge and earn points
            </Text>

            <Button
              mode="contained"
              style={{
                backgroundColor: COLORS.primary,
                borderRadius: 10,
                marginTop: 10,
                // paddingHorizontal: 15,
                // paddingVertical: 8,
              }}
              labelStyle={{ color: 'white', fontSize: FONT.para }}
              onPress={() => {
                router.replace('/case')
              }}
            >
              Attend Quiz
            </Button>
          </View>
        </View>
      </ScrollView>
    </View>
  )
}

export default TabsHome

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
  const imageUri = card?.profilePic ? `${URL}/${card.profilePic}` : null

  return (
    <Card
      key={index}
      style={{
        width: 180, // Adjust card width as needed
        borderRadius: 15,
        elevation: 5,
        borderColor: COLORS.primary,
        borderWidth: 1,
        marginRight: listLength - 1 === index ? 20 : 0,
        height: 190,
        overflow: 'hidden',
      }}
    >
      {imageUri ? (
        <Card.Cover
          source={{ uri: imageUri }}
          style={{
            height: 100,
            backgroundColor: 'white',
            borderBottomColor: COLORS.primary,
            borderBottomWidth: 1,
            borderBottomRightRadius: 0,
            borderBottomLeftRadius: 0,
          }}
          resizeMode="contain"
        />
      ) : (
        <View
          style={{
            height: 100,
            backgroundColor: '#f0f0f0',
            borderBottomColor: COLORS.primary,
            borderBottomWidth: 1,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="person-circle-outline" size={70} color="gray" />
        </View>
      )}

      <Card.Content
        style={{
          height: 88,
          padding: 10,
          backgroundColor: 'white',
          borderBottomEndRadius: 15,
          borderBottomStartRadius: 15,
          alignItems: 'center',
          paddingHorizontal: 0,
          gap: 3,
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
          {card?.country?.trim() || 'India'}
        </Text>
      </Card.Content>
    </Card>
  )
}

const menuItems = [
  {
    label: 'Event Infos',
    icon: 'info-circle',
    route: '/event',
    library: FontAwesome5,
  },
  {
    label: 'Committee',
    icon: 'users-cog',
    route: '/committee',
    library: FontAwesome5,
  },
  {
    label: 'Speakers',
    icon: 'person-chalkboard',
    route: '/speaker',
    library: FontAwesome6,
  },
  // {
  //   label: 'Delegates',
  //   icon: 'people-group',
  //   route: '/delegates',
  //   library: FontAwesome6,
  // },
  {
    label: 'Exhibitors',
    icon: 'chalkboard-teacher',
    route: '/exhibitor',
    library: FontAwesome5,
  },
  {
    label: 'Downloads',
    icon: 'download',
    route: 'settingPages/downloads',
    library: FontAwesome5,
  },
  {
    label: 'Quick Links',
    icon: 'link',
    route: 'settingPages/quick',
    library: FontAwesome5,
  },
  {
    label: 'Case of the day',
    icon: 'briefcase',
    route: '/case',
    library: MaterialCommunityIcons,
  },
  {
    label: 'Contact Us',
    icon: 'phone-alt',
    route: '/settingPages/contact',
    library: FontAwesome5,
  },
]

const GridMenu = ({ router }: { router: any }) => {
  const renderMenuRow = (items: any) => (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 20,
        paddingHorizontal: 16,
      }}
    >
      {items.map((item: any, index: number) => {
        const Icon = item.library
        return (
          <TouchableOpacity
            key={index}
            onPress={() => router.push(item.route)}
            style={{ alignItems: 'center' }}
          >
            <View
              style={{
                backgroundColor: COLORS.primary,
                width: 75,
                height: 75,
                borderRadius: 40,
                justifyContent: 'center',
                alignItems: 'center',
                borderColor: COLORS.primary_1,
                borderWidth: 2,
                elevation: 2,
              }}
            >
              <Icon name={item.icon} size={25} color="white" />
            </View>
            <Text
              style={{
                fontSize: FONT.para,
                marginTop: 4,
                textAlign: 'center',
                // fontWeight: 'bold',
              }}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        )
      })}
    </View>
  )

  const chunkSize = 3
  const rows = []
  for (let i = 0; i < menuItems.length; i += chunkSize) {
    rows.push(menuItems.slice(i, i + chunkSize))
  }

  return (
    <View>
      {rows.map((rowItems, rowIndex) => (
        <View key={rowIndex}>{renderMenuRow(rowItems)}</View>
      ))}
    </View>
  )
}
