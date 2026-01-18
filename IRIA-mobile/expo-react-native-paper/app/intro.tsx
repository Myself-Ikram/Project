import React from 'react'
import { View, Text, Dimensions } from 'react-native'
import { useRouter } from 'expo-router'
import { PanGestureHandler } from 'react-native-gesture-handler'
import Animated, {
  useAnimatedGestureHandler,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
} from 'react-native-reanimated'
import { COLORS, FONT } from '@/constants/constants'
import { Image } from 'expo-image'

const { width } = Dimensions.get('window')
const SWIPE_WIDTH = width - 40

export default function Intro() {
  const router = useRouter()
  const translateX = useSharedValue(0)

  const onSwipeComplete = () => {
    router.replace('/login')
  }

  const gestureHandler = useAnimatedGestureHandler({
    onActive: (event) => {
      if (event.translationX >= 0 && event.translationX <= SWIPE_WIDTH - 60) {
        translateX.value = event.translationX
      }
    },
    onEnd: () => {
      if (translateX.value > SWIPE_WIDTH - 100) {
        runOnJS(onSwipeComplete)()
      } else {
        translateX.value = withSpring(0)
      }
    },
  })

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }))

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'white',
        // justifyContent: 'center',
        // alignItems: 'center',
        padding: 20,
      }}
    >
      <View style={{ justifyContent: 'center', flex: 1, alignItems: 'center' }}>
        {/* Logo Animation */}
        <Image
          source={require('../assets/images/logo-animation.gif')}
          style={{ marginBottom: 60, height: 200, width: 200 }}
          // resizeMode="contain"
        />
        <View style={{ display: 'flex', alignItems: 'center' }}>
          <Text
            style={{ fontSize: 20, fontWeight: 'bold', color: COLORS.primary }}
          >
            Welcome to Empowering Radiology
          </Text>
          <Text
            style={{ fontSize: 16, fontWeight: 'bold', color: COLORS.primary }}
          >
            Seeing Beyond, Healing Within.
          </Text>
        </View>
      </View>
      {/* Swipe Slider */}
      <View
        style={{
          width: SWIPE_WIDTH,
          height: 60,
          backgroundColor: COLORS.primary,
          borderRadius: 30,
          alignItems: 'center',
          //   justifyContent: 'center',
          paddingHorizontal: 20,
          flexDirection: 'row',
          marginBottom: 50,
        }}
      >
        <PanGestureHandler onGestureEvent={gestureHandler}>
          <Animated.View
            style={[
              {
                width: 50,
                height: 50,
                backgroundColor: 'white',
                borderRadius: 25,
                justifyContent: 'center',
                alignItems: 'center',
                position: 'absolute',
                zIndex: 10,
                left: 5,
              },
              animatedStyle,
            ]}
          >
            <View
              style={{
                height: 30,
                width: 30,
                backgroundColor: COLORS.primary,
                borderRadius: 15,
              }}
            ></View>
          </Animated.View>
        </PanGestureHandler>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              textAlign: 'center',
              color: 'white',
              fontWeight: 'bold',
              fontSize: 16,
              flex: 1,
            }}
          >
            Swipe For Next
          </Text>
          <Image
            source={require('../assets/images/icons/arrow-swipe.png')}
            style={{ height: 10, width: 10, position: 'absolute', right: 5 }}
          />
        </View>
      </View>
    </View>
  )
}
