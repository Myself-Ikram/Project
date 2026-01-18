import React from 'react'
import { View, StyleSheet } from 'react-native'
import { Image } from 'expo-image'

const Loading = () => {
  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/images/logo-animation.gif')}
        style={styles.logo}
        contentFit="contain"
      />
    </View>
  )
}

export default Loading

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    height: 500,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 120,
    height: 120,
  },
})
