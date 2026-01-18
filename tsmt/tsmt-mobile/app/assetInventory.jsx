import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Image } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import Header from 'components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';

const asset = {
    title: 'AC',
    serial: 'MNTRA123YU',
    status: 'Completed',
    statusColor: 'bg-green-500',
    image: 'https://cdn-icons-png.flaticon.com/512/1055/1055687.png',
};

const initialAuditItems = [
    {
        label: 'Asset Photo',
        required: true,
        image: null,
        gps: '',
        datetime: '',
        isText: false,
    },
    {
        label: 'Serial Number/Bar code',
        required: true,
        value: 'MNTRA123YU',
        image: null,
        isText: true,
    },
    {
        label: 'Damages/Scratches',
        required: true,
        image: null,
        isText: false,
    },
];

const AssetInventoryScreen = () => {
    const [auditItems, setAuditItems] = useState(initialAuditItems);
    const [remarks, setRemarks] = useState('');

    const handleImagePick = async (itemIdx) => {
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
            newItems[itemIdx].image = result.assets[0].uri;
            setAuditItems(newItems);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-[#F7F7F7]">
            <Header title="Inventory Audit" />
            <ScrollView contentContainerStyle={{ paddingBottom: 32 }} className="px-4">
                {/* Asset Card - same as vehicleInventory */}
                <View className="bg-white rounded-xl mb-4 p-4 shadow-sm relative">
                    <View className="absolute top-2 right-2">
                        <View className={`${asset.statusColor} px-4 py-1 rounded-lg`}>
                            <Text className="text-white text-base font-semibold">{asset.status}</Text>
                        </View>
                    </View>
                    <View className="flex-row items-center">
                        <View className="mr-4">
                            <Image
                                source={{ uri: asset.image }}
                                className="w-16 h-16 rounded-full bg-gray-100"
                                resizeMode="cover"
                            />
                        </View>
                        <View className="flex-1">
                            <Text className="font-bold text-2xl text-gray-800">{asset.title}</Text>
                            <Text className="text-base text-gray-700">{asset.serial}</Text>
                        </View>
                    </View>
                </View>

                {/* Checklist */}
                {auditItems.map((item, idx) => (
                    <View key={idx} className="bg-white rounded-xl mb-4 p-4 shadow-sm">
                        <View className="flex-row items-center mb-2">
                            <Text className="font-bold text-base text-gray-800">
                                {item.label}
                                {item.required && <Text className="text-red-500">*</Text>}
                            </Text>
                            {(
                                (item.isText && item.value) ||
                                (!item.isText && !!item.image)
                            ) && (
                                    <Ionicons name="checkmark-circle" size={20} color="#4CAF50" className="ml-2" />
                                )}
                        </View>
                        {/* Serial Number/Bar code input - match vehicleInventory style */}
                        {item.isText ? (
                            <>
                                <TextInput
                                    className="border border-gray-300 rounded-lg px-3 py-2 text-base text-gray-800 bg-gray-100 flex-1 mb-5"
                                    value={item.value}
                                    placeholder="Enter Serial Number/Bar code"
                                />
                                <TouchableOpacity
                                    className="w-[90px] h-[70px] rounded-lg bg-gray-100 justify-center items-center overflow-hidden"
                                    onPress={() => handleImagePick(idx)}
                                    activeOpacity={0.7}
                                >
                                    {item.image ? (
                                        <Image
                                            source={{ uri: item.image }}
                                            className="w-full h-full rounded-lg"
                                            resizeMode="cover"
                                        />
                                    ) : (
                                        <Ionicons name="camera" size={32} color="#BDBDBD" />
                                    )}
                                </TouchableOpacity>
                            </>
                        ) : (
                            <View>
                                <TouchableOpacity
                                    className="w-[90px] h-[70px] rounded-lg bg-gray-100 justify-center items-center overflow-hidden"
                                    onPress={() => handleImagePick(idx)}
                                    activeOpacity={0.7}
                                >
                                    {item.image ? (
                                        <Image
                                            source={{ uri: item.image }}
                                            className="w-full h-full rounded-lg"
                                            resizeMode="cover"
                                        />
                                    ) : (
                                        <Ionicons name="camera" size={32} color="#BDBDBD" />
                                    )}
                                </TouchableOpacity>
                                {idx === 0 && (
                                    <View className="mt-1">
                                        <Text className="text-xs text-gray-700 font-semibold">GPS:</Text>
                                        <Text className="text-xs text-gray-700 font-semibold">Date&Time:</Text>
                                    </View>
                                )}
                            </View>
                        )}
                    </View>
                ))}

                {/* Remarks */}
                <View className="mt-2">
                    <Text className="font-bold text-base text-gray-800 mb-2">Remarks</Text>
                    <TextInput
                        className="border border-blue-400 rounded-xl px-3 py-2 text-base text-gray-800 bg-white min-h-[60px] text-top"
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

export default AssetInventoryScreen;