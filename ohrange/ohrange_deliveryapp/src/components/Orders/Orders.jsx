import React, { useEffect, useState } from 'react';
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
    TextInput, // Import TextInput for OTP
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/color';
import { useAuth } from '../../../context/MyContext';
import { getMyOrders, updateOrderStatus } from '../../../libs/apis'; // Assuming updateOrderStatus is a new API call
import { SERVER } from '../../../constants/constant';

if (Platform.OS === 'android') {
    UIManager.setLayoutAnimationEnabledExperimental &&
        UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function OrdersScreen() {
    const { userDetails } = useAuth()
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [expandedId, setExpandedId] = useState(null);
    const [activeTab, setActiveTab] = useState('incomplete'); // 'completed' or 'incomplete'
    const [otp, setOtp] = useState(''); // State for OTP input
    const [isOtpModalVisible, setIsOtpModalVisible] = useState(false); // State for OTP modal visibility
    const [currentOrderIdForOtp, setCurrentOrderIdForOtp] = useState(null); // To store orderId when OTP is needed


    const fetchOrders = async () => {
        try {
            setLoading(true);
            const res = await getMyOrders();
            if (res.success) {
                setOrders(res.data)
            } else {
                Alert.alert('Error', res.message || 'Try Again!');
            }
        } catch (e) {
            console.error("Failed to fetch orders:", e);
            Alert.alert('Error', 'Failed to fetch orders. Please try again!');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders()
    }, [])

    const toggleExpand = (id) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpandedId(expandedId === id ? null : id);
    };

    const getStatusStyle = (status) => {
        status = status.toLowerCase();
        if (status === 'delivered') return styles.statusGreen;
        if (status === 'cancelled' || status === 'failed') return styles.statusRed;
        if (status === 'assigned' || status === 'preparing' || status === 'out for delivery') return styles.statusBlue;
        return styles.statusDefault;
    };

    const formatStatus = (status) => {
        return status.split(' ').map(word =>
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    };

    const filteredOrders = orders.filter(order => {
        if (activeTab === 'completed') {
            return order.orderStatus.toLowerCase() === 'delivered';
        } else {
            return order.orderStatus.toLowerCase() !== 'delivered';
        }
    });

    const handleStatusUpdate = async (orderId, currentStatus) => {
        let newStatus = '';
        let requiresOtp = false;

        if (currentStatus.toLowerCase() === 'assigned') {
            newStatus = 'outfordelivery';
        } else if (currentStatus.toLowerCase() === 'outfordelivery') {
            newStatus = 'delivered';
            requiresOtp = true;
        }

        if (requiresOtp) {
            setCurrentOrderIdForOtp(orderId);
            setIsOtpModalVisible(true);
        } else if (newStatus) {
            await confirmStatusUpdate(orderId, newStatus);
        }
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

    const confirmStatusUpdate = async (orderId, status, otpCode = '') => {
        try {
            setLoading(true);
            const queryParams = { status };
            if (otpCode) {
                queryParams.otp = otpCode;
            }

            const res = await updateOrderStatus(orderId, queryParams); // This is your new API call
            if (res.success) {
                Alert.alert('Success', 'Order status updated successfully!');
                fetchOrders(); // Refresh orders after update
            } else {
                Alert.alert('Error', res.message || 'Failed to update order status.');
            }
        } catch (e) {
            console.error("Failed to update order status:", e);
            Alert.alert('Error', 'Failed to update order status. Please try again!');
        } finally {
            setLoading(false);
            setIsOtpModalVisible(false); // Close OTP modal
            setOtp(''); // Clear OTP input
            setCurrentOrderIdForOtp(null); // Clear stored orderId
        }
    };

    const renderProductItem = (product) => {
        const imageUrl = product.productId.productImages?.[0]
            ? { uri: `${SERVER}${product.productId.productImages[0]}` }
            : require('../../../assets/logo-nobg.png')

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
                <Text style={styles.headerTitle}>My Orders</Text>
            </View>

            {/* Tabs */}
            <View style={styles.tabContainer}>
                <TouchableOpacity
                    style={[styles.tabButton, activeTab === 'incomplete' && styles.activeTab]}
                    onPress={() => setActiveTab('incomplete')}
                >
                    <Text style={[styles.tabText, activeTab === 'incomplete' && styles.activeTabText]}>
                        In Progress
                    </Text>
                    {activeTab === 'incomplete' && <View style={styles.activeTabIndicator} />}
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tabButton, activeTab === 'completed' && styles.activeTab]}
                    onPress={() => setActiveTab('completed')}
                >
                    <Text style={[styles.tabText, activeTab === 'completed' && styles.activeTabText]}>
                        Completed
                    </Text>
                    {activeTab === 'completed' && <View style={styles.activeTabIndicator} />}
                </TouchableOpacity>
            </View>

            {/* Orders List */}
            <FlatList
                data={filteredOrders}
                keyExtractor={(item) => item._id}
                contentContainerStyle={styles.listContainer}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Ionicons name="receipt-outline" size={50} color="#ccc" />
                        <Text style={styles.emptyText}>No {activeTab === 'completed' ? 'completed' : 'in progress'} orders found</Text>
                    </View>
                }
                renderItem={({ item }) => (
                    <RenderComponent item={item} getStatusStyle={getStatusStyle} expandedId={expandedId} toggleExpand={toggleExpand} handleStatusUpdate={handleStatusUpdate} formatStatus={formatStatus} renderProductItem={renderProductItem} activeTab={activeTab} handleNavigateToMap={handleNavigateToMap} />
                )}
            />
            {/* OTP Modal */}
            {isOtpModalVisible && (
                <View style={styles.otpModalOverlay}>
                    <View style={styles.otpModalContainer}>
                        <Text style={styles.otpModalTitle}>Enter OTP for Delivery</Text>
                        <TextInput
                            style={styles.otpInput}
                            placeholder="Enter OTP"
                            keyboardType="numeric"
                            maxLength={6}
                            value={otp}
                            onChangeText={setOtp}
                        />
                        <View style={styles.otpModalButtons}>
                            <TouchableOpacity
                                style={styles.otpModalButtonCancel}
                                onPress={() => {
                                    setIsOtpModalVisible(false);
                                    setOtp('');
                                    setCurrentOrderIdForOtp(null);
                                }}
                            >
                                <Text style={styles.otpModalButtonTextCancel}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.otpModalButtonConfirm, otp.length !== 6 && { opacity: 0.5 }]}
                                onPress={() => confirmStatusUpdate(currentOrderIdForOtp, 'delivered', otp)}
                                disabled={otp.length !== 6}
                            >
                                <Text style={styles.otpModalButtonTextConfirm}>Confirm</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            )}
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
    tabContainer: {
        flexDirection: 'row',
        marginHorizontal: 20,
        marginTop: 20,
        marginBottom: 10,
        backgroundColor: '#f0f0f0',
        borderRadius: 10,
        overflow: 'hidden',
    },
    tabButton: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        position: 'relative',
    },
    activeTab: {
        backgroundColor: '#fff',
    },
    activeTabIndicator: {
        position: 'absolute',
        bottom: 0,
        height: 3,
        width: '100%',
        backgroundColor: Colors.primary1 || '#f84b02',
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666',
    },
    activeTabText: {
        color: Colors.primary1 || '#f84b02',
    },
    listContainer: {
        paddingHorizontal: 20,
        paddingBottom: 20,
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
    callButton: {
        backgroundColor: Colors.primary1 || '#f84b02',
        padding: 6,
        borderRadius: 20,
        marginLeft: 10,
    },
    paymentSummary: {
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        padding: 12,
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
    // New styles for the update status button and OTP modal
    updateStatusButton: {
        backgroundColor: Colors.primary1 || '#f84b02',
        paddingVertical: 12,
        borderRadius: 10,
        marginTop: 15,
        alignItems: 'center',
    },
    updateStatusButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    otpModalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    otpModalContainer: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        width: '80%',
        alignItems: 'center',
        elevation: 10,
    },
    otpModalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#333',
    },
    otpInput: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        width: '100%',
        textAlign: 'center',
        fontSize: 18,
        marginBottom: 20,
    },
    otpModalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
    },
    otpModalButtonCancel: {
        backgroundColor: '#ccc',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
        flex: 1,
        marginRight: 10,
        alignItems: 'center',
    },
    otpModalButtonConfirm: {
        backgroundColor: Colors.primary1 || '#f84b02',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
        flex: 1,
        marginLeft: 10,
        alignItems: 'center',
    },
    otpModalButtonTextCancel: {
        color: '#333',
        fontWeight: '600',
    },
    otpModalButtonTextConfirm: {
        color: '#fff',
        fontWeight: '600',
    },
    mapViewButtonText: {
        color: '#fff',
        marginLeft: 8,
        fontSize: 16,
        fontWeight: 'bold',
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

const RenderComponent = ({ item, getStatusStyle, expandedId, toggleExpand, handleStatusUpdate, handleNavigateToMap, formatStatus, renderProductItem, activeTab }) => {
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
                                {item.address.houseNo}, {item.address.area}, {item.address.city} - {item.address.pincode}
                            </Text>
                        </View>
                        <View style={styles.infoRow}>
                            <Ionicons name="call-outline" size={16} color="#666" />
                            <Text style={styles.infoText}>{item.address.phoneNumber}</Text>
                            <TouchableOpacity
                                onPress={() => Linking.openURL(`tel:${item.address.phoneNumber}`)}
                                style={styles.callButton}
                            >
                                <Ionicons name="call" size={16} color="#fff" />
                            </TouchableOpacity>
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

                    {/* Action Button for Status Update */}
                    {activeTab === 'incomplete' && (item.orderStatus.toLowerCase() === 'assigned' || item.orderStatus.toLowerCase() === 'outfordelivery') && (
                        <View style={styles.buttonsContainer}>
                            <TouchableOpacity
                                style={styles.mapViewButton}
                                onPress={() => handleNavigateToMap(item.address)}
                            >
                                <Ionicons name="map-outline" size={20} color="#fff" />
                                <Text style={styles.mapViewButtonText}>View on Map</Text>
                            </TouchableOpacity>

                            {activeTab === 'incomplete' && (item.orderStatus.toLowerCase() === 'assigned' || item.orderStatus.toLowerCase() === 'outfordelivery') && (
                                <TouchableOpacity
                                    // style={styles.updateStatusButton}
                                    style={styles.mapViewButton}

                                    onPress={() => handleStatusUpdate(item._id, item.orderStatus)}
                                >
                                    <Text style={styles.updateStatusButtonText}>
                                        {item.orderStatus.toLowerCase() === 'assigned' ? 'Out for Delivery' : 'Mark as Delivered'}
                                    </Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    )}
                </View>
            )}
        </View>
    )
}