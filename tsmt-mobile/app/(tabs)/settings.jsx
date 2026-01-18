import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import Header from 'components/Header';

// This component is for the Header. I'll include it here for a self-contained example.

const SettingsScreen = () => {
    // Array of settings options
    const settingsOptions = [
        { icon: 'person-outline', label: 'Profile' },
        { icon: 'lock-closed-outline', label: 'Privacy Policy' },
        { icon: 'document-text-outline', label: 'Terms and Conditions' },
        { icon: 'person-remove-outline', label: 'Delete my Account' },
    ];

    // Array of contact buttons
    const contactButtons = [
        { icon: 'call', color: '#007bff' },
        { icon: 'logo-whatsapp', color: '#25D366' },
        { icon: 'mail', color: '#8A2BE2' },
    ];

    return (
        <SafeAreaView className="flex-1">
            {/* Header */}
            <Header title="Settings" />
            <ScrollView className="p-4">
                {/* Settings list card */}
                <View className="bg-white rounded-xl p-4">
                    {settingsOptions.map((option, index) => (
                        <TouchableOpacity key={index} className="flex-row items-center justify-between py-4" style={index < settingsOptions.length - 1 && styles.borderBottom}>
                            <View className="flex-row items-center gap-5">
                                <Ionicons name={option.icon} size={24} color="#000" />
                                <Text className="text-base text-gray-800">{option.label}</Text>
                            </View>
                            {option.label === 'Profile' && (
                                <Ionicons name="chevron-forward" size={24} color="gray" />
                            )}
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Contact buttons section */}
                <View className="flex-row justify-around">
                    {contactButtons.map((button, index) => (
                        <TouchableOpacity key={index} className="p-4 rounded-xl shadow-md bg-white items-center justify-center" style={styles.contactButton}>
                            <Ionicons name={button.icon} size={30} color={button.color} />
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Logout button */}
                <TouchableOpacity className="bg-primary rounded-full py-4 items-center mx-4">
                    <Text className="text-white font-bold text-base">Logout</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};

export default SettingsScreen;

const styles = StyleSheet.create({
    borderBottom: {
        borderBottomWidth: 1,
        borderBottomColor: '#E6E6E6',
    },
    contactButton: {
        width: 80,
        height: 80,
    }
});
