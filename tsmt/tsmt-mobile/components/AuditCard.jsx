import { View, TouchableOpacity, Text, Pressable } from "react-native"
import CircularProgress from "./CircularProgress"
import { Ionicons, Feather } from '@expo/vector-icons';
import { router } from "expo-router";

export const AuditCard = ({ card }) => {
    return (<View className={`bg-white rounded-xl ${card.borderColor} mb-4 p-4 shadow-sm`} style={{ borderWidth: 1 }}>
        <View className="flex-row justify-between items-start">
            <View>
                <Text className="text-lg text-primary font-bold">{card.title}</Text>
                <Text className="text-gray-500">{card.subtitle}</Text>
            </View>
            <View className="flex items-center">
                <TouchableOpacity className={`${card.statusColor} px-3 py-1 rounded-full mr-2`}>
                    <Text className="text-white text-xs font-semibold">{card.status}</Text>
                </TouchableOpacity>
                {card.status === 'Completed' && (
                    <Text className="text-gray-400 text-xs mt-1">04/05/2025</Text>
                )}
                {card.status === 'Processing' && (
                    <Text className="text-gray-400 text-xs mt-1">05/05/2025</Text>
                )}
            </View>
        </View>

        <View className="flex-row justify-between items-center mt-3">
            <View>
                <Text className=" text-gray-800">
                    Total Audit <Text className="font-semibold text-black">{card.total}</Text>
                </Text>
                <Text className=" text-gray-800">
                    Completed Audit <Text className="font-semibold text-black">{card.completed}</Text>
                </Text>
                <Text className=" text-gray-800">
                    Pending Audit <Text className="font-semibold text-black">{card.pending}</Text>
                </Text>
            </View>
            <CircularProgress
                size={60}
                strokeWidth={8}
                progress={card.progress}
                color={card.progressColor}
            />
        </View>

        <View className="h-px bg-gray-200 my-4" />

        <View className="flex-row justify-between items-center">
            <View>
                <Text className="text-xs text-gray-500">Client Company Name</Text>
                <View className="flex-row items-center gap-1">
                    <Text className="text-xs font-semibold text-gray-800">Assigned Manager: Karthik</Text>
                    <View className="bg-blue-100 p-1 rounded-full">
                        <Feather name="phone" size={10} color="#007bff" />
                    </View>
                </View>
            </View>
            <Pressable className="p-2" onPress={() => {
                router.push('assessmentDetails')
            }}>
                <View className="bg-primary w-8 h-8 rounded-full items-center justify-center">
                    <Ionicons name="arrow-forward" size={20} color="white" />
                </View>
            </Pressable>
        </View>
    </View>)
}

export default AuditCard