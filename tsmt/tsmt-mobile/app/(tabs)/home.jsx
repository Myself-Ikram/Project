import AuditCard from 'components/AuditCard';
import React from 'react';
import { View, Text, ScrollView, StatusBar, TouchableOpacity, Pressable, Dimensions, SafeAreaView } from 'react-native';


const HomeScreen = () => {
    const assessments = [
        { label: 'Assigned', value: 60, color: 'bg-blue-600', textColor: 'text-blue-600' },
        { label: 'Pending', value: 30, color: 'bg-red-500', textColor: 'text-red-500' },
        { label: 'Completed', value: 30, color: 'bg-green-600', textColor: 'text-green-600' },
    ];


    return (
        <SafeAreaView className="flex-1">

            {/* Header Section */}
            <View className=" bg-primary h-40" style={{ paddingBottom: 60, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 }}>
                <View className="flex-row justify-around absolute bottom-[-40] left-0 right-0 px-4">
                    {assessments.map((item, index) => (
                        <View key={index} className="flex-1 mx-2 bg-white rounded-xl overflow-hidden" style={{ elevation: 10 }}>
                            <View className={`h-3 rounded mx-5 mt-2 ${item.color}`} />
                            <View className="p-4">
                                <Text className="font-bold text-lg text-gray-700">{item.label}</Text>
                                <Text className="text-2xl font-bold text-black mt-2 text-right">{item.value}</Text>
                            </View>
                        </View>
                    ))}
                </View>
            </View>

            <ScrollView className="mt-16 px-4 ">
                {/* Latest Assessments Header */}
                <View className="flex-row justify-between items-center mb-3 mt-4 ">
                    <Text className="text-lg font-bold text-primary">Latest Assessments</Text>
                    <Text className="text-primary font-medium">View all</Text>
                </View>

                {/* Tabs */}
                <View className="flex-row space-x-2 mb-4 gap-2">
                    <TouchableOpacity className="bg-primary rounded-full px-4 py-2">
                        <Text className="text-white font-semibold">All</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="border border-gray-300 rounded-full px-4 py-2">
                        <Text className="text-gray-600 font-semibold">Processing</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="border border-gray-300 rounded-full px-4 py-2">
                        <Text className="text-gray-600 font-semibold">Completed</Text>
                    </TouchableOpacity>
                </View>

                {/* Audit Cards */}
                {cardData.map((card, index) => (
                    <AuditCard card={card} key={index} />
                ))}
            </ScrollView>
        </SafeAreaView>
    );
};

export default HomeScreen;



export const cardData = [
    {
        title: 'Vehicle Audit',
        subtitle: 'Inventory',
        status: 'Processing',
        statusColor: 'bg-primary',
        total: 300,
        completed: 50,
        pending: 250,
        progress: 60,
        progressColor: '#A0522D', // SaddleBrown
        borderColor: 'border-orange-400',
    },
    {
        title: 'Heavy Equipment Audit',
        subtitle: 'Assets',
        status: 'Completed',
        statusColor: 'bg-green-600',
        total: 300,
        completed: 50,
        pending: 250,
        progress: 20,
        progressColor: '#228B22', // ForestGreen
        borderColor: 'border-green-600',
    },
];