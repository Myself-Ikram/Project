import React, { useEffect, useState } from 'react'
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '@/components/header'
import { StatusBar } from 'expo-status-bar'
import { COLORS, FONT, SERVER } from '@/constants/constants'
import { useRouter } from 'expo-router'
import axios from 'axios'
import Loading from '@/components/loading'
import NotFound from '@/components/notfound'

const API_URL = `${SERVER}/admin/iria/event-info/get-all` // replace with your actual URL

const Event = () => {
  const router = useRouter()
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchEvents = async () => {
    try {
      const response = await axios.get(API_URL)
      // Assuming the response data structure has a `data` field with event array
      setEvents(response.data || [])
    } catch (error) {
      console.error('Failed to fetch events:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEvents()
  }, [])

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <StatusBar backgroundColor={COLORS.primary} />
      <Header title="Events Info" />
      {loading ? (
        <Loading />
      ) : (
        <FlatList
          contentContainerStyle={{ gap: 20, paddingVertical: 20 }}
          data={events}
          keyExtractor={(item, idx) => String(idx)} // use your unique id field here
          ListEmptyComponent={<NotFound title="events" />}
          renderItem={({
            item,
          }: {
            item: { title: string; description: string; _id: string }
          }) => (
            <TouchableOpacity
              onPress={() => {
                router.navigate({
                  pathname: '/eventInfo',
                  params: { item: JSON.stringify(item) },
                })
              }}
              style={{
                borderRadius: 10,
                borderColor: COLORS.primary,
                borderWidth: 1,
                marginHorizontal: 10,
                paddingHorizontal: 20,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
                height: 50,
              }}
            >
              <Image
                style={{ height: 30, width: 30 }}
                source={require('../assets/images/icons/doubtbox.png')}
              />
              <Text
                style={{
                  fontSize: FONT.subHeading,
                  fontWeight: 'bold',
                  flex: 1,
                }}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {item.title || 'Untitled Event'}
              </Text>
              <Image
                style={{ height: 30, width: 30 }}
                source={require('../assets/images/icons/arrow.png')}
              />
            </TouchableOpacity>
          )}
        />
      )}
    </SafeAreaView>
  )
}

export default Event

const styles = StyleSheet.create({})
