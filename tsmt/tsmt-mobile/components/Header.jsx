import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'

const Header = ({ title }) => {
    return (
        <View className="flex-row justify-center items-center px-4 py-4 bg-white shadow-sm" style={styles.header}>
            <TouchableOpacity className=' absolute left-3' onPress={() => {
                router.back()
            }}>
                <Ionicons name="arrow-back" size={24} color="#000" />
            </TouchableOpacity>
            <Text className="text-primary font-bold text-xl">{title}</Text>
            {/* <TouchableOpacity>
                    <Ionicons name="ellipsis-vertical" size={24} color="#000" />
                </TouchableOpacity> */}
        </View>
    )
}

export default Header

const styles = StyleSheet.create({
    header: {
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
        marginBottom: 10,
        elevation: 10
    },
})