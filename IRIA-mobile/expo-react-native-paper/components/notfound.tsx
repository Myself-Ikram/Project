import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Image } from 'expo-image'
import { COLORS } from '@/constants/constants'

const NotFound = ({ title }: { title: string }) => {
  return (
    <View style={styles.outerContainer}>
      <View style={styles.card}>
        <Image
          source={require('../assets/images/logo-animation.gif')}
          style={styles.logo}
          contentFit="contain"
        />
        <Text style={styles.text}>Sorry, no {title} found!</Text>
      </View>
    </View>
  )
}

export default NotFound

const styles = StyleSheet.create({
  outerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 500,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    paddingVertical: 32,
    paddingHorizontal: 32,
    alignItems: 'center',
    elevation: 8,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  text: {
    fontSize: 14,
    // color: '#888',
    // fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
})
