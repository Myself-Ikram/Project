import React, { useEffect, useState, useCallback } from 'react'; // Import useCallback
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    LayoutAnimation,
    UIManager,
    Platform,
    ScrollView,
    Linking,
    Alert,
    Image,
    RefreshControl, // Import RefreshControl
    ActivityIndicator, // Optionally for loading indicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/color';
import { useAuth } from '../../../context/MyContext';
import { getProcessingOrders, acceptThisOrder } from '../../../libs/apis';
import { SERVER } from '../../../constants/constant';

if (Platform.OS === 'android') {
    UIManager.setLayoutAnimationEnabledExperimental &&
        UIManager.setLayoutAnimationEnabledExperimental(true);
}


export default function ProcessingOrdersScreen() {
    const { userDetails } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false); // New state for refresh control
    const [expandedId, setExpandedId] = useState(null);

    const fetchProcessingOrders = useCallback(async () => { // Wrap in useCallback
        try {
            setLoading(true);
            setRefreshing(true); // Indicate refreshing has started
            const res = await getProcessingOrders(userDetails?.vendorId);
            if (res.success) {
                setOrders(res.data);
            } else {
                Alert.alert('Error', res.message || 'Failed to fetch processing orders. Try Again!');
            }
        } catch (e) {
            console.error("Failed to fetch processing orders:", e);
            Alert.alert('Error', 'Failed to fetch processing orders. Please try again!');
        } finally {
            setLoading(false);
            setRefreshing(false); // Indicate refreshing has finished
        }
    }, [userDetails?.vendorId]); // Dependency array for useCallback

    useEffect(() => {
        fetchProcessingOrders();
    }, [fetchProcessingOrders]); // Now dependent on fetchProcessingOrders

    const toggleExpand = (id) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpandedId(expandedId === id ? null : id);
    };

    const getStatusStyle = (status) => {
        status = status.toLowerCase();
        if (status === 'delivered') return styles.statusGreen;
        if (status === 'cancelled' || status === 'failed') return styles.statusRed;
        if (status === 'assigned' || status === 'preparing' || status === 'out for delivery' || status === 'processing') return styles.statusBlue;
        return styles.statusDefault;
    };

    const formatStatus = (status) => {
        return status.split(' ').map(word =>
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    };

    const handleAcceptOrder = async (orderId) => {
        Alert.alert(
            "Confirm Acceptance",
            "Are you sure you want to accept this order?",
            [
                {
                    text: "Cancel",
                    style: "cancel"
                },
                {
                    text: "Accept",
                    onPress: async () => {
                        try {
                            setLoading(true);
                            const res = await acceptThisOrder(orderId);
                            if (res.success) {
                                Alert.alert('Success', 'Order accepted successfully!');
                                fetchProcessingOrders(); // Refresh orders after update
                            } else {
                                Alert.alert('Error', res.message || 'Failed to accept order.');
                            }
                        } catch (e) {
                            console.error("Failed to accept order:", e);
                            Alert.alert('Error', 'Failed to accept order. Please try again!');
                        } finally {
                            setLoading(false);
                        }
                    }
                }
            ]
        );
    };

    const handleNavigateToMap = (address) => {
        const fullAddress = `${address.houseNo}, ${address.area}, ${address.landmark ? address.landmark + ',' : ''} ${address.city}, ${address.state} - ${address.pincode}`;
        const encodedAddress = encodeURIComponent(fullAddress);

        // Google Maps URL scheme
        const url = `http://maps.google.com/maps?q=${encodedAddress}`; // Standard Google Maps URL

        Linking.openURL(url).catch(err => {
            console.error('Failed to open maps:', err);
            Alert.alert('Error', 'Could not open maps. Please ensure you have Google Maps installed.');
        });
    };

    const renderProductItem = (product) => {
        const imageUrl = product.productId.productImages?.[0]
            ? { uri: `${SERVER}${product.productId.productImages[0]}` }
            : require('../../../assets/logo-nobg.png');

        return (
            <View style={styles.productItem}>
                <Image source={imageUrl} style={styles.productImage} />
                <Text style={styles.productName} numberOfLines={1}>
                    {product.productId.productName}
                </Text>
                <Text style={styles.productQty}>Qty: {product.quantity}</Text>
            </View>
        );
    };

    return (
        <View style={styles.screenContainer}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Processing Orders</Text>
            </View>

            {/* Orders List */}
            <FlatList
                data={orders}
                keyExtractor={(item) => item._id}
                contentContainerStyle={styles.listContainer}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        {loading ? ( // Show activity indicator if initial load
                            <ActivityIndicator size="large" color={Colors.primary1} />
                        ) : (
                            <>
                                <Ionicons name="receipt-outline" size={50} color="#ccc" />
                                <Text style={styles.emptyText}>No processing orders found</Text>
                            </>
                        )}
                    </View>
                }
                refreshControl={ // Add RefreshControl
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={fetchProcessingOrders}
                        tintColor={Colors.primary1} // Color of the refresh indicator
                    />
                }
                renderItem={({ item }) => (
                    <RenderComponent
                        item={item}
                        getStatusStyle={getStatusStyle}
                        formatStatus={formatStatus}
                        expandedId={expandedId}
                        toggleExpand={toggleExpand}
                        renderProductItem={renderProductItem}
                        handleNavigateToMap={handleNavigateToMap}
                        handleAcceptOrder={handleAcceptOrder}
                    />
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    screenContainer: {
        flex: 1,
        backgroundColor: '#f8f8f8',
    },
    header: {
        height: 120,
        backgroundColor: Colors.primary1 || '#f84b02',
        justifyContent: 'flex-end',
        paddingBottom: 20,
        paddingHorizontal: 20,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        elevation: 5,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
    listContainer: {
        paddingHorizontal: 20,
        paddingBottom: 20,
        paddingTop: 20,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 50,
    },
    emptyText: {
        marginTop: 10,
        fontSize: 16,
        color: '#888',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        marginBottom: 15,
        overflow: 'hidden',
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
    },
    orderNumber: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    orderDate: {
        fontSize: 12,
        color: '#888',
        marginTop: 2,
    },
    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statusPill: {
        paddingVertical: 5,
        paddingHorizontal: 12,
        borderRadius: 15,
        marginRight: 8,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '500',
        color: '#fff',
    },
    statusRed: {
        backgroundColor: '#FF5E5E',
    },
    statusGreen: {
        backgroundColor: '#33BE00',
    },
    statusBlue: {
        backgroundColor: '#5E9CFF',
    },
    statusDefault: {
        backgroundColor: '#ccc',
    },
    expandedContent: {
        padding: 15,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#444',
        marginBottom: 10,
    },
    productsContainer: {
        paddingBottom: 5,
    },
    productItem: {
        backgroundColor: '#f9f9f9',
        padding: 10,
        borderRadius: 8,
        marginRight: 10,
        width: 120,
        alignItems: 'center',
    },
    productImage: {
        width: 60,
        height: 60,
        resizeMode: 'contain',
        marginBottom: 8,
    },
    productName: {
        fontWeight: '600',
        color: '#333',
        fontSize: 14,
        textAlign: 'center',
    },
    productQty: {
        fontSize: 12,
        color: '#666',
        marginTop: 5,
    },
    deliveryInfo: {
        marginBottom: 15,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    infoText: {
        fontSize: 14,
        color: '#555',
        marginLeft: 8,
        flex: 1,
    },
    paymentSummary: {
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        padding: 12,
        marginTop: 15,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 5,
    },
    summaryLabel: {
        fontSize: 13,
        color: '#666',
    },
    summaryValue: {
        fontSize: 13,
        color: '#333',
        fontWeight: '500',
    },
    discountText: {
        color: '#33BE00',
    },
    totalLabel: {
        fontSize: 14,
        fontWeight: '600',
    },
    totalValue: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.primary1 || '#f84b02',
    },
    buttonsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 15,
        marginBottom: 10,
    },
    mapViewButton: {
        backgroundColor: Colors.primary1 || '#f84b02',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        borderRadius: 10,
        flex: 1,
        marginRight: 8,
    },
    mapViewButtonText: {
        color: '#fff',
        marginLeft: 8,
        fontSize: 16,
        fontWeight: 'bold',
    },
    acceptOrderButton: {
        backgroundColor: Colors.primary1 || '#f84b02',
        paddingVertical: 10,
        borderRadius: 10,
        alignItems: 'center',
        flex: 1,
        marginLeft: 8,
    },
    acceptOrderButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

const RenderComponent = ({ item, getStatusStyle, formatStatus, expandedId, toggleExpand, renderProductItem, handleAcceptOrder, handleNavigateToMap }) => {
    return (
        <View style={styles.card}>
            <TouchableOpacity onPress={() => toggleExpand(item._id)} style={styles.cardHeader}>
                <View>
                    <Text style={styles.orderNumber}>Order #{item.orderNumber}</Text>
                    <Text style={styles.orderDate}>
                        {new Date(item.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                        })}
                    </Text>
                </View>
                <View style={styles.statusContainer}>
                    <View style={[styles.statusPill, getStatusStyle(item.orderStatus)]}>
                        <Text style={styles.statusText}>{formatStatus(item.orderStatus)}</Text>
                    </View>
                    <Ionicons
                        name={expandedId === item._id ? "chevron-up" : "chevron-down"}
                        size={18}
                        color="#666"
                    />
                </View>
            </TouchableOpacity>

            {/* Expanded content */}
            {expandedId === item._id && (
                <View style={styles.expandedContent}>
                    {/* Products */}
                    <Text style={styles.sectionTitle}>Items ({item.products.length})</Text>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.productsContainer}
                    >
                        {item.products.map((product, index) => renderProductItem(product))}
                    </ScrollView>

                    {/* Delivery Info */}
                    <Text style={styles.sectionTitle}>Delivery Info</Text>
                    <View style={styles.deliveryInfo}>
                        <View style={styles.infoRow}>
                            <Ionicons name="person-outline" size={16} color="#666" />
                            <Text style={styles.infoText}>{item.address.fullName}</Text>
                        </View>
                        <View style={styles.infoRow}>
                            <Ionicons name="location-outline" size={16} color="#666" />
                            <Text style={styles.infoText}>
                                {item.address.houseNo}, {item.address.area}
                                {item.address.landmark ? `, ${item.address.landmark}` : ''},
                                {item.address.city} - {item.address.pincode}
                            </Text>
                        </View>
                        <View style={styles.infoRow}>
                            <Ionicons name="car-outline" size={16} color="#666" />
                            <Text style={styles.infoText}>
                                {item.deliveryType === 'delivery' ? 'Home Delivery' : 'Pickup'}
                            </Text>
                        </View>
                    </View>


                    {/* Payment Summary */}
                    <Text style={styles.sectionTitle}>Payment Summary</Text>
                    <View style={styles.paymentSummary}>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Subtotal:</Text>
                            <Text style={styles.summaryValue}>₹{item.subtotal.toFixed(2)}</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Delivery Fee:</Text>
                            <Text style={styles.summaryValue}>₹{item.deliveryCharges.toFixed(2)}</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Fees & Charges:</Text>
                            <Text style={styles.summaryValue}>₹{(item.handlingFee + item.platformFee).toFixed(2)}</Text>
                        </View>
                        {item.promoCodeAmount > 0 && (
                            <View style={styles.summaryRow}>
                                <Text style={[styles.summaryLabel, styles.discountText]}>Discount:</Text>
                                <Text style={[styles.summaryValue, styles.discountText]}>-₹{item.promoCodeAmount.toFixed(2)}</Text>
                            </View>
                        )}
                        <View style={[styles.summaryRow, { marginTop: 8 }]}>
                            <Text style={[styles.summaryLabel, styles.totalLabel]}>Total Amount:</Text>
                            <Text style={[styles.summaryValue, styles.totalValue]}>₹{item.grandTotal.toFixed(2)}</Text>
                        </View>
                    </View>
                    {/* Buttons Container: Map View & Accept Order */}
                    <View style={styles.buttonsContainer}>
                        <TouchableOpacity
                            style={styles.mapViewButton}
                            onPress={() => handleNavigateToMap(item.address)}
                        >
                            <Ionicons name="map-outline" size={20} color="#fff" />
                            <Text style={styles.mapViewButtonText}>View on Map</Text>
                        </TouchableOpacity>

                        {item.orderStatus.toLowerCase() === 'processing' && (
                            <TouchableOpacity
                                style={styles.acceptOrderButton}
                                onPress={() => handleAcceptOrder(item._id)}
                            >
                                <Text style={styles.acceptOrderButtonText}>Accept Order</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            )}
        </View>
    )
}

// const styles = StyleSheet.create({
//     screenContainer: {
//         flex: 1,
//         backgroundColor: '#f8f8f8',
//     },
//     header: {
//         height: 120,
//         backgroundColor: Colors.primary1 || '#f84b02',
//         justifyContent: 'flex-end',
//         paddingBottom: 20,
//         paddingHorizontal: 20,
//         borderBottomLeftRadius: 20,
//         borderBottomRightRadius: 20,
//         elevation: 5,
//     },
//     headerTitle: {
//         fontSize: 24,
//         fontWeight: 'bold',
//         color: '#fff',
//     },
//     listContainer: {
//         paddingHorizontal: 20,
//         paddingBottom: 20,
//         paddingTop: 20,
//     },
//     emptyContainer: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//         paddingVertical: 50,
//     },
//     emptyText: {
//         marginTop: 10,
//         fontSize: 16,
//         color: '#888',
//     },
//     card: {
//         backgroundColor: '#fff',
//         borderRadius: 12,
//         marginBottom: 15,
//         overflow: 'hidden',
//         elevation: 2,
//     },
//     cardHeader: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         padding: 15,
//     },
//     orderNumber: {
//         fontSize: 16,
//         fontWeight: '600',
//         color: '#333',
//     },
//     orderDate: {
//         fontSize: 12,
//         color: '#888',
//         marginTop: 2,
//     },
//     statusContainer: {
//         flexDirection: 'row',
//         alignItems: 'center',
//     },
//     statusPill: {
//         paddingVertical: 5,
//         paddingHorizontal: 12,
//         borderRadius: 15,
//         marginRight: 8,
//     },
//     statusText: {
//         fontSize: 12,
//         fontWeight: '500',
//         color: '#fff',
//     },
//     statusRed: {
//         backgroundColor: '#FF5E5E',
//     },
//     statusGreen: {
//         backgroundColor: '#33BE00',
//     },
//     statusBlue: {
//         backgroundColor: '#5E9CFF',
//     },
//     statusDefault: {
//         backgroundColor: '#ccc',
//     },
//     expandedContent: {
//         padding: 15,
//         borderTopWidth: 1,
//         borderTopColor: '#f0f0f0',
//     },
//     sectionTitle: {
//         fontSize: 14,
//         fontWeight: '600',
//         color: '#444',
//         marginBottom: 10,
//     },
//     productsContainer: {
//         paddingBottom: 5,
//     },
//     productItem: {
//         backgroundColor: '#f9f9f9',
//         padding: 10,
//         borderRadius: 8,
//         marginRight: 10,
//         width: 120,
//         alignItems: 'center',
//     },
//     productImage: {
//         width: 60,
//         height: 60,
//         resizeMode: 'contain',
//         marginBottom: 8,
//     },
//     productName: {
//         fontWeight: '600',
//         color: '#333',
//         fontSize: 14,
//         textAlign: 'center',
//     },
//     productQty: {
//         fontSize: 12,
//         color: '#666',
//         marginTop: 5,
//     },
//     deliveryInfo: {
//         marginBottom: 15,
//     },
//     infoRow: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         marginBottom: 8,
//     },
//     infoText: {
//         fontSize: 14,
//         color: '#555',
//         marginLeft: 8,
//         flex: 1,
//     },
//     paymentSummary: {
//         backgroundColor: '#f9f9f9',
//         borderRadius: 8,
//         padding: 12,
//         marginTop: 15,
//     },
//     summaryRow: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         marginBottom: 5,
//     },
//     summaryLabel: {
//         fontSize: 13,
//         color: '#666',
//     },
//     summaryValue: {
//         fontSize: 13,
//         color: '#333',
//         fontWeight: '500',
//     },
//     discountText: {
//         color: '#33BE00',
//     },
//     totalLabel: {
//         fontSize: 14,
//         fontWeight: '600',
//     },
//     totalValue: {
//         fontSize: 14,
//         fontWeight: '600',
//         color: Colors.primary1 || '#f84b02',
//     },
//     // New styles for side-by-side buttons
//     buttonsContainer: {
//         flexDirection: 'row',
//         justifyContent: 'space-between', // Distributes space evenly
//         marginTop: 15,
//         marginBottom: 10,
//     },
//     mapViewButton: {
//         backgroundColor: Colors.primary1 || '#f84b02',
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'center',
//         paddingVertical: 10,
//         borderRadius: 10,
//         flex: 1, // Take equal space
//         marginRight: 8, // Space between buttons
//     },
//     mapViewButtonText: {
//         color: '#fff',
//         marginLeft: 8,
//         fontSize: 16,
//         fontWeight: 'bold',
//     },
//     acceptOrderButton: {
//         backgroundColor: Colors.primary1 || '#f84b02',
//         paddingVertical: 10, // Adjusted padding to match map button
//         borderRadius: 10,
//         alignItems: 'center',
//         flex: 1, // Take equal space
//         marginLeft: 8, // Space between buttons
//     },
//     acceptOrderButtonText: {
//         color: '#fff',
//         fontSize: 16,
//         fontWeight: 'bold',
//     },
// });