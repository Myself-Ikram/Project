import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SvgXml } from 'react-native-svg';
import Header from 'components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

// Svg for the car icon
const CarSvg = ({ color = '#000', width = 80, height = 80 }) => {
    const xml = `
    <svg fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="${width}" height="${height}">
      <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.06-4.508c-.287.114-.582.23-.88.342M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 0a3 3 0 1 0-6 0m6 0a3 3 0 0 1 0 6H9m6-6v6a3 3 0 0 1-6 0m6-6a3 3 0 0 0-6 0v6m0 0H3.375a1.125 1.125 0 0 1-1.125-1.125V11.25m17.06-4.508a48.552 48.552 0 0 1 6 0m-6 0a48.552 48.552 0 0 0-6 0" />
    </svg>
    `;
    return <SvgXml xml={xml} width={width} height={height} color={color} />;
};


const InventoryScreen = () => {
    const router = useRouter(); // Add this line

    const carData = [
        {
            title: 'Toyota Camry',
            number: 'AP 28 AU 6563',
            chassis: 'MNPRAT324587KTMT67',
            status: 'Completed',
            statusColor: 'bg-green-500',
        },
        {
            title: 'Toyota Camry',
            number: 'AP 28 AU 6563',
            chassis: 'MNPRAT324587KTMT67',
            status: 'Processing',
            statusColor: 'bg-primary',
        },
        {
            title: 'Toyota Camry',
            number: 'AP 28 AU 6563',
            chassis: 'MNPRAT324587KTMT67',
            status: 'Completed',
            statusColor: 'bg-green-500',
        },
        {
            title: 'Toyota Camry',
            number: 'AP 28 AU 6563',
            chassis: 'MNPRAT324587KTMT67',
            status: 'Floor to sheet',
            statusColor: 'bg-gray-500',
        },
        {
            title: 'Toyota Camry',
            number: 'AP 28 AU 6563',
            chassis: 'MNPRAT324587KTMT67',
            status: 'Floor to sheet',
            statusColor: 'bg-gray-500',
        },
        {
            title: 'Toyota Camry',
            number: 'AP 28 AU 6563',
            chassis: 'MNPRAT324587KTMT67',
            status: 'Completed',
            statusColor: 'bg-green-500',
        },
    ];

    return (
        <SafeAreaView className="flex-1">
            {/* Header */}
            <Header title={'Inventory'} />

            <ScrollView className="p-4">
                {/* Search Bar */}
                <View className="flex-row items-center border border-gray-300 rounded-full px-4 py-2 mb-4">
                    <Ionicons name="search" size={20} color="gray" />
                    <TextInput
                        className="flex-1 ml-2 text-gray-700"
                        placeholder="Search for Car Number Chassis Number"
                        placeholderTextColor="gray"
                    />
                </View>

                {/* Tabs */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
                    <View className="flex-row gap-2">
                        <TouchableOpacity className="bg-primary rounded-full px-4 py-2">
                            <Text className="text-white font-semibold">All(300)</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className="bg-white border border-primary rounded-full px-4 py-2">
                            <Text className="text-primary font-semibold">Processing(250)</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className="bg-white border border-primary rounded-full px-4 py-2">
                            <Text className="text-primary font-semibold">Completed(50)</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>

                {/* Car List */}
                {carData.map((car, index) => (
                    <TouchableOpacity
                        key={index}
                        className="bg-white rounded-xl mb-3 p-4 shadow-sm"
                        style={styles.carCard}
                        // onPress={() => router.push('/vehicleInventory')}
                        onPress={() => router.push('/assetInventory')}
                    >
                        <View className=' absolute top-0 right-0'>
                            <TouchableOpacity className={`${car.statusColor} px-3 py-1 rounded`}>
                                <Text className="text-white text-xs font-semibold">{car.status}</Text>
                            </TouchableOpacity>
                        </View>
                        <View className="flex-row items-center">
                            <View className="mr-4">
                                <CarSvg color="#A9A9A9" />
                            </View>
                            <View className="flex-1">
                                <Text className="font-bold text-lg text-gray-800">{car.title}</Text>
                                <Text className="text-sm text-gray-600">{car.number}</Text>
                                <Text className="text-sm text-gray-600">{car.chassis}</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
};

export default InventoryScreen;

const styles = StyleSheet.create({
    carCard: {
        borderWidth: 1,
        borderColor: '#E6E6E6',
        borderRadius: 12,
    }
});
