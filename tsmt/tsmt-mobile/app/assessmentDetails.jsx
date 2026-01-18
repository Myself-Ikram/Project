import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AuditCard from 'components/AuditCard';
import { Ionicons } from '@expo/vector-icons';
import { cardData } from './(tabs)/home';
import CircularProgress from 'components/CircularProgress';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from 'components/Header';
import { router } from 'expo-router';
const addressData = [
    {
        label: 'L1- Hyderabad',
        address: '# 4-6-787, Krishna Nagar Colony, Bhoiguda Hyderabad, Telangana',
        lastActive: '07/05/2025',
        stats: { total: 20, completed: 10, pending: 6 },
    },
    {
        label: 'L2- Hyderabad',
        address: '# 4-6-787, Raghavendra Colony, Kondapur, Hyderabad, Telangana',
        lastActive: '07/05/2025',
        stats: { total: 20, completed: 10, pending: 6 },
    },
];


const AssessmentDetailsScreen = () => {
    return (
        <SafeAreaView className="flex-1">
            {/* Header */}
            <Header title={'Details'} />

            <ScrollView className="px-4">
                {/* Audit Card */}
                <AuditCard card={cardData[0]} />

                {/* Address Section Title */}
                <View className="mt-2 mb-4">
                    <Text className="text-lg font-bold text-gray-800">Address</Text>
                </View>

                {/* Address Cards */}
                {addressData.map((address, index) => (
                    <View key={index} className="bg-white rounded-xl mb-4 p-4 shadow-sm" style={styles.addressCard}>
                        <View className="flex-row justify-around items-center mb-4">
                            <View className="items-center">
                                <CircularProgress size={50} strokeWidth={5} progress={100} color="#007bff" number={address.stats.total} />
                                <Text className="text-xs text-gray-600">Total</Text>
                            </View>
                            <View className="items-center">
                                <CircularProgress size={50} strokeWidth={5} progress={100} color="#32CD32" number={address.stats.completed} />
                                <Text className="text-xs text-gray-600">Completed</Text>
                            </View>
                            <View className="items-center">
                                <CircularProgress size={50} strokeWidth={5} progress={100} color="#FF6347" number={address.stats.pending} />
                                <Text className="text-xs text-gray-600">Pending</Text>
                            </View>
                        </View>

                        <Text className="text-primary font-bold text-base mt-2">{address.label} <Ionicons name="location-outline" size={14} color="#007bff" /></Text>
                        <Text className="text-gray-600 text-sm">{address.address}</Text>
                        <Text className="text-gray-500 text-xs mt-1">Last Active <Text className="font-semibold">{address.lastActive}</Text></Text>

                        <View className="flex-row justify-end mt-4">
                            <TouchableOpacity onPress={() => {
                                router.push('inventory')
                            }} className="bg-primary px-8 py-2 rounded-full">
                                <Text className="text-white font-semibold">Audit</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}
            </ScrollView>

            {/* Complete Audit Button */}
            <View className="p-4 bg-white">
                <TouchableOpacity className="bg-green-600 rounded-full py-4 items-center">
                    <Text className="text-white font-bold text-base">Complete Audit</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default AssessmentDetailsScreen;

const styles = StyleSheet.create({

    card: {
        borderLeftWidth: 8,
        borderRadius: 12,
    },
    addressCard: {
        borderWidth: 1,
        borderColor: '#E6E6E6',
        borderRadius: 12,
    }
});
