import React, { createContext, useContext, useState, useRef } from 'react';
import { View, Text, Animated, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // Make sure you have this installed

const { width } = Dimensions.get('window');

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
    const [toast, setToast] = useState(null);
    const opacity = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(-120)).current;
    const dismissTimeout = useRef(null); // Ref to hold the timeout ID

    const showToast = (message, type = 'info', duration = null, onPress = null) => {
        // Clear any existing dismiss timeout to prevent multiple toasts interfering
        if (dismissTimeout.current) {
            clearTimeout(dismissTimeout.current);
            dismissTimeout.current = null;
        }

        setToast({ message, type, onPress });

        Animated.parallel([
            Animated.timing(opacity, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.spring(translateY, {
                toValue: 0,
                friction: 8,
                tension: 150,
                useNativeDriver: true,
            }),
        ]).start();

        if (duration !== null) {
            dismissTimeout.current = setTimeout(() => {
                hideToast();
            }, duration);
        }
    };

    const hideToast = () => {
        if (dismissTimeout.current) {
            clearTimeout(dismissTimeout.current);
            dismissTimeout.current = null;
        }

        Animated.parallel([
            Animated.timing(opacity, {
                toValue: 0,
                duration: 300,
                delay: 100,
                useNativeDriver: true,
            }),
            Animated.timing(translateY, {
                toValue: -120,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start(() => setToast(null));
    };

    const getIcon = (type) => {
        switch (type) {
            case 'success':
                return <Ionicons name="checkmark-circle-outline" size={22} color="white" style={styles.toastIcon} />;
            case 'error':
                return <Ionicons name="close-circle-outline" size={22} color="white" style={styles.toastIcon} />;
            case 'info':
                return <Ionicons name="information-circle-outline" size={22} color="white" style={styles.toastIcon} />;
            case 'warning':
                return <Ionicons name="warning-outline" size={22} color="white" style={styles.toastIcon} />;
            default:
                return null;
        }
    };

    return (
        <ToastContext.Provider value={{ showToast, hideToast }}>
            {children}
            {toast && (
                <Animated.View
                    style={[
                        styles.toastContainer,
                        {
                            opacity,
                            transform: [{ translateY }],
                        },
                    ]}
                    pointerEvents="box-none" // Allows touch events on children but not on the container itself
                >
                    <TouchableOpacity
                        style={[styles.toast, styles[toast.type]]}
                        activeOpacity={0.9}
                        onPress={() => {
                            // Only trigger toast's onPress if it exists
                            if (toast.onPress) {
                                toast.onPress();
                                hideToast(); // Optional: hide toast after action
                            }
                        }}
                    >
                        {getIcon(toast.type)}
                        <Text style={styles.toastText}>{toast.message}</Text>
                        <TouchableOpacity
                            onPress={hideToast}
                            style={styles.closeButton}
                            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} // Makes close button easier to press
                        >
                            <Ionicons name="close" size={20} color="white" />
                        </TouchableOpacity>
                    </TouchableOpacity>
                </Animated.View>
            )}
        </ToastContext.Provider>
    );
};

export const useToast = () => useContext(ToastContext);

const styles = StyleSheet.create({
    toastContainer: {
        position: 'absolute',
        top: 50,
        alignSelf: 'center',
        zIndex: 9999,
        width: width * 0.9,
        maxWidth: 450,
        alignItems: 'center',
    },
    toast: {
        borderRadius: 8,
        paddingVertical: 12,
        paddingHorizontal: 15, // Slightly reduced to accommodate close button better
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start', // Align items to start to make space for close button
        width: '100%',
    },
    toastIcon: {
        marginRight: 10,
    },
    toastText: {
        color: 'white',
        fontSize: 15,
        fontWeight: '500',
        flex: 1, // Allow text to take up remaining space and wrap
        flexWrap: 'wrap', // Ensure text wraps
    },
    closeButton: {
        marginLeft: 15, // Space between text and close button
        padding: 5, // Add padding to make the touch target larger
    },
    success: {
        backgroundColor: '#28a745',
    },
    error: {
        backgroundColor: '#dc3545',
    },
    info: {
        backgroundColor: '#17a2b8',
    },
    warning: {
        backgroundColor: '#ffc107',
    },
});