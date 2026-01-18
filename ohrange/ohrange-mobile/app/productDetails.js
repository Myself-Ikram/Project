import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    Image,
    TouchableOpacity,
    Dimensions,
    Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import RenderHTML from 'react-native-render-html';
import { Colors, SERVER } from '../constants/styles';
import { router, useLocalSearchParams } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { addCart, updateProduct } from '../libs/user';
import { useToast } from '../hooks/ToastProvider';

const productImages = [
    'https://api.ohrange.co.in/uploads/productimages/1751365284318-cabbge-removebg-preview.png',
    'https://api.ohrange.co.in/uploads/productimages/1751365236139-potatoe-removebg-preview.png',
    'https://api.ohrange.co.in/uploads/productimages/1751365174371-tomatoe-removebg-preview.png',
];

const productTags = ['50% OFF', '100% Veg', 'Bestseller'];

const htmlFromCMS = `
  <h3>Product Details</h3>
  <p><strong>Description:</strong> Luscious soft cake with a rich chocolatey centre.</p>
  <p><strong>Brand:</strong> Dark Fantasy</p>
  <p><strong>Country of Origin:</strong> IN</p>
  <p><strong>Item Weight:</strong> 0.25 kg</p>
  <p><strong>SKU:</strong> 10006890</p>
`;

const screenWidth = Dimensions.get('window').width;

