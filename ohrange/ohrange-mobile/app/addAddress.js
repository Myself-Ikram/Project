import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/styles';
import { router, useLocalSearchParams } from 'expo-router';
import { addUserAddress, editUserAddress } from '../libs/user';
import { BackHandler } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../hooks/ToastProvider';

export default function AddAddressScreen() {
    const { userDetails, pickAdd, handlePickAdd } = useAuth()
    const { showToast } = useToast()
    const params = useLocalSearchParams();
    const details = params?.details ? JSON.parse(params.details) : {};
    const lat = params?.lat;
    const lng = params?.lng;
    const type = params?.type;
    const item = params?.item ? JSON.parse(params.item) : null;


    const [country] = useState('India');
    const [fullName, setFullName] = useState('');
    const [mobile, setMobile] = useState('');
    const [flatDetails, setFlatDetails] = useState('');
    const [areaDetails, setAreaDetails] = useState('');
    const [landmark, setLandmark] = useState('');
    const [pincode, setPincode] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const [addressType, setAddressType] = useState('Home'); // Default

    useEffect(() => {
        // Values from reverse geocoding
        setCity(details?.city || details?.district || '');
        setPincode(details?.postalCode || '');
        setFlatDetails(details?.name || '');
        setAreaDetails(
            details?.formattedAddress?.split(details?.city)?.[0]?.split(`${details?.name},`)?.[1] || ''
        );

        // If editing, use values from the previous address object
        if (type === 'edit' && item) {
            setFullName(item.fullName || '');
            setMobile(item.phoneNumber || '');
            setLandmark(item.landmark || '');
            setState(item.state || '');
            setAddressType(item.type || 'Home');
        }
    }, []);


    const handleSubmit = async () => {
        // Validation
        if (
            !fullName ||
            !mobile ||
            !flatDetails ||
            !areaDetails ||
            !city ||
            !state ||
            !pincode ||
            !landmark
        ) {
            showToast('All fields are required', 'warning')
            return;
        }
        let payload
        let response

        if (type === 'add') {
            payload = {
                phoneNumber: userDetails?.phoneNumber,
                newAddress: {
                    type: addressType,
                    fullName,
                    phoneNumber: mobile,
                    houseNo: flatDetails,
                    area: areaDetails,
                    city,
                    state,
                    pincode,
                    landmark,
                    latitude: lat,
                    longitude: lng
                },
            };
            response = await addUserAddress(payload);

        } else {
            payload = {
                phoneNumber: userDetails?.phoneNumber,
                updatedAddress: {
                    type: addressType,
                    fullName,
                    phoneNumber: mobile,
                    houseNo: flatDetails,
                    area: areaDetails,
                    city,
                    state,
                    pincode,
                    landmark,
                    latitude: lat,
                    longitude: lng
                },
                addressId: item?._id
            };
            response = await editUserAddress(payload);
        }



        if (response.success) {
            if (item?.active) {
                const data = {
                    ...item, type: addressType,
                    fullName,
                    phoneNumber: mobile,
                    houseNo: flatDetails,
                    area: areaDetails,
                    city,
                    state,
                    pincode,
                    landmark,
                    latitude: lat,
                    longitude: lng, active: true
                }
                handlePickAdd(data)
            }
            if (params?.newUser !== "true") {
                router.replace({ pathname: 'myAddress', params: { newUser: false } })
            } else {
                router.replace({
                    pathname: 'auth/askLocation',

                });
            }
            showToast(response.message, 'success')
            // router.back();
        } else {
            showToast(response.message, 'error')
        }
    };
    useFocusEffect(
        React.useCallback(() => {
            const onBackPress = () => {
                router.replace('/myAddress'); // navigate to myAddress screen
                return true; // prevent default behavior
            };

            BackHandler.addEventListener('hardwareBackPress', onBackPress);

            return () => BackHandler.removeEventListener('hardwareBackPress', onBackPress);
        }, [])
    );

    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            {/* Header */}
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    padding: 15,
                    justifyContent: 'center',
                    backgroundColor: 'white',
                    elevation: 10,
                }}
            >
                <TouchableOpacity onPress={() => router.replace('/myAddress')} style={{ position: 'absolute', left: 10 }}>
                    <Ionicons name="arrow-back" size={24} />
                </TouchableOpacity>
                <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Add Address</Text>
            </View>

            <ScrollView contentContainerStyle={{ padding: 15, borderTopWidth: 10, borderTopColor: '#eee' }}>
                <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>Add a new address</Text>
                <View style={readonlyBox}>
                    <Text>{country}</Text>
                </View>

                {/* Full Name */}
                <Text style={label}>Full name (First and Last name)</Text>
                <InputField value={fullName} setValue={setFullName} placeholder="Full Name" />

                {/* Mobile */}
                <Text style={label}>Mobile number</Text>
                <InputField value={mobile} setValue={setMobile} placeholder="Mobile number" keyboardType="numeric" />

                {/* Flat */}
                <Text style={label}>Flat, House no., Building, Company, Apartment</Text>
                <TextInput style={inputBox} value={flatDetails} onChangeText={setFlatDetails} />

                {/* Area */}
                <Text style={label}>Area, Street, Sector, Village</Text>
                <TextInput style={inputBox} value={areaDetails} onChangeText={setAreaDetails} />

                {/* Landmark */}
                <Text style={label}>Landmark</Text>
                <TextInput
                    style={inputBox}
                    placeholder="E.g. near apollo hospital"
                    value={landmark}
                    onChangeText={setLandmark}
                />

                {/* Pincode and City */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 }}>
                    <View style={{ flex: 1, marginRight: 10 }}>
                        <Text style={label}>Pincode</Text>
                        <TextInput
                            style={inputBox}
                            placeholder="6-digit Pincode"
                            keyboardType="numeric"
                            value={pincode}
                            onChangeText={setPincode}
                        />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={label}>Town/City</Text>
                        <TextInput style={inputBox} value={city} onChangeText={setCity} />
                    </View>
                </View>

                {/* State */}
                <Text style={[label, { marginTop: 15 }]}>State</Text>
                <TextInput style={inputBox} value={state} onChangeText={setState} />

                {/* Address Type */}
                <Text style={[label, { marginTop: 15 }]}>Type</Text>
                <View style={{ flexDirection: 'row', marginBottom: 10 }}>
                    {['Home', 'Work'].map((type) => (
                        <TouchableOpacity
                            key={type}
                            onPress={() => setAddressType(type)}
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                marginRight: 20,
                            }}
                        >
                            <View
                                style={{
                                    width: 18,
                                    height: 18,
                                    borderRadius: 9,
                                    borderWidth: 2,
                                    borderColor: Colors.primaryColor,
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginRight: 5,
                                }}
                            >
                                {addressType === type && (
                                    <View
                                        style={{
                                            width: 10,
                                            height: 10,
                                            backgroundColor: Colors.primaryColor,
                                            borderRadius: 5,
                                        }}
                                    />
                                )}
                            </View>
                            <Text>{type}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Confirm Button */}
                <TouchableOpacity
                    onPress={handleSubmit}
                    style={{
                        marginTop: 30,
                        backgroundColor: Colors.primaryColor,
                        paddingVertical: 15,
                        borderRadius: 30,
                        alignItems: 'center',
                    }}
                >
                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Confirm Location</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}

const readonlyBox = {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 10,
    height: 50,
    justifyContent: 'center',
    backgroundColor: '#eee',
};

const inputBox = {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    height: 50,
    paddingHorizontal: 10,
};

const label = {
    fontWeight: 'bold',
    marginBottom: 5,
};

function InputField({ value, setValue, placeholder, keyboardType = 'default' }) {
    return (
        <View
            style={{
                flexDirection: 'row',
                alignItems: 'center',
                borderWidth: 1,
                borderColor: '#ccc',
                borderRadius: 8,
                marginBottom: 15,
                paddingHorizontal: 10,
            }}
        >
            <TextInput
                placeholder={placeholder}
                value={value}
                onChangeText={setValue}
                style={{ flex: 1, height: 50 }}
                keyboardType={keyboardType}
            />
            {value !== '' && (
                <TouchableOpacity onPress={() => setValue('')}>
                    <Ionicons name="close" size={20} color="#aaa" />
                </TouchableOpacity>
            )}
        </View>
    );
}
