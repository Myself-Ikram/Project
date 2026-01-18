import React, { useEffect, useState, useCallback } from 'react'; // Import useCallback
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator, RefreshControl } from 'react-native'; // Import RefreshControl
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/styles';
import { useAuth } from '../../context/AuthContext';
import { getCoupons } from '../../libs/products';
import { useToast } from '../../hooks/ToastProvider';

export default function WalletScreen() {
    const { showToast } = useToast()
    const { userDetails } = useAuth();
    const [amount, setAmount] = useState('100');
    const [promocode, setPromocode] = useState('');
    const [coupons, setCoupons] = useState([]);
    const [selectedCoupon, setSelectedCoupon] = useState(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false); // New state for RefreshControl
    const presetAmounts = [500, 1000, 1500, 2000];

    useEffect(() => {
        if (
            selectedCoupon &&
            (Number(amount) < selectedCoupon.minOrderValue)
        ) {
            setSelectedCoupon(null);
        }
    }, [amount, selectedCoupon]);

    // Wrap fetchCoupons in useCallback to prevent unnecessary re-creations
    const fetchCoupons = useCallback(async () => {
        if (!refreshing) setLoading(true); // Only show full loader if not a pull-to-refresh
        const minTime = new Promise(res => setTimeout(res, 1000));
        try {
            const res = await getCoupons('wallet');
            console.log(res.data?.map(i => i?.type), 'res');

            await minTime;
            if (res.success) {
                setCoupons(res.data || []);
            } else {
                showToast(res.message, 'error')
                // Alert.alert('Error', res.message);
            }
        } catch (e) {
            showToast('Could not fetch coupons', 'error')
            // Alert.alert('Error', ); // More specific error message
        } finally {
            setLoading(false);
            setRefreshing(false); // Stop refreshing animation
        }
    }, [refreshing]); // Add refreshing as a dependency

    useEffect(() => {
        fetchCoupons();
    }, [fetchCoupons]); // Depend on fetchCoupons (the memoized version)

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        fetchCoupons();
    }, [fetchCoupons]); // Depend on fetchCoupons

    const filteredCoupons = coupons.filter(c =>
        c.code.toLowerCase().includes(promocode.trim().toLowerCase())
    );

    const amountNum = Number(amount) || 0;
    const applicableCoupons = filteredCoupons.filter(c => amountNum >= c.minOrderValue);
    const notApplicableCoupons = filteredCoupons.filter(c => amountNum < c.minOrderValue);

    let walletAddition = amountNum;
    let discount = 0;
    if (selectedCoupon && amountNum >= selectedCoupon.minOrderValue) {
        discount = Math.min(
            (walletAddition * selectedCoupon.discountValue) / 100,
            selectedCoupon.maxDiscount
        );
        walletAddition += discount;
    }

    if (loading && !refreshing) { // Only show full screen loader if not refreshing
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
                <ActivityIndicator size="large" color={Colors.primaryColor} />
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
            {/* Header */}
            <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 15,
                justifyContent: 'center',
                backgroundColor: 'white',
                elevation: 3,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                marginBottom: 10
            }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', color: Colors.primaryColor }}>Wallet</Text>
            </View>

            <ScrollView
                contentContainerStyle={{ paddingBottom: 100 }}
                showsVerticalScrollIndicator={false}
                refreshControl={ // Add RefreshControl here
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={[Colors.primaryColor]} // Customize loading spinner color (Android)
                        tintColor={Colors.primaryColor} // Customize loading spinner color (iOS)
                    />
                }
            >
                {/* Balance Card */}
                <View style={{
                    backgroundColor: 'white',
                    borderRadius: 10,
                    padding: 15,
                    margin: 15,
                    elevation: 2,
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.1,
                    shadowRadius: 3,
                }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Text style={{ fontSize: 16, fontWeight: '600', color: '#555' }}>Your Balance</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Text style={{ fontSize: 18, fontWeight: 'bold', color: Colors.voilentRed }}>
                                {Number(userDetails?.walletBalance).toFixed(2) || '0.00'}
                            </Text>
                            <Ionicons name="wallet" size={20} color={Colors.voilentRed} style={{ marginLeft: 5 }} />
                        </View>
                    </View>
                </View>

                {/* Recharge Section */}
                <View style={{
                    backgroundColor: 'white',
                    borderRadius: 10,
                    padding: 15,
                    marginHorizontal: 15,
                    marginBottom: 15,
                    elevation: 2,
                }}>
                    <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 10, color: Colors.primaryColor }}>Recharge Amount</Text>

                    <View style={{
                        flexDirection: 'row',
                        borderWidth: 1,
                        borderColor: Colors.primaryColor,
                        borderRadius: 8,
                        alignItems: 'center',
                        paddingHorizontal: 15,
                        height: 50,
                    }}>
                        <Text style={{ fontSize: 18, marginRight: 5, color: Colors.primaryColor }}>₹</Text>
                        <TextInput
                            style={{ flex: 1, height: 40, fontSize: 16 }}
                            placeholder="Enter Amount"
                            placeholderTextColor="#999"
                            keyboardType="numeric"
                            value={amount}
                            onChangeText={setAmount}
                        />
                    </View>
                    <Text style={{
                        fontSize: 10, marginBottom: 15, color: Colors.primaryColor
                    }}>* Minimum amount ₹100</Text>

                    <Text style={{ fontSize: 12, color: '#666', marginBottom: 10 }}>Quick Select Amount</Text>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 }}>
                        {presetAmounts.map((amt, index) => (
                            <TouchableOpacity
                                key={index}
                                onPress={() => setAmount(amt.toString())}
                                style={{
                                    borderWidth: 1,
                                    borderColor: amount === amt.toString() ? Colors.primaryColor : '#ddd',
                                    borderRadius: 8,
                                    paddingVertical: 10,
                                    paddingHorizontal: 15,
                                    backgroundColor: amount === amt.toString() ? '#f0f9ff' : 'white',
                                }}
                            >
                                <Text style={{
                                    fontSize: 16,
                                    color: amount === amt.toString() ? Colors.primaryColor : '#333',
                                    fontWeight: amount === amt.toString() ? '600' : '400'
                                }}>
                                    ₹{amt}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Promo Codes Section */}
                <View style={{
                    backgroundColor: 'white',
                    borderRadius: 10,
                    padding: 15,
                    marginHorizontal: 15,
                    marginBottom: 15,
                    elevation: 2,
                }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 15 }}>
                        <Ionicons name="pricetags" size={20} color={Colors.primaryColor} style={{ marginRight: 8 }} />
                        <Text style={{
                            fontSize: 16,
                            fontWeight: 'bold',
                            color: Colors.primaryColor
                        }}>
                            Available Promo Codes
                        </Text>
                    </View>

                    {/* Search Bar */}
                    <View style={{
                        flexDirection: 'row',
                        backgroundColor: '#f8f9fa',
                        borderRadius: 8,
                        paddingHorizontal: 15,
                        height: 45,
                        alignItems: 'center',
                        marginBottom: 15,
                    }}>
                        <Ionicons name="search" size={18} color="#888" style={{ marginRight: 10 }} />
                        <TextInput
                            placeholder="Search promo code..."
                            placeholderTextColor="#999"
                            value={promocode}
                            onChangeText={setPromocode}
                            style={{
                                flex: 1,
                                fontSize: 14,
                                color: '#333',
                            }}
                        />
                    </View>

                    {filteredCoupons.length === 0 && (
                        <View style={{
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: 20,
                            backgroundColor: '#fafafa',
                            borderRadius: 8,
                            marginBottom: 15
                        }}>
                            <Ionicons name="pricetag-outline" size={40} color="#ccc" />
                            <Text style={{
                                color: '#888',
                                marginTop: 10,
                                fontSize: 14
                            }}>
                                No coupons found
                            </Text>
                        </View>
                    )}

                    {/* Applicable Coupons */}
                    {applicableCoupons.length > 0 && (
                        <Text style={{
                            color: Colors.primaryColor,
                            fontWeight: '600',
                            marginBottom: 10,
                            fontSize: 13,
                            textTransform: 'uppercase'
                        }}>
                            Applicable Offers ({applicableCoupons.length})
                        </Text>
                    )}

                    {applicableCoupons.map((coupon) => (
                        <TouchableOpacity
                            key={coupon._id}
                            onPress={() => setSelectedCoupon(coupon)}
                            activeOpacity={0.8}
                            style={{
                                borderRadius: 8,
                                overflow: 'hidden',
                                borderWidth: 1.5,
                                borderColor: selectedCoupon?._id === coupon._id ? Colors.primaryColor : '#e0e0e0',
                                backgroundColor: selectedCoupon?._id === coupon._id ? '#f0f9ff' : 'white',
                                marginBottom: 12,
                            }}
                        >
                            <View style={{
                                flexDirection: 'row',
                                padding: 12,
                                alignItems: 'center'
                            }}>
                                <View style={{
                                    backgroundColor: Colors.primaryColor,
                                    width: 36,
                                    height: 36,
                                    borderRadius: 18,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    marginRight: 12
                                }}>
                                    <Ionicons name="pricetag" size={18} color="white" />
                                </View>
                                <View style={{ flex: 1 }}>
                                    <Text style={{
                                        fontWeight: 'bold',
                                        fontSize: 15,
                                        color: Colors.primaryColor,
                                        marginBottom: 2
                                    }}>
                                        {coupon.code}
                                    </Text>
                                    <Text style={{
                                        fontSize: 12,
                                        color: '#555',
                                    }}>
                                        {coupon.discountValue}% discount (max ₹{coupon.maxDiscount})
                                    </Text>
                                </View>
                                <Ionicons
                                    name={selectedCoupon?._id === coupon._id ? "checkmark-circle" : "ellipse-outline"}
                                    size={20}
                                    color={selectedCoupon?._id === coupon._id ? Colors.primaryColor : '#ccc'}
                                />
                            </View>
                            <View style={{
                                backgroundColor: '#f8f8f8',
                                padding: 8,
                                borderTopWidth: 1,
                                borderTopColor: '#eee'
                            }}>
                                <Text style={{
                                    fontSize: 11,
                                    color: '#666'
                                }}>
                                    Min. order: ₹{coupon.minOrderValue} • Valid till: {new Date(coupon.endDate).toLocaleDateString()}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    ))}

                    {/* Not Applicable Coupons */}
                    {notApplicableCoupons.length > 0 && (
                        <Text style={{
                            color: '#888',
                            fontWeight: '600',
                            marginTop: 15,
                            marginBottom: 10,
                            fontSize: 13,
                            textTransform: 'uppercase'
                        }}>
                            More Offers ({notApplicableCoupons.length})
                        </Text>
                    )}

                    {notApplicableCoupons.map((coupon) => (
                        <View
                            key={coupon._id}
                            style={{
                                borderRadius: 8,
                                overflow: 'hidden',
                                borderWidth: 1,
                                borderColor: '#e0e0e0',
                                backgroundColor: '#f9f9f9',
                                opacity: 0.7,
                                marginBottom: 12,
                            }}
                        >
                            <View style={{
                                flexDirection: 'row',
                                padding: 12,
                                alignItems: 'center'
                            }}>
                                <View style={{
                                    backgroundColor: '#bbb',
                                    width: 36,
                                    height: 36,
                                    borderRadius: 18,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    marginRight: 12
                                }}>
                                    <Ionicons name="pricetag" size={18} color="white" />
                                </View>
                                <View style={{ flex: 1 }}>
                                    <Text style={{
                                        fontWeight: 'bold',
                                        fontSize: 15,
                                        color: '#888',
                                        marginBottom: 2
                                    }}>
                                        {coupon.code}
                                    </Text>
                                    <Text style={{
                                        fontSize: 12,
                                        color: '#888',
                                    }}>
                                        {coupon.discountValue}% discount (max ₹{coupon.maxDiscount})
                                    </Text>
                                </View>
                                <Ionicons
                                    name="information-circle-outline"
                                    size={20}
                                    color="#888"
                                />
                            </View>
                            <View style={{
                                backgroundColor: '#f0f0f0',
                                padding: 8,
                                borderTopWidth: 1,
                                borderTopColor: '#e0e0e0'
                            }}>
                                <Text style={{
                                    fontSize: 11,
                                    color: '#888'
                                }}>
                                    Add ₹{coupon.minOrderValue - amountNum} more to avail • Valid till: {new Date(coupon.endDate).toLocaleDateString()}
                                </Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Calculation Section */}
                {selectedCoupon && (
                    <View style={{
                        backgroundColor: 'white',
                        borderRadius: 10,
                        padding: 15,
                        marginHorizontal: 15,
                        marginBottom: 15,
                        elevation: 2,
                        borderLeftWidth: 4,
                        borderLeftColor: Colors.primaryColor,
                    }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
                            <Ionicons name="calculator" size={20} color={Colors.primaryColor} style={{ marginRight: 8 }} />
                            <Text style={{
                                fontSize: 16,
                                fontWeight: 'bold',
                                color: Colors.primaryColor
                            }}>
                                Payment Summary
                            </Text>
                        </View>

                        <View style={{ marginBottom: 5 }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 }}>
                                <Text style={{ fontSize: 14, color: '#666' }}>Recharge Amount:</Text>
                                <Text style={{ fontSize: 14, fontWeight: '500' }}>₹{amount || 0}</Text>
                            </View>

                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 }}>
                                <Text style={{ fontSize: 14, color: '#666' }}>Promo Code Applied:</Text>
                                <Text style={{ fontSize: 14, fontWeight: '500', color: Colors.primaryColor }}>
                                    {selectedCoupon.code}
                                </Text>
                            </View>

                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 }}>
                                <Text style={{ fontSize: 14, color: '#666' }}>Discount ({selectedCoupon.discountValue}%):</Text>
                                <Text style={{ fontSize: 14, fontWeight: '500', color: '#4CAF50' }}>
                                    +₹{discount.toFixed(2)} {/* Added toFixed(2) for consistent display */}
                                </Text>
                            </View>
                        </View>

                        <View style={{
                            height: 1,
                            backgroundColor: '#eee',
                            marginVertical: 8
                        }} />

                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#333' }}>Total Wallet Addition:</Text>
                            <Text style={{ fontSize: 16, fontWeight: 'bold', color: Colors.primaryColor }}>
                                ₹{walletAddition.toFixed(2)} {/* Added toFixed(2) for consistent display */}
                            </Text>
                        </View>
                    </View>
                )}
            </ScrollView>

            {/* Confirm Order Button */}
            {Number(amount) >= 100 && <View style={{
                backgroundColor: 'white',
                padding: 15,
                borderTopWidth: 1,
                borderTopColor: '#eee',
                elevation: 5,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: -2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
            }}>
                <TouchableOpacity
                    style={{
                        backgroundColor: Colors.primaryColor,
                        paddingVertical: 14,
                        borderRadius: 8,
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexDirection: 'row',
                    }}
                    activeOpacity={0.9}
                >
                    <Text style={{
                        color: '#fff',
                        fontSize: 16,
                        fontWeight: 'bold',
                        marginRight: 8
                    }}>
                        Pay ₹{amount || 0}
                    </Text>
                    <Ionicons name="arrow-forward" size={18} color="white" />
                </TouchableOpacity>
            </View>}
        </View>
    );
}