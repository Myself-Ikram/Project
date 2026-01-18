import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    Image,
    Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import { Colors } from '../../constants/styles';
import { getUserData, updateUserStatus } from '../../libs/user';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../hooks/ToastProvider';

export default function SelectAddressScreen() {
    const { showToast } = useToast()
    const { userDetails, handlePickAdd, loadCart } = useAuth();
    const { user } = useLocalSearchParams();           // came from previous screen
    const userData = JSON.parse(user || '{}');
    const [addresses, setAddresses] = useState([]);
    /** --------------------------------------------------
     *  INITIAL FETCH & LOCAL STATE
     *  -------------------------------------------------- */
    useEffect(() => {
        if (userData?.address?.length) setAddresses(userData.address);
        fetchUser();
    }, []);

    const fetchUser = async () => {
        try {
            const id = userDetails?._id;
            const res = await getUserData(id);
            if (res.success) {
                setAddresses(res.data.address || []);
            } else {
                Alert.alert('Error', res.message);
                showToast(res.message, 'error', 3000); // Auto-dismiss after 3s

            }
        } catch (e) {
            showToast('Something went wrong. Please try again.', 'error', 3000); // Auto-dismiss after 3s
        }
    };

    /** --------------------------------------------------
     *  HANDLERS
     *  -------------------------------------------------- */
    const handleSelectAddress = async (selected) => {
        // mark this address as active (radio behaviour)
        const updated = addresses.map((a) => ({
            ...a,
            active: a._id === selected._id,
        }));
        setAddresses(updated);
    };

    const updateMyAddress = async (address) => {
        try {
            const res = await updateUserStatus(address?._id, userDetails?.phoneNumber, userDetails?._id);
            if (res.success) {
                await loadCart(userDetails?._id)
                handlePickAdd(address);
                router.replace({
                    pathname: '(tabs)',
                });
                fetchUser()
            } else {
                // Alert.alert('Error', res.message);
                showToast(res.message, 'error', 3000); // Auto-dismiss after 3s

            }
        } catch (error) {
            console.log(error);
            showToast('Could not update address', 'error', 3000); // Auto-dismiss after 3s
        }
    }

    const handleAddAddress = () => {
        router.push({ pathname: 'myAddress', params: { newUser: true } });
    }

    /** --------------------------------------------------
     *  RENDER
     *  -------------------------------------------------- */
    const renderAddressCard = ({ item }) => {
        // Build full address if backend didn’t send one
        const full =
            item.fullAddress ||
            `${item.houseNo}, ${item.area}, ${item.city}, ${item.state} - ${item.pincode}`;

        return (
            <TouchableOpacity
                onPress={() => handleSelectAddress(item)}
                activeOpacity={0.9}
                style={[
                    styles.card,
                    { borderColor: item.active ? Colors.primaryColor : '#eee' },
                ]}
            >
                {/* radio icon */}
                <Ionicons
                    name={item.active ? 'radio-button-on' : 'radio-button-off'}
                    size={20}
                    color={item.active ? Colors.primaryColor : '#666'}
                    style={{ position: 'absolute', top: 10, right: 10 }}
                />

                <Text style={styles.title}>{item.fullName}</Text>
                <Text style={styles.detail}>{full}</Text>
                <Text style={styles.detail}>Phone: {item.phoneNumber}</Text>

                {item?.active && <TouchableOpacity
                    onPress={() => updateMyAddress(item)}
                    style={styles.selectButton}
                >
                    <Text style={styles.selectButtonText}>Deliver here</Text>
                </TouchableOpacity>}
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            {/* faint background image */}
            <View style={styles.bgImageWrapper}>
                <Image
                    source={require('../../assets/images/login_image.png')}
                    style={styles.bgImage}
                    resizeMode="contain"
                />
            </View>

            {addresses.length > 0 ? (
                <View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                        <Text style={{ fontSize: 16, fontWeight: 'bold' }}>Select Your Address</Text>
                        <TouchableOpacity style={{}} onPress={handleAddAddress}>
                            <Text style={{ color: Colors.primaryColor, fontWeight: 'bold' }}>Add Address</Text>
                        </TouchableOpacity>

                    </View>
                    <FlatList
                        data={addresses}
                        keyExtractor={(item) => item._id}
                        renderItem={renderAddressCard}
                        contentContainerStyle={{ paddingBottom: 40 }}
                    />
                </View>
            ) : (
                <View style={styles.noAddressContainer}>
                    <Text style={styles.noAddressText}>No saved addresses found</Text>
                    <TouchableOpacity style={styles.addButton} onPress={handleAddAddress}>
                        <Text style={styles.addButtonText}>Add Address</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}

/* -------------------------------------------------------------------------- */
/*                                  STYLES                                    */
/* -------------------------------------------------------------------------- */

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
        backgroundColor: '#fff',
        paddingTop: 100,
    },
    bgImageWrapper: {
        ...StyleSheet.absoluteFillObject,
        zIndex: -1,
    },
    bgImage: { width: '100%', height: '100%', opacity: 0.05 },

    headerText: {
        fontSize: 16,
        fontWeight: '700',
        // textAlign: 'center',
        marginBottom: 20,
    },

    card: {
        backgroundColor: '#f9f9f9',
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
        borderWidth: 1,
    },
    title: { fontSize: 16, fontWeight: '700', marginBottom: 5 },
    detail: { fontSize: 14, color: '#555' },

    selectButton: {
        marginTop: 12,
        alignSelf: 'flex-end',
        backgroundColor: Colors.primaryColor,
        paddingHorizontal: 18,
        paddingVertical: 8,
        borderRadius: 6,
    },
    selectButtonText: { color: '#fff', fontWeight: '600' },

    noAddressContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 120,
    },
    noAddressText: { fontSize: 16, marginBottom: 20 },
    addButton: {
        backgroundColor: Colors.primaryColor,
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    addButtonText: { color: '#fff', fontWeight: '600' },
});
