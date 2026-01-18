import {
  FlatList,
  Image,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '@/components/header'
import { StatusBar } from 'expo-status-bar'
import { COLORS, FONT, URL } from '@/constants/constants'
import { useRouter } from 'expo-router'
import { linkApi } from '@/lib/apis/api'
import NotFound from '@/components/notfound'
import Loading from '@/components/loading'

const QuickLinks = () => {
  const router = useRouter()
  const [QuickLinks, setDownloads] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const fetchLinksData = async () => {
    setLoading(true)
    try {
      const response = await linkApi()
      if (response) {
        setDownloads(response)
      }
    } catch (error) {
      console.error('Error fetching quick links data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = async (
    fileUrl: string,
    fileName: string,
    itemKey: string,
  ) => {
    // Instead of downloading, open the file URL in the browser
    try {
      const supported = await Linking.canOpenURL(fileUrl)
      if (supported) {
        Linking.openURL(fileUrl)
      } else {
        alert('Cannot open this link')
      }
    } catch (e) {
      alert('Failed to open link')
      console.error(e)
    }
  }

  useEffect(() => {
    fetchLinksData()
  }, [])

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <StatusBar backgroundColor={COLORS.primary} />
      <Header title="Quick Links" />
      {/* Speaker List */}
      {loading ? (
        <Loading />
      ) : (
        <FlatList
          contentContainerStyle={{ gap: 20, paddingVertical: 20 }}
          data={QuickLinks}
          renderItem={({ item, index }) => {
            const itemKey = item?.file || index
            return (
              <View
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
                <Text
                  style={{
                    fontSize: FONT.subHeading,
                    fontWeight: 'bold',
                    flex: 1,
                  }}
                >
                  {item?.title || 'Download Title'}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    handleDownload(
                      `${URL}/${item?.file}`,
                      item?.file?.split('/').pop() || 'downloaded_file',
                      itemKey,
                    )
                  }}
                >
                  <Image
                    style={{ height: 30, width: 30 }}
                    source={require('../../assets/images/icons/document.png')}
                  />
                </TouchableOpacity>
              </View>
            )
          }}
          ListEmptyComponent={<NotFound title="quick links" />}
        />
      )}
    </SafeAreaView>
  )
}

export default QuickLinks

const styles = StyleSheet.create({})
