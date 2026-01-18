import React, { createContext, useContext, useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';
import { getCart } from '../libs/user';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [authLoaded, setAuthLoaded] = useState(false);
    const [token, setToken] = useState(null);
    const [userDetails, setUserDetails] = useState(null);
    const [cart, setCart] = useState(null);
    const [pickAdd, setPickAdd] = useState({})

    useEffect(() => {

        loadAuthData();
    }, []);

    const loadAuthData = async () => {
        try {
            const storedToken = await SecureStore.getItemAsync('token');
            const storedUser = await SecureStore.getItemAsync('user');
            const sotredAdd = await SecureStore.getItemAsync('pickAdd');
            if (storedToken) {
                setToken(storedToken);
            }
            if (storedUser) {
                const det = JSON.parse(storedUser)
                setUserDetails(det);
                await loadCart(det?._id);
            }
            if (sotredAdd) {
                setPickAdd(JSON.parse(sotredAdd));
            }

        } catch (err) {
            console.error('Error loading auth data:', err);
        } finally {
            setAuthLoaded(true);
        }
    };


    const login = async ({ token, user }) => {
        setToken(token);
        setUserDetails(user);
        await SecureStore.setItemAsync('token', token);
        await SecureStore.setItemAsync('user', JSON.stringify(user));
    };
    const handlePickAdd = async (address) => {
        setPickAdd(address)
        await SecureStore.setItemAsync('pickAdd', JSON.stringify(address));
    }

    const loadCart = async (userId) => {
        if (userId) {
            const data = await getCart(userId);
            setCart(data?.data || []);
        }
    };

    const logout = async () => {
        setToken(null);
        setUserDetails(null);
        setPickAdd(null)
        await SecureStore.deleteItemAsync('token');
        await SecureStore.deleteItemAsync('user');
        await SecureStore.deleteItemAsync('pickAdd');
    };

    return (
        <AuthContext.Provider
            value={{
                token,
                userDetails,
                loadAuthData,
                pickAdd,
                isAuthenticated: !!token,
                authLoaded,
                login,
                logout,
                handlePickAdd,
                cart,
                loadCart
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

// Hook to use auth anywhere in the app
export const useAuth = () => useContext(AuthContext);



