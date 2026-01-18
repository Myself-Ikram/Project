import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Text, View, StyleSheet, TouchableOpacity, Image } from 'react-native'
import TabsHome from '.'
import { SafeAreaView } from 'react-native-safe-area-context'
import Committee from './committee'
import { COLORS } from '@/constants/constants'
import SettingsTab from './settings'
import Case from './case'
import { useRouter } from 'expo-router'
import Scan from './scan'
const Tab = createBottomTabNavigator()

const CustomTabBar = ({ state, descriptors, navigation }: any) => {
  const router = useRouter()
  return (
    <View
      style={{
        flexDirection: 'row',
        height: 70,
        backgroundColor: COLORS.primary,
      }}
    >
      {state.routes.slice(0, 2).map((route: any, index: number) => {
        const { options } = descriptors[route.key]
        const label = options.tabBarLabel ?? options.title ?? route.name
        const isFocused = state.index === index

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          })

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params)
          }
        }

        const getIconName = (routeName: string, focused: boolean) => {
          switch (routeName) {
            case 'index':
              return focused ? 'home' : 'home-outline'
            case 'case':
              return focused ? 'briefcase' : 'briefcase-outline'
            default:
              return 'circle'
          }
        }

        return (
          <TouchableOpacity
            key={route.key}
            style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
            onPress={onPress}
          >
            <MaterialCommunityIcons
              name={getIconName(route.name, isFocused)}
              size={24}
              color={isFocused ? '#fff' : 'rgba(255,255,255,0.7)'}
            />
            <Text
              style={{
                color: isFocused ? '#fff' : 'rgba(255,255,255,0.7)',
                fontSize: 12,
              }}
            >
              {label}
            </Text>
          </TouchableOpacity>
        )
      })}

      <View style={{ marginTop: -30 }}>
        <TouchableOpacity
          style={{
            backgroundColor: '#fff',
            width: 70,
            height: 70,
            borderRadius: 35,
            alignItems: 'center',
            justifyContent: 'center',
            elevation: 10,
            shadowColor: '#000',
            shadowOpacity: 0.3,
            shadowRadius: 5,
            borderColor: COLORS.primary,
            borderWidth: 1,
          }}
          onPress={() => navigation.navigate('scan')}
        >
          <Image
            source={require('../../assets/images/scan.png')}
            style={{ height: 30, width: 30 }}
          />
          {/* <MaterialCommunityIcons name="laptop" size={28} color="#6B2A8E" /> */}
        </TouchableOpacity>
      </View>

      {state.routes.slice(2, 4).map((route: any, index: number) => {
        const { options } = descriptors[route.key]
        const label = options.tabBarLabel ?? options.title ?? route.name
        const isFocused = state.index === index + 2

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          })

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params)
          }
        }

        const getIconName = (routeName: string, focused: boolean) => {
          switch (routeName) {
            case 'committee':
              return focused ? 'account-group' : 'account-group-outline'
            case 'settings':
              return focused ? 'cog' : 'cog-outline'
            default:
              return 'circle'
          }
        }

        return (
          <TouchableOpacity
            key={route.key}
            style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
            onPress={onPress}
          >
            <MaterialCommunityIcons
              name={getIconName(route.name, isFocused)}
              size={24}
              color={isFocused ? '#fff' : 'rgba(255,255,255,0.7)'}
            />
            <Text
              style={{
                color: isFocused ? '#fff' : 'rgba(255,255,255,0.7)',
                fontSize: 12,
              }}
            >
              {label}
            </Text>
          </TouchableOpacity>
        )
      })}
    </View>
  )
}

const TabLayout = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.primary }}>
      <Tab.Navigator
        tabBar={(props) => <CustomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
        }}
      >
        <Tab.Screen
          name="index"
          component={TabsHome}
          options={{ title: 'Home' }}
        />
        <Tab.Screen name="case" component={Case} options={{ title: 'Case' }} />
        <Tab.Screen
          name="committee"
          component={Committee}
          options={{ title: 'Committee' }}
        />
        <Tab.Screen
          name="settings"
          component={SettingsTab}
          options={{ title: 'Settings' }}
        />
        <Tab.Screen name="scan" component={Scan} options={{ title: 'Scan' }} />
      </Tab.Navigator>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  tabBar: {
    display: 'flex',
    flexDirection: 'row',
    height: 60,
    borderTopWidth: 0,
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#9c27b0', // Solid background color
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
  },
})

export default TabLayout
