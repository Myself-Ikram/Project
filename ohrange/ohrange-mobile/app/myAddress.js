import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
import { Ionicons, Entypo, MaterialIcons } from '@expo/vector-icons';
import { Colors } from '../constants/styles';
import { router, useLocalSearchParams } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { useEffect } from 'react';
import { delUserAddress, getUserData, updateUserStatus } from '../libs/user';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { useToast } from '../hooks/ToastProvider';

export default function MyAddressScreen() {
    const { showToast } = useToast()
    const navigation = useNavigation()
    const { newUser } = useLocalSearchParams()
    const { userDetails, handlePickAdd, pickAdd, loadCart } = useAuth();
    const [addresses, setAddresses] = useState([]);
    const [selectedAddressIndex, setSelectedAddressIndex] = useState(null);
    const [loading, setLoading] = useState(true);


    const fetchUser = async () => {
        try {
            setLoading(true);
            const id = userDetails?._id;
            const res = await getUserData(id);
            if (res.success) {
                setAddresses(res.data.address || []);
                const findIndex = res.data?.address?.findIndex(i => i?.active);
                setSelectedAddressIndex(findIndex);
            } else {
                showToast(res.message || 'Try Again!', 'error')
            }
        } catch (e) {
            showToast('Please try again!', 'error')
        } finally {
            setLoading(false);
        }
    };


    const handleDelete = async (id) => {
        try {
            const res = await delUserAddress(id, userDetails?.phoneNumber);
            if (res.success) {
                showToast(res.message, 'success')
                fetchUser()
            } else {
                showToast(res.message, 'error')
            }
        } catch (e) {
            showToast('Something went wrong!', 'error')
        }
    }
    const handleUpdateStatus = async () => {
        try {
            const address = addresses?.find((i, idx) => idx === selectedAddressIndex)
            const res = await updateUserStatus(address?._id, userDetails?.phoneNumber, userDetails?._id);
            if (res.success) {
                await loadCart(userDetails?._id)
                handlePickAdd(address)

                navigation.dispatch(
                    CommonActions.reset({
                        index: 0,
                        routes: [{ name: '(tabs)' }],
                    })
                );
            } else {
                showToast(res.message, 'error')
            }
        } catch (e) {
            showToast("Something went wrong!", 'error')
        }
    }

    useEffect(() => {
        fetchUser()
    }, [])
    return (
        <View style={{ flex: 1, backgroundColor: '#eee' }}>
            {/* Header */}
            <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 15,
                justifyContent: 'center',
                backgroundColor: 'white',
                elevation: 10,
            }}>
                {router.canGoBack() && <TouchableOpacity onPress={() => router.back()} style={{ position: 'absolute', left: 10 }}>
                    <Ionicons name="arrow-back" size={24} />
                </TouchableOpacity>}

                <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Delivery Address</Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ borderTopWidth: 10, borderTopColor: '#eee', backgroundColor: 'white' }}>
                {/* Add new address */}
                <TouchableOpacity
                    style={{
                        marginHorizontal: 10,
                        paddingVertical: 15,
                        paddingHorizontal: 10,
                        borderBottomWidth: 1,
                        borderColor: '#eee',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}
                    onPress={() => router.replace({
                        pathname: '/pickAddress', params: {
                            type: 'add',
                            newUser
                        }
                    })}
                >
                    <Text style={{ fontWeight: 'bold' }}>Add a New Address</Text>
                    <Ionicons name="chevron-forward" size={20} />
                </TouchableOpacity>

                {/* Search Box */}
                {/* <View style={{ marginHorizontal: 10 }}>
                    <Text style={{ fontWeight: 'bold', marginVertical: 15 }}>Personal Addresses</Text>
                    <TextInput
                        placeholder="Search For Address"
                        style={{
                            borderWidth: 1,
                            borderColor: '#ccc',
                            borderRadius: 8,
                            paddingHorizontal: 10,
                            height: 45,
                            marginBottom: 20,
                        }}
                    />
                </View> */}

                {/* Address Cards */}
                <View style={{
                    borderTopWidth: 10,
                    borderTopColor: '#eee',
                    paddingHorizontal: 10,
                    paddingTop: 15
                }}>
                    {loading ? (
                        <Text style={{ textAlign: 'center', paddingVertical: 40 }}>Loading addresses...</Text>
                    ) : addresses.length === 0 ? (
                        <Text style={{ textAlign: 'center', paddingVertical: 40, color: '#888' }}>No addresses found.</Text>
                    ) : (
                        addresses.map((item, index) => {
                            const isSelected = selectedAddressIndex === index;

                            return (
                                <TouchableOpacity
                                    key={index}
                                    onPress={() => setSelectedAddressIndex(index)}
                                    activeOpacity={0.8}
                                    style={{
                                        borderWidth: 1,
                                        borderColor: isSelected ? Colors.primaryColor : '#ccc',
                                        backgroundColor: isSelected ? '#f9f9f9' : '#fff',
                                        borderRadius: 12,
                                        padding: 15,
                                        marginBottom: 15,
                                    }}
                                >
                                    {/* Radio button */}
                                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
                                        <MaterialIcons
                                            name={isSelected ? 'radio-button-checked' : 'radio-button-unchecked'}
                                            size={20}
                                            color={isSelected ? Colors.primaryColor : '#aaa'}
                                        />
                                    </View>

                                    <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>{item?.fullName} ({item?.type})</Text>
                                    <Text style={{ marginTop: 5 }}>Phone number: {item.phoneNumber}</Text>
                                    <Text>{item?.houseNo},{item?.area}</Text>
                                    <Text>{item.city}, {item?.state}</Text>
                                    <Text>{item?.country}</Text>

                                    {/* Edit / Remove */}
                                    <View style={{ flexDirection: 'row', marginTop: 15 }}>
                                        <TouchableOpacity
                                            onPress={() => {
                                                router.replace({
                                                    pathname: '/pickAddress',
                                                    params: {
                                                        type: 'edit',
                                                        item: JSON.stringify(item),
                                                        newUser
                                                    }
                                                })
                                            }}
                                            style={{
                                                borderWidth: 1,
                                                borderColor: '#000',
                                                borderRadius: 20,
                                                paddingVertical: 6,
                                                paddingHorizontal: 20,
                                                marginRight: 10
                                            }}
                                        >
                                            <Text>Edit</Text>
                                        </TouchableOpacity>
                                        {!item?.active && <TouchableOpacity
                                            onPress={() => handleDelete(item?._id)}
                                            style={{
                                                borderWidth: 1,
                                                borderColor: '#000',
                                                borderRadius: 20,
                                                paddingVertical: 6,
                                                paddingHorizontal: 20
                                            }}
                                        >
                                            <Text>Remove</Text>
                                        </TouchableOpacity>}
                                    </View>
                                </TouchableOpacity>
                            );
                        })
                    )}
                </View>

            </ScrollView>

            {/* Confirm Button */}
            {selectedAddressIndex !== null && selectedAddressIndex !== addresses?.findIndex(i => i?.active) && <TouchableOpacity
                onPress={() => handleUpdateStatus()}
                style={{
                    margin: 15,
                    backgroundColor: Colors.primaryColor,
                    paddingVertical: 15,
                    borderRadius: 30,
                    alignItems: 'center',
                }}

            >
                <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Confirm</Text>
            </TouchableOpacity>}
        </View>
    );
}
