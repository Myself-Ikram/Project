import { StyleSheet, Text, View, Image, ImageBackground } from "react-native";
import React, { useEffect } from "react";
import { useNavigation, router } from "expo-router";
import * as SecureStore from 'expo-secure-store';

const SplashScreen = () => {
    // const navigation = useNavigation();

    useEffect(() => {
        setTimeout(async () => {
            const token = await SecureStore.getItemAsync('token');
            const storedUser = await SecureStore.getItemAsync('user');
            const sotredAdd = await SecureStore.getItemAsync('pickAdd');



            if (!token || !storedUser) {
                router.replace("onboarding/onboardingScreen");
            } else if (!sotredAdd) {
                router.replace("auth/askLocation");
            }
            else {
                router.replace("(tabs)");
            }
        }, 2000);
    }, []);

    return (
        <ImageBackground resizeMode="cover" source={require("../assets/images/first.png")} style={{ ...styles.container }}>
        </ImageBackground>
    );
};

export default SplashScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8F8F5",
    },
    logoContainer: {
        flex: 1,
        // height: '50%',
        // marginTop: 200,
        justifyContent: "center",
        alignItems: "center",
    },
    logo: {
        width: 150,
        height: 150,
        resizeMode: "center",
    },
    imageContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "flex-end",
        // backgroundColor: 'pink',
        paddingBottom: 20,
    },
    image: {
        // width: 400,
        // height: 00,
        // resizeMode: "contain",
        resizeMode: 'center'
    },
});
