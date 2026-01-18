import React from 'react';
import { View, Text, Image, Dimensions, StyleSheet, TouchableOpacity } from 'react-native';
import Carousel from 'react-native-carousel-view';

const { width } = Dimensions.get('window');

const carouselData = [
    {
        id: '1',
        title: 'Fresh Vegetables',
        description: 'Get up to 30% off on fresh veggies!',
        image: 'https://source.unsplash.com/800x600/?vegetables,healthy',
    },
    {
        id: '2',
        title: 'Organic Fruits',
        description: 'Buy organic fruits at the best prices.',
        image: 'https://source.unsplash.com/800x600/?fruits,organic',
    },
    {
        id: '3',
        title: 'Dairy Products',
        description: 'Get fresh dairy products delivered to your doorstep.',
        image: 'https://source.unsplash.com/800x600/?milk,cheese',
    },
    {
        id: '4',
        title: 'Spices & Condiments',
        description: 'Premium quality spices at discounted rates.',
        image: 'https://source.unsplash.com/800x600/?spices,herbs',
    },
];

const GroceryCarousel = () => {
    return (
        <View style={styles.carouselContainer}>
            <Carousel
                width={width}
                height={200}
                delay={3000}
                indicatorAtBottom
                indicatorSize={15}
                indicatorColor="#28a745"
                loop
                autoplay
            >
                {carouselData.map((item) => (
                    <View key={item.id} style={styles.card}>
                        <Image source={{ uri: item.image }} style={styles.image} />
                        <View style={styles.overlay}>
                            <Text style={styles.title}>{item.title}</Text>
                            <Text style={styles.description}>{item.description}</Text>
                            <TouchableOpacity style={styles.button}>
                                <Text style={styles.buttonText}>Shop Now</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}
            </Carousel>
        </View>
    );
};

const styles = StyleSheet.create({
    carouselContainer: {
        marginTop: 20,
    },
    card: {
        width: width - 40,
        alignSelf: 'center',
        borderRadius: 10,
        overflow: 'hidden',
        elevation: 5,
        backgroundColor: '#fff',
    },
    image: {
        width: '100%',
        height: 200,
        resizeMode: 'cover',
    },
    overlay: {
        position: 'absolute',
        top: 20,
        left: 20,
        right: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        padding: 10,
        borderRadius: 5,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    description: {
        fontSize: 14,
        color: '#666',
        marginVertical: 5,
    },
    button: {
        backgroundColor: '#28a745',
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 5,
        marginTop: 5,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        textAlign: 'center',
    },
});

export default GroceryCarousel;
