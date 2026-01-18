import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  ScrollView,
  Modal,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Feather, Entypo } from '@expo/vector-icons'
import { COLORS, FONT, URL } from '@/constants/constants'
import Header from '@/components/header'
import { StatusBar } from 'expo-status-bar'
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated'
import { useRouter } from 'expo-router'
import { exhibitorApi } from '@/lib/apis/api'
import NotFound from '@/components/notfound'
import Loading from '@/components/loading'

const selections = [
  'Bronze',
  'Silver',
  'Gold',
  'Platinum',
  'Super Platinum',
  'Diamond',
]

const ExhibitorScreen = () => {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [active, setActive] = useState(1)
  const [exhibitor, setExhibitor] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [modalVisible, setModalVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState<any>(null)

  const selectedType = selections[active]

  const filterExhibitors = exhibitor.filter(
    (exhibitor) =>
      exhibitor?.name?.toLowerCase().includes(searchQuery.toLowerCase()) &&
      exhibitor?.type === selectedType?.toLocaleLowerCase(),
  )

  const fetchExhibitorData = async () => {
    setLoading(true)
    try {
      const response = await exhibitorApi()
      if (response) {
        setExhibitor(response)
      }
    } catch (error) {
      console.error('Error fetching exhibitor data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchExhibitorData()
  }, [])

  const renderPerson = ({ item, index }: { item: any; index: number }) => {
    const imageUri = item?.profilePic ? `${URL}/${item.profilePic}` : null
    const firstLetter =
      item?.name && typeof item.name === 'string'
        ? item.name.charAt(0).toUpperCase()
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
        <TouchableOpacity
          style={{ flexDirection: 'row', flex: 1 }}
          onPress={() => {
            setSelectedItem(item)
            setModalVisible(true)
          }}
        >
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
              />
            ) : (
              <Text
                style={{
                  fontSize: 36,
                  color: 'gray',
                  fontWeight: 'bold',
                }}
              >
                {firstLetter}
              </Text>
            )}
          </View>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: FONT.subHeading,
                fontWeight: 'bold',
                color: 'black',
              }}
            >
              {item?.name}
            </Text>
            <Text
              style={{ fontSize: FONT.para, color: 'gray', marginBottom: 5 }}
            >
              {item?.type?.charAt(0).toUpperCase() + item?.type?.slice(1)}
            </Text>
            <Text style={{ fontSize: FONT.para, color: 'black' }}>
              {item?.country}
            </Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    )
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <StatusBar backgroundColor={COLORS.primary} />
      <Header title="Exhibitor" />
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

        {/* Filter Selections */}
        <ScrollView
          showsHorizontalScrollIndicator={false}
          horizontal
          contentContainerStyle={{ gap: 5 }}
          style={{
            marginHorizontal: 20,
            marginTop: 10,
            marginBottom: 20,
            borderRadius: 10,
            backgroundColor: COLORS.primary_1,
            padding: 5,
          }}
        >
          {selections.map((item, idx) => (
            <TouchableOpacity
              key={idx}
              style={{
                flex: 1,
                paddingVertical: 10,
                paddingHorizontal: 13,
                borderRadius: 10,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor:
                  active === idx ? COLORS.primary : COLORS.primary_1,
                marginEnd: idx === selections.length - 1 ? 10 : 0,
              }}
              onPress={() => setActive(idx)}
            >
              <Text
                style={{
                  color: active === idx ? 'white' : COLORS.gray,
                  fontWeight: 'bold',
                  fontSize: FONT.para,
                }}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      {/* Exhibitor List */}

      {loading ? (
        <Loading />
      ) : (
        <FlatList
          data={filterExhibitors}
          keyExtractor={(_, index) => index.toString()}
          renderItem={renderPerson}
          contentContainerStyle={{
            paddingBottom: 20,
            backgroundColor: 'white',
          }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={<NotFound title="exhibitors" />}
        />
      )}

      {/* Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.6)',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 20,
          }}
        >
          <View
            style={{
              width: '100%',
              backgroundColor: 'white',
              borderRadius: 15,
              padding: 20,
              alignItems: 'center',
            }}
          >
            {selectedItem?.profilePic ? (
              <Image
                source={{ uri: `${URL}/${selectedItem?.profilePic}` }}
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: 50,
                  marginBottom: 15,
                }}
              />
            ) : (
              <View
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: 50,
                  backgroundColor: '#eee',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: 15,
                }}
              >
                <Text
                  style={{ fontSize: 36, fontWeight: 'bold', color: 'gray' }}
                >
                  {selectedItem?.name?.charAt(0).toUpperCase()}
                </Text>
              </View>
            )}

            <Text
              style={{
                fontSize: FONT.subHeading,
                fontWeight: 'bold',
                color: 'black',
                marginBottom: 10,
                textAlign: 'center',
              }}
            >
              {selectedItem?.name}
            </Text>

            <Text
              style={{
                fontSize: FONT.para,
                color: 'gray',
                textAlign: 'center',
              }}
            >
              {selectedItem?.desc || 'No data available'}
            </Text>

            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={{
                marginTop: 20,
                backgroundColor: COLORS.primary,
                paddingVertical: 10,
                paddingHorizontal: 20,
                borderRadius: 8,
              }}
            >
              <Text style={{ color: 'white', fontWeight: 'bold' }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  )
}

export default ExhibitorScreen
