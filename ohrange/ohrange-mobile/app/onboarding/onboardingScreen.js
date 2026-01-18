import React, { useState, useRef, useEffect } from "react";
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { useNavigation, router } from "expo-router";
import MyStatusBar from "../../components/myStatusBar";
import { Colors } from "../../constants/styles";

const { width, height } = Dimensions.get("window");

const onboardingScreens = [
  {
    id: "0",
    image: require("../../assets/images/onboarding/board2.png"),
    title: "Search From 7,000+",
    highlight: "Indian Grocery Items",
    description: "Fresh Groceries to your door step!",
  },
  {
    id: "1",
    image: require("../../assets/images/onboarding/board3.png"),
    title: "Fast Shipment To",
    highlight: "Your Home",
    description: "Lorem ipsum is simply dummy text of the printing and typesetting industry.",
  },
];

const OnboardingScreen = () => {
  const navigation = useNavigation();
  const [currentScreen, setCurrentScreen] = useState(0);
  const listRef = useRef(null);


  const renderItem = ({ item }) => (
    <View style={styles.screenContainer}>
      <Image source={item.image} style={styles.image} />
      <View style={{ padding: 20 }}>
        <Text style={styles.title}>{item.title} <Text style={styles.highlight}>{item.highlight}</Text></Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <MyStatusBar />
      <FlatList
        ref={listRef}
        data={onboardingScreens}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const pageNum = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentScreen(pageNum);
        }}
      />
      {currentScreen !== onboardingScreens.length - 1 ? <View style={styles.indicatorContainer}>
        {onboardingScreens.map((_, index) => (
          <View key={index} style={[styles.indicator, currentScreen === index && styles.activeIndicator]} />
        ))}
      </View> :
        (
          <TouchableOpacity activeOpacity={0.9} style={styles.button} onPress={() => router.replace("auth/login")}>
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
        )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  screenContainer: {
    width,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: width,
    height: height * 0.5,
    resizeMode: "cover",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },
  highlight: {
    color: Colors.primaryColor,
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 10,
    color: "#666",
  },
  indicatorContainer: {
    flexDirection: "row",
    position: "absolute",
    bottom: 50,
    alignSelf: "center",
  },
  indicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#ccc",
    marginHorizontal: 5,
  },
  activeIndicator: {
    backgroundColor: Colors.primaryColor,
    width: 20,
  },
  button: {
    position: "absolute",
    bottom: 20,
    backgroundColor: Colors.primaryColor,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default OnboardingScreen;