export default function ProductDetailsScreen() {
    const { userDetails, loadCart } = useAuth()
    const { showToast } = useToast()
    const params = useLocalSearchParams()
    const item = params?.item ? JSON.parse(params?.item) : {}
    const inCart = params?.inCart ? params?.inCart == 'false' ? false : true : false
    const cartQuantity = params?.cartQuantity ? JSON.parse(params?.cartQuantity) : null
    const [quantity, setQuantity] = useState(1);
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        setQuantity(inCart ? cartQuantity?.quantity : Number(item?.minQtyPerOrder) || 1)
    }, [item?._id])

    const handleScroll = e =>
        setActiveIndex(Math.round(e.nativeEvent.contentOffset.x / screenWidth));

    const increaseQty = async () => {
        if (quantity < item?.maxQtyPerOrder && quantity < item?.stockQuantity && inCart) {
            try {
                const data = await updateProduct(userDetails?._id, item?._id, quantity + 1);
                if (data.success) {
                    await loadCart(userDetails?._id);
                    showToast('Product quantity updated', 'success')
                } else {
                    showToast(data.message || 'Could not update product quantity', 'error')
                    return
                }
            } catch (e) {
                showToast('Could not update product quantity', 'error')
                return
            }
        }
        setQuantity(prev => {
            if (prev < item?.maxQtyPerOrder && prev < item?.stockQuantity) {
                return prev + 1;
            }
            return prev;
        });
    }
    const decreaseQty = async () => {

        if (quantity > item?.minQtyPerOrder && inCart) {
            try {
                const data = await updateProduct(userDetails?._id, item?._id, quantity - 1);
                if (data.success) {
                    await loadCart(userDetails?._id);
                    showToast('Product quantity updated', 'success')

                } else {
                    showToast(data.message || 'Could not update product quantity', 'error')
                    return
                }
            } catch (e) {
                showToast('Could not update product quantity', 'error')
                return
            }
        }
        setQuantity((prev) => {
            if (prev > item?.minQtyPerOrder) {
                return prev - 1;
            }
            return prev;
        });
    }

    const handleAdd = async () => {
        try {
            const id = userDetails?._id;
            const res = await addCart(id, item?._id, quantity);
            if (res.success) {
                await loadCart(userDetails?._id);
                showToast('Product quantity updated', 'success')
                router.replace('cart')
            } else {
                showToast('Could not update product quantity', 'error')

            }
        } catch (e) {
            showToast('Could not update product quantity', 'error')
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: Colors.lightGray }}>
            {/* Header */}
            <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 15,
                justifyContent: 'center',
                backgroundColor: 'white',
                elevation: 5
            }}>
                <TouchableOpacity style={{ position: 'absolute', left: 10 }} onPress={() => { router.back() }}>
                    <Ionicons name={"arrow-back"} size={24} />
                </TouchableOpacity>
                <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Product Details</Text>
            </View>


            <ScrollView style={{ backgroundColor: 'white', marginTop: 10 }}>
                {/* Image Carousel */}
                <ScrollView
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    onScroll={handleScroll}
                    scrollEventThrottle={16}
                    style={{ width: screenWidth, height: 220, }}
                >
                    {item?.productImages?.map((img, idx) => (
                        <Image
                            key={idx}
                            source={{ uri: `${SERVER}${img}` }}
                            style={{ width: screenWidth, height: 220, resizeMode: 'contain' }}
                        />
                    ))}
                </ScrollView>

                {/* Pagination Dots */}
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'center',
                        marginVertical: 6,
                    }}
                >
                    {item?.productImages?.length > 1 && item?.productImages?.map((_, i) => (
                        <View
                            key={i}
                            style={{
                                width: 8,
                                height: 8,
                                borderRadius: 4,
                                backgroundColor: i === activeIndex ? Colors.primaryColor : '#ccc',
                                marginHorizontal: 4,
                            }}
                        />
                    ))}
                </View>

                {/* Product Title & Tags */}
                <View style={{ paddingHorizontal: 16, marginBottom: 12 }}>
                    <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#333' }}>
                        {item?.productName}
                    </Text>

                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ marginTop: 8 }}
                    >
                        {item?.tags?.map(tag => (
                            <View
                                key={tag}
                                style={{
                                    backgroundColor: Colors.lightBlue,
                                    borderRadius: 20,
                                    paddingVertical: 5,
                                    paddingHorizontal: 12,
                                    marginRight: 8,
                                }}
                            >
                                <Text style={{ fontSize: 11, fontWeight: '600', color: Colors.secondaryColor }}>
                                    {tag}
                                </Text>
                            </View>
                        ))}
                    </ScrollView>
                </View>

                {/* Price & Quantity */}
                <View
                    style={{
                        // borderWidth: 1,
                        // borderColor: Colors.primaryColor,
                        borderRadius: 10,
                        backgroundColor: Colors.lightBlue,
                        padding: 14,
                        marginHorizontal: 16,
                        marginBottom: 20,
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}
                >
                    <View>
                        <Text style={{ fontSize: 14, fontWeight: '500' }}>{item?.unit}</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                            <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#222' }}>₹{item?.price}</Text>
                            <Text style={{ textDecorationLine: 'line-through', color: '#888' }}>₹{item?.mrp}</Text>
                        </View>
                    </View>

                    {/* Quantity Selector */}
                    <View
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            backgroundColor: '#f9f9f9',
                            borderRadius: 8,
                            paddingVertical: 6,
                            paddingHorizontal: 8,
                        }}
                    >
                        <TouchableOpacity onPress={decreaseQty}>
                            <Ionicons name="remove-circle-outline" size={24} color={Colors.primaryColor} />
                        </TouchableOpacity>
                        <Text style={{ marginHorizontal: 14, fontWeight: 'bold', fontSize: 16 }}>
                            {quantity}
                        </Text>
                        <TouchableOpacity onPress={increaseQty}>
                            <Ionicons name="add-circle-outline" size={24} color={Colors.primaryColor} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Product Description (HTML) */}
                <View
                    style={{
                        borderWidth: 1,
                        borderColor: '#eee',
                        borderRadius: 12,
                        padding: 10,
                        marginHorizontal: 16,
                        marginBottom: 100,
                    }}
                >
                    <RenderHTML
                        source={{ html: htmlFromCMS }}
                        contentWidth={screenWidth - 50}
                        tagsStyles={{
                            h3: {
                                fontSize: 16,
                                fontWeight: 'bold',
                                marginBottom: 10,
                                color: Colors.primaryColor,
                            },
                            p: {
                                color: '#555',
                                marginBottom: 8,
                                fontSize: 13,
                                lineHeight: 18,
                            },
                            strong: {
                                fontWeight: 'bold',
                                color: '#000',
                            },
                        }}
                    />
                </View>
            </ScrollView>

            {/* Fixed Bottom View Cart Button */}
            <View
                style={{
                    position: 'absolute',
                    bottom: 0,
                    width: '100%',
                    backgroundColor: Colors.primaryColor,
                    padding: 15,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderTopLeftRadius: 10,
                    borderTopRightRadius: 10,
                    elevation: 12,
                    paddingBottom: 20
                }}
            >
                <Text style={{ fontWeight: 'bold', color: '#fff', fontSize: 16 }}>
                    {quantity} Items | Total: ₹{quantity * item?.price}
                </Text>

                <TouchableOpacity
                    onPress={() => {
                        if (inCart) {
                            router.push('cart')
                        } else {
                            handleAdd()
                        }
                    }}
                    style={{
                        backgroundColor: '#fff',
                        flexDirection: 'row',
                        alignItems: 'center',
                        paddingVertical: 10,
                        paddingHorizontal: 18,
                        borderRadius: 8,
                    }}
                >
                    <Ionicons name="cart-outline" size={20} color={Colors.primaryColor} style={{ marginRight: 8 }} />
                    <Text style={{ color: Colors.primaryColor, fontWeight: 'bold' }}>{!inCart ? 'Add in cart' : 'Go to Cart'}</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
