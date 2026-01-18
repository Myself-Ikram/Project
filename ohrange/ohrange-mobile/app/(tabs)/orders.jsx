import React, { useEffect, useState, useCallback } from 'react'; // Import useCallback
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    ScrollView,
    RefreshControl, // Import RefreshControl
} from 'react-native';
import { Ionicons, Entypo } from '@expo/vector-icons';
import { Colors, SERVER } from '../../constants/styles';
import { getOrders } from '../../libs/order';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../hooks/ToastProvider';
import { reOrderProduct } from '../../libs/user';

const statusOptions = [
    'orderplaced',
    'processing',
    'assigned',
    'outfordelivery',
    'delivered'
];

// Status map with color and icon
const statusMap = {
    orderplaced: {
        color: '#007AFF',
        icon: 'document-text-outline',
        label: 'Order Placed',
    },
    processing: {
        color: '#FFA500',
        icon: 'time-outline',
        label: 'Processing',
    },
    assigned: {
        color: '#8A2BE2',
        icon: 'person-outline',
        label: 'Assigned',
    },
    outfordelivery: {
        color: '#FF4500',
        icon: 'bicycle-outline',
        label: 'Out for Delivery',
    },
    delivered: {
        color: '#28A745',
        icon: 'checkmark-circle-outline',
        label: 'Delivered',
    },
};



