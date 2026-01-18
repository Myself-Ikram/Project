import { FontAwesome5 } from "@expo/vector-icons"
import { View, Text, Image, TouchableOpacity, Alert } from "react-native"
import { Colors, SERVER } from "../constants/styles"
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { addCart, updateProduct } from "../libs/user";
import { router } from "expo-router";
import { useToast } from "../hooks/ToastProvider";

function ProdcutCard({ item, index, inCart, cartQuantity }) {
    const { showToast } = useToast()
    const { userDetails, loadCart } = useAuth();
    const [quantity, setQuantity] = useState(inCart ? cartQuantity?.quantity : item?.minQtyPerOrder || 1);

    const handleAdd = async () => {
        try {
            const id = userDetails?._id;
            const res = await addCart(id, item?._id, quantity);
            if (res.success) {
                await loadCart(userDetails?._id);
                showToast(res.message || 'Product added to cart', 'success')
                // Alert.alert('Success', res.message || 'Product added to cart');
            } else {
                // Alert.alert('Error', res.message);
                showToast(res.message || 'Try Again', 'error')
            }
        } catch (e) {
            showToast('Please try again!', 'error')
            // Alert.alert('Error', 'Could not fetch user addresses');
        }
    };
    return (
        <View key={index} style={{
            width: '48%',
            backgroundColor: 'white',
            borderRadius: 10,
            borderWidth: 0.5,
            borderColor: 'gray',
            marginBottom: 15,
        }}>
            <TouchableOpacity onPress={() => {
                router.push({ pathname: 'productDetails', params: { item: JSON.stringify(item), inCart, cartQuantity: JSON.stringify(cartQuantity) } })
            }}>
                <Image source={{ uri: `${SERVER}${item?.productImages?.[0]}` }} style={{ height: 100 }} resizeMode="center" />
            </TouchableOpacity>
            <View style={{ padding: 10 }}>
                <View style={{
                    flexDirection: 'row', gap: 5, marginTop: 5,
                }}>
                    <Text style={{
                        fontSize: 10,
                        backgroundColor: Colors.lightGreen,
                        color: '#006600',
                        paddingHorizontal: 6,
                        borderRadius: 3,
                    }}>500ml</Text>
                    <Text style={{
                        fontSize: 10,
                        backgroundColor: Colors.lightGreen,
                        color: '#006600',
                        paddingHorizontal: 6,
                        borderRadius: 3,
                    }}>Toned Milk</Text>
                </View>
                <Text style={{ marginTop: 5, fontWeight: '600', fontSize: 13 }} numberOfLines={1}>
                    {item?.productName}
                </Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 5, marginBottom: 10 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                        <Text style={{ fontWeight: 'bold', fontSize: 14 }}>₹{item?.price} </Text>
                        <Text style={{ fontSize: 10, color: '#999', textDecorationLine: 'line-through' }}>₹{item?.mrp}</Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 5, }}>
                        <TouchableOpacity onPress={async () => {

                            if (quantity > item?.minQtyPerOrder && inCart) {
                                try {
                                    const data = await updateProduct(userDetails?._id, item?._id, quantity - 1);
                                    if (data.success) {
                                        await loadCart(userDetails?._id);
                                        showToast('Product quantity updated', 'success')
                                        // Alert.alert('Success',);
                                    } else {
                                        showToast(data.message || 'Could not update product quantity', 'error')
                                        // Alert.alert('Error', );
                                        return
                                    }
                                } catch (e) {
                                    showToast('Could not update product quantity', 'error')
                                    // Alert.alert('Error', 'Could not update product quantity');
                                    return
                                }
                            }
                            setQuantity((prev) => {
                                if (prev > item?.minQtyPerOrder) {
                                    return prev - 1;
                                }
                                return prev;
                            });
                        }} style={{ backgroundColor: Colors.primaryColor, borderRadius: 20, padding: 3 }}>
                            <FontAwesome5 name="minus" size={10} color="white" />

                        </TouchableOpacity>
                        <Text style={{ marginHorizontal: 10 }}>{quantity}</Text>
                        <TouchableOpacity onPress={async () => {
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
                        }} style={{ backgroundColor: Colors.primaryColor, borderRadius: 20, padding: 3 }}>
                            <FontAwesome5 name="plus" size={10} color="white" />
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={{ flexDirection: 'row', gap: 10 }}>
                    <TouchableOpacity onPress={handleAdd} disabled={inCart} style={{
                        flex: 1,
                        backgroundColor: inCart ? 'white' : Colors.primaryColor,
                        padding: 8,
                        borderRadius: 5,
                        alignItems: 'center',
                        gap: 5,
                        flexDirection: 'row',
                        justifyContent: 'center'
                    }}>
                        {inCart && <FontAwesome5 name="check" color={Colors.primaryColor} size={10} />}
                        <Text style={{ color: inCart ? Colors.primaryColor : '#fff', fontSize: 12 }}>{inCart ? 'Already in cart' : 'Add to cart'}</Text>
                    </TouchableOpacity>
                    {/* <TouchableOpacity style={{
                    backgroundColor: Colors.primaryColor,
                    padding: 8,
                    borderRadius: 5,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Ionicons name="calendar-outline" size={18} color="#fff" />
                  </TouchableOpacity> */}
                </View>
            </View>
        </View>
    )
}

export default ProdcutCard