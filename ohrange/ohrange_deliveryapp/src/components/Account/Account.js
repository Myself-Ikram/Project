import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    ScrollView,
    Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/color';
import { useAuth } from '../../../context/MyContext';
import { useNavigation } from '@react-navigation/native';
import { SERVER } from '../../../constants/constant';

export default function AccountScreen() {
    const { logout, userDetails } = useAuth();
    const navigation = useNavigation();

    const user = {
        name: userDetails?.username || 'N/A',
        phone: userDetails?.phoneNumber || 'N/A',
        email: userDetails?.email || 'N/A',
        rating: '4.9', // hardcoded unless your API has this
        image: userDetails?.profileImage
            ? `${SERVER}/${userDetails.profileImage}`
            : 'https://via.placeholder.com/150',
    };

    console.log(user?.image);

    const options = [
        { label: 'Edit Profile', icon: 'person-outline' },
        { label: 'Allotted Area', icon: 'location-outline' },
        { label: 'Support', icon: 'headset-outline' },
        { label: 'Terms and Conditions', icon: 'document-text-outline' },
        { label: 'Privacy Policy', icon: 'lock-closed-outline' },
    ];

    const handleDeleteAccount = () => {
        Alert.alert('Confirm', 'Are you sure you want to delete your account?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: () => console.log('Account deleted'),
            },
        ]);
    };

    return (
        <View style={{ flex: 1, gap: 50 }}>
            <View
                style={{
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    backgroundColor: 'white',
                    height: 125,
                    borderBottomRightRadius: 20,
                    borderBottomLeftRadius: 20,
                    elevation: 10,
                }}
            >
                <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 10 }}>
                    Account
                </Text>
            </View>

            <ScrollView style={styles.container}>
                {/* Profile Header */}
                <View style={styles.profileContainer}>
                    <Image source={{ uri: user.image }} style={styles.avatar} />
                    <View style={styles.userInfo}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                            <Text style={styles.name}>{user.name}</Text>
                        </View>
                        <View style={styles.row}>
                            <Ionicons name="call-outline" size={16} color={Colors.primary} />
                            <Text style={styles.infoText}>{user.phone}</Text>
                        </View>
                        <View style={styles.row}>
                            <Ionicons name="mail-outline" size={16} color={Colors.primary} />
                            <Text style={styles.infoText}>{user.email}</Text>
                        </View>
                    </View>
                </View>

                {/* Options */}
                <View style={styles.optionsWrapper}>
                    <Text style={styles.optionsHeading}>Options</Text>

                    {options.map((item, index) => (
                        <TouchableOpacity key={index} style={styles.optionRow}>
                            <Ionicons
                                name={item.icon}
                                size={20}
                                color={Colors.primary}
                                style={styles.optionIcon}
                            />
                            <Text style={styles.optionText}>{item.label}</Text>
                            <Ionicons
                                name="chevron-forward"
                                size={18}
                                color="#999"
                                style={{ marginLeft: 'auto' }}
                            />
                        </TouchableOpacity>
                    ))}

                    {/* Delete Account */}
                    <TouchableOpacity style={styles.optionRow} onPress={handleDeleteAccount}>
                        <Ionicons name="trash-outline" size={20} color="red" style={styles.optionIcon} />
                        <Text style={[styles.optionText, { color: 'red' }]}>Delete Account</Text>
                    </TouchableOpacity>

                    {/* Logout */}
                    <TouchableOpacity
                        style={styles.optionRow}
                        onPress={async () => {
                            await logout();
                            navigation.reset({
                                index: 0,
                                routes: [{ name: 'login' }],
                            });
                        }}
                    >
                        <Ionicons name="log-out-outline" size={20} color="red" style={styles.optionIcon} />
                        <Text style={[styles.optionText, { color: 'red' }]}>Log Out</Text>
                    </TouchableOpacity>
                </View>

                {/* Footer Version */}
                <View style={{ alignItems: 'center', marginTop: 20 }}>
                    <Text style={{ fontSize: 12, color: '#999' }}>App Version 1.0.0 (30)</Text>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 20,
        // marginBottom: 100,
    },
    profileContainer: {
        flexDirection: 'row',
        marginTop: 40,
        alignItems: 'center',
    },
    avatar: {
        width: 68,
        height: 68,
        borderRadius: 34,
        marginRight: 16,
    },
    userInfo: {
        flex: 1,
    },
    name: {
        fontSize: 17,
        fontWeight: '600',
        color: '#333',
    },
    ratingBadge: {
        backgroundColor: Colors.primary,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 10,
    },
    ratingText: {
        color: '#fff',
        fontSize: 12,
        marginRight: 4,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
        gap: 6,
    },
    infoText: {
        fontSize: 14,
        color: '#555',
    },
    optionsWrapper: {
        marginTop: 30,
    },
    optionsHeading: {
        fontSize: 15,
        fontWeight: '600',
        color: '#222',
        marginBottom: 10,
    },
    optionRow: {
        backgroundColor: '#FAFAFA',
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 12,
        borderRadius: 10,
        marginBottom: 10,
        borderColor: '#f1f1f1',
        borderWidth: 1,
    },
    optionIcon: {
        marginRight: 12,
    },
    optionText: {
        fontSize: 15,
        color: '#333',
    },
});
