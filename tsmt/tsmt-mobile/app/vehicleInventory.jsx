import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Image } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import Header from 'components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';

const car = {
    title: 'Toyota Camry',
    number: 'AP 28 AU 6563',
    chassis: 'MNPRAT324587KTMT67',
    status: 'Completed',
    statusColor: 'bg-green-500',
};

const initialAuditItems = [
    {
        label: 'Vin / Chassis No',
        required: true,
        value: 'MNPRAT324587KTMT67',
        image: 'https://imgd.aeplcdn.com/0x0/cw/ec/39085/Audi-A4-Right-Front-Three-Quarter-151982.jpg',
        isText: true,
    },
    {
        label: 'Front car Image',
        required: true,
        image: null,
    },
    {
        label: 'Stepney',
        required: false,
        image: null,
    },
    {
        label: 'Tool Kit',
        required: false,
        image: null
    },
    {
        label: 'Speedo meter reading',
        required: false,
        image: null
    },
    {
        label: 'Battery',
        required: false,
        image: null
    },
    {
        label: 'Bumper Damage',
        required: false,
        image: null
    },
    {
        label: 'Mirror/Windshield damage',
        required: false,
        image: null
    },
    {
        label: 'Prominent scratches on body',
        required: false,
        image: null
    },
    {
        label: 'Body Damage',
        required: false,
        image: null
    },
];

const VehicleInventoryScreen = () => {
    const [auditItems, setAuditItems] = useState(initialAuditItems);
    const [remarks, setRemarks] = useState('');


    // Image picker for checklist items
    const handleImagePick = async (index) => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permissionResult.granted) {
            alert("You've refused to allow this app to access your photos!");
            return;
        }
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });
        if (!result.canceled) {
            const newItems = [...auditItems];
            newItems[index].image = result.assets[0].uri;
            setAuditItems(newItems);
        }
    };


    return (
        <SafeAreaView className="flex-1 bg-[#F7F7F7]">
            <Header title="Inventory Audit" />
            <ScrollView contentContainerStyle={{ paddingBottom: 32 }} className="px-4">
                {/* Car Card */}
                <View className="bg-white rounded-xl mb-4 p-4 shadow-sm relative">
                    <View className="absolute top-2 right-2">
                        <View className={`${car.statusColor} px-3 py-1 rounded`}>
                            <Text className="text-white text-xs font-semibold">{car.status}</Text>
                        </View>
                    </View>
                    <View className="flex-row items-center">
                        <View className="mr-4">
                            <MaterialIcons name="directions-car" size={48} color="#A9A9A9" />
                        </View>
                        <View className="flex-1">
                            <Text className="font-bold text-lg text-gray-800">{car.title}</Text>
                            <Text className="text-sm text-gray-600">{car.number}</Text>
                            <Text className="text-sm text-gray-600">{car.chassis}</Text>
                        </View>
                    </View>
                </View>


                {/* Checklist */}
                {auditItems.map((item, idx) => (
                    <View key={idx} className="bg-white rounded-xl mb-3 p-3 shadow-sm">
                        <View className="flex-row items-center justify-between mb-2">
                            <View className="flex-row items-center">
                                <Text className="font-bold text-base text-gray-800">
                                    {item.label}
                                    {item.required && <Text className="text-red-500"> *</Text>}
                                </Text>
                                {/* Green tick only if image/text is present */}
                                {((item.isText && item.value) || (!item.isText && item.image)) && (
                                    <Ionicons name="checkmark-circle" size={18} color="#4CAF50" style={{ marginLeft: 4 }} />
                                )}
                            </View>
                            {item.isText && (
                                <TouchableOpacity>
                                    <Ionicons name="copy-outline" size={20} color="#007AFF" />
                                </TouchableOpacity>
                            )}
                        </View>
                        <View className="flex-row items-center">
                            {item.isText ? (
                                <TextInput
                                    className="border border-gray-300 rounded-lg px-3 py-2 text-base text-gray-800 bg-gray-100 flex-1"
                                    value={item.value}
                                />
                            ) : (
                                <TouchableOpacity
                                    className="w-[90px] h-[70px] rounded-lg bg-gray-100 justify-center items-center overflow-hidden"
                                    onPress={() => handleImagePick(idx)}
                                    activeOpacity={0.7}
                                >
                                    {item.image ? (
                                        <Image source={{ uri: item.image }} className="w-full h-full rounded-lg" resizeMode="cover" />
                                    ) : (
                                        <Ionicons name="camera" size={32} color="#BDBDBD" />
                                    )}
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                ))}


                {/* Remarks */}
                <View className="mt-4">
                    <Text className="font-bold text-base text-gray-800 mb-2">Remarks</Text>
                    <TextInput
                        className="border border-gray-300 rounded-lg px-3 py-2 text-base text-gray-800 bg-white min-h-[60px] text-top"
                        placeholder="Enter remarks"
                        placeholderTextColor="#A9A9A9"
                        value={remarks}
                        onChangeText={setRemarks}
                        multiline
                        numberOfLines={3}
                    />
                </View>


                {/* Complete Audit Button */}
                <TouchableOpacity className="bg-blue-600 rounded-full py-4 items-center mt-7 mb-4 shadow-md">
                    <Text className="text-white font-bold text-lg">Complete Audit</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};


export default VehicleInventoryScreen;
