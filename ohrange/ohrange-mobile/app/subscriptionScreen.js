import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '../constants/styles';

export default function SubscribeScreen() {
    const router = useRouter()
    const [schedule, setSchedule] = useState('Daily');
    const [quantity, setQuantity] = useState(2);

    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            {/* Header */}
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 15, borderBottomWidth: 1, borderColor: '#eee' }}>
                <TouchableOpacity style={{ position: 'absolute', left: 10 }} onPress={() => {
                    router.back()
                }} >
                    <Ionicons name="arrow-back" size={24} />
                </TouchableOpacity>
                <Text style={{ fontSize: 18, fontWeight: 'bold', marginLeft: 20 }}>Subscribe</Text>
            </View>

            <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
                {/* Product Info */}
                <View style={{ flexDirection: 'row', padding: 15, paddingBottom: 0 }}>
                    <Image source={require('../assets/images/fruits.png')} style={{ width: 80, height: 80 }} />
                    <View style={{ flex: 1, marginLeft: 15 }}>
                        <Text style={{ fontWeight: 'bold', fontSize: 14 }}>Heritage Daily health Toned Milk</Text>
                        <Text style={{ fontSize: 12, color: 'green', marginVertical: 4 }}>500ml</Text>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                        <Text style={{ fontSize: 10, color: '#999', textDecorationLine: 'line-through' }}>MRP: 54</Text>
                        <Text style={{ fontWeight: 'bold', fontSize: 16 }}>₹44</Text>
                    </View>
                </View>

                {/* Offer */}
                <View style={{ backgroundColor: Colors.lightGreen, paddingHorizontal: 20, paddingVertical: 10, margin: 15, borderRadius: 10, flexDirection: 'row', alignItems: 'center' }}>
                    <Ionicons name="pricetag" size={16} color="green" style={{ marginRight: 8 }} />
                    <Text style={{ fontSize: 12 }}>
                        Offer prices are valid only until <Text style={{ fontWeight: 'bold' }}>01/03/2025</Text>. Full prices will apply on orders after this date.
                    </Text>
                </View>

                {/* Schedule Selection */}
                <View style={{ padding: 15, borderTopWidth: 8, borderBottomWidth: 10, borderColor: '#eee' }}>
                    <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 12 }}>Choose schedule</Text>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        {['Daily', 'Alternate Day', 'Custom'].map((item) => (
                            <TouchableOpacity
                                key={item}
                                onPress={() => setSchedule(item)}
                                style={{
                                    flex: 1,
                                    padding: 10,
                                    backgroundColor: '#f5f5f5',
                                    borderRadius: 8,
                                    marginHorizontal: 4,
                                    borderWidth: 1,
                                    borderColor: schedule === item ? '#4CAF50' : '#ccc',
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: 6
                                }}
                            >
                                <Ionicons name={schedule === item ? "radio-button-on" : "radio-button-off"} color={schedule === item ? "green" : "gray"} size={16} />
                                <Text>{item}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Quantity & Dates */}
                <View style={{ padding: 15, borderBottomWidth: 10, borderColor: '#eee' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Text style={{ fontWeight: 'bold', marginBottom: 15, fontSize: 16 }}>Quantity</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 15 }}>
                            <TouchableOpacity onPress={() => setQuantity(q => Math.max(1, q - 1))} style={{ padding: 6, backgroundColor: '#eee', borderRadius: 50 }}>
                                <FontAwesome5 name="minus" size={12} />
                            </TouchableOpacity>
                            <Text style={{ fontSize: 16 }}>{quantity}</Text>
                            <TouchableOpacity onPress={() => setQuantity(q => q + 1)} style={{ padding: 6, backgroundColor: Colors.primaryColor, borderRadius: 50 }}>
                                <FontAwesome5 name="plus" size={12} color="#fff" />
                            </TouchableOpacity>
                        </View>

                    </View>

                    <View style={{ marginTop: 15, gap: 10 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                            <Text >Starting Date</Text>
                            <View style={{ flexDirection: 'row', gap: 10 }}>
                                <Ionicons name="calendar-outline" size={16} color="#444" />
                                <Text style={{ fontWeight: 'bold' }}>02-03-2025</Text>
                            </View>
                        </View>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Text >Ending Date</Text>

                            <View style={{ flexDirection: 'row', gap: 10 }}>
                                <Ionicons name="calendar-outline" size={16} color="#444" />
                                <Text style={{ fontWeight: 'bold', }}>10-03-2025</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Info Cards */}
                <View style={{ padding: 15, gap: 10 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Ionicons name="car-outline" size={18} color="green" style={{ marginRight: 10, backgroundColor: Colors.lightGreen, padding: 5, borderRadius: 10 }} />
                        <Text style={{ fontSize: 12 }}>Your order will be delivered on the scheduled day</Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Ionicons name="wallet-outline" size={18} color="green" style={{ marginRight: 10, backgroundColor: Colors.lightGreen, padding: 5, borderRadius: 10 }} />
                        <Text style={{ fontSize: 12 }}>Amount will be deducted from the wallet on the day of delivery</Text>
                    </View>
                </View>

                {/* Delivery Slot */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 15, borderTopWidth: 10, borderBottomWidth: 10, borderColor: '#eee' }}>
                    <Text>Delivery Slot</Text>
                    <Text style={{ fontWeight: 'bold' }}>04:00 - 07:00AM</Text>
                </View>

                {/* Delivery Address */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 15 }}>
                    <Text>Delivery To</Text>
                    <TouchableOpacity onPress={() => {
                        router.push('/myAddress')
                    }}>
                        <Text style={{ fontWeight: 'bold', color: Colors.primaryColor }}>Add Address</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

            {/* Button */}
            <View style={{
                position: 'absolute',
                bottom: 10,
                left: 20,
                right: 20,
                backgroundColor: Colors.primaryColor,
                paddingVertical: 15,
                borderRadius: 30,
                alignItems: 'center',
            }}>
                <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold' }}>Add Subscription</Text>
            </View>
        </View>
    );
}