export default function MyOrdersScreen() {
    const { userDetails, pickAdd } = useAuth();
    const { showToast } = useToast();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false); // New state for refreshing

    // Move fetchOrdersData into a useCallback to prevent unnecessary re-creations
    const fetchOrdersData = useCallback(async () => {
        // Only show full loading spinner on initial load, use refreshing for pull-to-refresh
        if (!refreshing) {
            setLoading(true);
        }
        const minTime = new Promise(res => setTimeout(res, 1000));

        try {
            if (!userDetails?._id) {
                showToast('User ID not found. Please log in again.', 'error');
                return;
            }
            const res = await getOrders(userDetails._id);
            await minTime;
            if (res.success) {
                setOrders(res.data || []);
            } else {
                showToast(res.message || 'Failed to fetch orders.', 'error');
            }
        } catch (e) {
            console.error("Error fetching orders:", e);
            showToast('Failed to load orders. Please try again!', 'error');
        } finally {
            setLoading(false);
            setRefreshing(false); // Stop refreshing animation
        }
    }, [userDetails?._id, refreshing]); // Add refreshing to dependencies

    useEffect(() => {
        fetchOrdersData();
    }, [fetchOrdersData]); // Depend on fetchOrdersData

    // Function to handle pull-to-refresh
    const onRefresh = useCallback(() => {
        setRefreshing(true);
        fetchOrdersData();
    }, [fetchOrdersData]);

    // Helper to format date and time
    const formatDateTime = (isoString) => {
        const date = new Date(isoString);
        const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true };
        return date.toLocaleString('en-US', options);
    };

    // Helper to get image URL from product data
    const getProductImageUrl = (product) => {
        if (product.productId && product.productId.productImages && product.productId.productImages.length > 0) {
            return `${SERVER}${product.productId.productImages[0]}`;
        }
        return 'https://via.placeholder.com/60x60.png?text=No+Image'; // Fallback image
    };
    const handleReorder = async (item) => {
        const items = item?.products?.map(i => ({ productId: i?.productId?._id, quantity: i?.quantity }))
        try {
            const res = await reOrderProduct(items);
            if (res.success) {
                await loadCart(userDetails?._id)
            } else {
                showToast(res.message, 'error')
            }
        } catch (e) {
            showToast("Something went wrong!", 'error')
        }


    }

    // Modify renderOrderItem to use status map
    const renderOrderItem = ({ item: order }) => {
        const statusKey = order.orderStatus?.toLowerCase();
        const statusInfo = statusMap[statusKey] || {
            color: Colors.primaryColor,
            icon: 'help-outline',
            label: order.orderStatus || 'Unknown',
        };

        return (
            <View style={styles.orderCard}>
                <View style={styles.orderHeader}>
                    <View style={styles.orderStatusContainer}>
                        <Ionicons
                            name={statusInfo.icon}
                            size={20}
                            color={statusInfo.color}
                        />
                        <View style={styles.orderHeaderTextContent}>
                            <Text style={[styles.orderStatusText, { color: statusInfo.color }]}>
                                {statusInfo.label}
                            </Text>
                            <Text style={styles.orderDateTimeText}>
                                ₹{Number(order.grandTotal).toFixed(2)} · {formatDateTime(order.createdAt)}
                            </Text>
                        </View>
                    </View>
                </View>

                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.productImagesScrollView}>
                    {order.products.map((product, i) => (
                        product.productId ? (
                            <View key={product._id || i} style={styles.productItem}>
                                <View style={styles.productQuantityContainer}>
                                    <Text style={styles.productQuantityText}>
                                        {product?.quantity || 1}x
                                    </Text>
                                </View>
                                <Image
                                    source={{ uri: getProductImageUrl(product) }}
                                    style={styles.productImage}
                                    resizeMode="contain"
                                />
                                <View style={styles.productDetails}>
                                    <Text style={styles.productName}>{product.productId.productName}</Text>
                                    <Text style={styles.productUnit}>{product.productId.unit}</Text>
                                </View>
                            </View>
                        ) : null
                    ))}
                </ScrollView>

                {order?.address?._id !== pickAdd?._id && <View style={styles.actionsContainer}>
                    <TouchableOpacity style={styles.actionButton} onPress={() => handleReorder(order)}>
                        <Text style={styles.actionButtonText}>
                            <Ionicons name="repeat" size={16} color={Colors.primaryColor} /> Reorder
                        </Text>
                    </TouchableOpacity>
                </View>}
            </View>
        );
    };


    if (loading && !refreshing) { // Show loading spinner only on initial load or full refresh
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size={34} color={Colors.primaryColor} />
                <Text style={styles.loadingText}>Fetching your orders...</Text>
            </View>
        );
    }

    if (orders.length === 0 && !loading) {
        return (
            <View style={styles.emptyOrdersContainer}>
                <Ionicons name="receipt-outline" size={80} color="#ccc" />
                <Text style={styles.emptyOrdersText}>No orders found.</Text>
                <Text style={styles.emptyOrdersSubText}>Start shopping to see your orders here!</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Orders</Text>
            </View>

            {/* Order List using FlatList */}
            <FlatList
                data={orders}
                renderItem={renderOrderItem}
                keyExtractor={(item) => item._id.toString()}
                contentContainerStyle={styles.flatListContentContainer}
                showsVerticalScrollIndicator={false}
                refreshControl={ // Add RefreshControl here
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={[Colors.primaryColor]} // Android refresh indicator color
                        tintColor={Colors.primaryColor} // iOS refresh indicator color
                    />
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f2f2f2',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: '#555',
    },
    emptyOrdersContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 20,
    },
    emptyOrdersText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#666',
        marginTop: 15,
    },
    emptyOrdersSubText: {
        fontSize: 14,
        color: '#888',
        marginTop: 5,
        textAlign: 'center',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        justifyContent: 'center',
        backgroundColor: 'white',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        marginBottom: 10,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    flatListContentContainer: {
        paddingVertical: 10,
        paddingHorizontal: 5,
    },
    orderCard: {
        backgroundColor: 'white',
        borderRadius: 10,
        marginHorizontal: 5,
        marginBottom: 12,
        padding: 10,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    orderHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    orderStatusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    orderHeaderTextContent: {
        marginLeft: 10,
    },
    orderStatusText: {
        fontWeight: 'bold',
        fontSize: 15,
        color: Colors.primaryColor,
        textTransform: 'capitalize',
    },
    orderDateTimeText: {
        color: '#777',
        fontSize: 12,
        marginTop: 2,
    },
    productImagesScrollView: {
        paddingVertical: 5,
    },
    productItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        padding: 8,
        borderWidth: 1,
        borderColor: '#e8e8e8',
        marginRight: 10,
        position: 'relative',
    },
    productQuantityContainer: {
        position: 'absolute',
        top: -5,
        left: -5,
        backgroundColor: Colors.primaryColor,
        borderRadius: 10,
        paddingHorizontal: 6,
        paddingVertical: 2,
        zIndex: 1,
        borderWidth: 1,
        borderColor: 'white',
    },
    productQuantityText: {
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
    },
    productImage: {
        width: 50,
        height: 50,
        borderRadius: 5,
        borderWidth: 0.5,
        borderColor: '#ddd',
        marginRight: 10,
    },
    productDetails: {
        flexShrink: 1,
    },
    productName: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
    },
    productUnit: {
        fontSize: 12,
        color: '#666',
        marginTop: 2,
    },
    actionsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderTopWidth: 1,
        borderColor: '#f0f0f0',
        paddingTop: 10,
        marginTop: 10,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 5,
        paddingHorizontal: 15,
    },
    actionButtonText: {
        color: Colors.primaryColor,
        fontWeight: '600',
        marginLeft: 5,
        fontSize: 14,
    },
});