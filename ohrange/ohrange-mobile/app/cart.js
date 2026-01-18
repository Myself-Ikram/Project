import React, { useState, useMemo, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    Image,
    TextInput,
    Alert,
    FlatList,
    ActivityIndicator
} from 'react-native';
import { Ionicons, FontAwesome5, MaterialIcons, Entypo } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, SERVER } from '../constants/styles';
import { useAuth } from '../context/AuthContext';
import { deleteProduct, updateProduct } from '../libs/user';
import { getCoupons } from '../libs/products';
import { bookOrder, getCharges } from '../libs/order';
import { calculateCartDetails, calculateCouponDiscount, calculateTotalGST } from '../libs/calculations';
import { useToast } from '../hooks/ToastProvider';

// ==================== COMPONENT 1: Header ====================
const CartHeader = ({ onBackPress }) => (
    <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        justifyContent: 'center',
        backgroundColor: 'white',
        elevation: 5
    }}>
        <TouchableOpacity style={{ position: 'absolute', left: 10 }} onPress={onBackPress}>
            <Ionicons name={"arrow-back"} size={24} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Your Cart</Text>
    </View>
);

// ==================== COMPONENT 2: Delivery Note ====================
const DeliveryNote = () => (
    <View style={{ padding: 10, flexDirection: 'row', alignItems: 'center', backgroundColor: 'white' }}>
        <View style={{ backgroundColor: Colors.primaryColor, padding: 10, borderRadius: 10 }}>
            <MaterialIcons name="av-timer" size={25} color="white" />
        </View>
        <Text style={{ marginLeft: 10, fontSize: 20, fontWeight: 'bold' }}>Delivery in 5 mins</Text>
    </View>
);

// ==================== COMPONENT 3: Cart Item ====================
const CartItem = ({ item, onDelete, onDecrease, onIncrease }) => (
    <View style={{ flexDirection: 'row', alignItems: 'center', padding: 15, backgroundColor: 'white' }}>
        <TouchableOpacity onPress={() => onDelete(item?.productId?._id)} style={{ position: 'absolute', zIndex: 10, left: 10, top: 5 }}>
            <Text >
                <Entypo name="circle-with-cross" size={20} color={Colors.voilentRed} />
            </Text>
        </TouchableOpacity>
        <Image source={{ uri: `${SERVER}${item?.productId?.productImages?.[0]}` }} resizeMode='contain' style={{ width: 50, height: 50, borderRadius: 8, backgroundColor: Colors.lightBlue }} />
        <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={{ fontWeight: 'bold', fontSize: 14 }}>{item?.productId?.productName}</Text>
            <Text style={{ fontSize: 12, color: 'gray' }}>{item?.quantity} pack </Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <TouchableOpacity onPress={onDecrease} style={{ backgroundColor: '#ccc', borderRadius: 20, padding: 5 }}>
                <FontAwesome5 name="minus" size={10} color="#000" />
            </TouchableOpacity>
            <Text>{item?.quantity}</Text>
            <TouchableOpacity onPress={onIncrease} style={{ backgroundColor: Colors.primaryColor, borderRadius: 20, padding: 5 }}>
                <FontAwesome5 name="plus" size={10} color="#fff" />
            </TouchableOpacity>
        </View>
        <View style={{ alignItems: 'flex-end', marginLeft: 10 }}>
            <Text style={{ fontWeight: 'bold' }}>₹{item?.productId?.price}</Text>
            <Text style={{ fontSize: 10, textDecorationLine: 'line-through', color: 'gray' }}>MRP {item?.productId?.mrp}</Text>
        </View>
    </View>
);

// ==================== COMPONENT 4: Add More Items ====================
const AddMoreItems = ({ onPress }) => (
    <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 15,
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderStyle: 'dashed',
        borderColor: Colors.lightGray
    }}>
        <Text>Missed Something?</Text>
        <TouchableOpacity
            onPress={onPress}
            style={{
                backgroundColor: Colors.primaryColor,
                paddingHorizontal: 15,
                paddingVertical: 5,
                borderRadius: 5
            }}>
            <Text style={{ color: '#fff' }}>+ Add More Items</Text>
        </TouchableOpacity>
    </View>
);

// ==================== COMPONENT 5: Promo Code Search ====================
const PromoCodeSearch = ({ value, onChangeText }) => (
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
            value={value}
            onChangeText={onChangeText}
            style={{
                flex: 1,
                fontSize: 14,
                color: '#333',
            }}
        />
    </View>
);

// ==================== COMPONENT 6: Coupon Item ====================
const CouponItem = ({
    coupon,
    isSelected,
    onSelect,
    isApplicable,
    amountNum
}) => (
    <TouchableOpacity
        onPress={() => isApplicable && onSelect(coupon)}
        activeOpacity={0.8}
        style={{
            borderRadius: 8,
            overflow: 'hidden',
            borderWidth: 1.5,
            borderColor: isSelected ? Colors.primaryColor : '#e0e0e0',
            backgroundColor: isSelected ? '#f0f9ff' : 'white',
            marginBottom: 12,
            opacity: isApplicable ? 1 : 0.7
        }}
    >
        <View style={{
            flexDirection: 'row',
            padding: 12,
            alignItems: 'center'
        }}>
            <View style={{
                backgroundColor: isApplicable ? Colors.primaryColor : '#bbb',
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
                    color: isApplicable ? Colors.primaryColor : '#888',
                    marginBottom: 2
                }}>
                    {coupon.code}
                </Text>
                <Text style={{
                    fontSize: 12,
                    color: isApplicable ? '#555' : '#888',
                }}>
                    {coupon.discountValue}% discount (max ₹{coupon.maxDiscount})
                </Text>
            </View>
            {isApplicable ? (
                <Ionicons
                    name={isSelected ? "checkmark-circle" : "ellipse-outline"}
                    size={20}
                    color={isSelected ? Colors.primaryColor : '#ccc'}
                />
            ) : (
                <Ionicons
                    name="information-circle-outline"
                    size={20}
                    color="#888"
                />
            )}
        </View>
        <View style={{
            backgroundColor: isApplicable ? '#f8f8f8' : '#f0f0f0',
            padding: 8,
            borderTopWidth: 1,
            borderTopColor: isApplicable ? '#eee' : '#e0e0e0'
        }}>
            <Text style={{
                fontSize: 11,
                color: isApplicable ? '#666' : '#888'
            }}>
                {isApplicable
                    ? `Min. order: ₹${coupon.minOrderValue} • Valid till: ${new Date(coupon.endDate).toLocaleDateString()}`
                    : `Add ₹${coupon.minOrderValue - amountNum} more to avail • Valid till: ${new Date(coupon.endDate).toLocaleDateString()}`
                }
            </Text>
        </View>
    </TouchableOpacity>
);

// ==================== COMPONENT 7: Delivery Type ====================
const DeliveryType = ({
    selectedDelivery,
    setSelectedDelivery,
    charges
}) => (
    <View style={{ padding: 15, marginTop: 5, backgroundColor: 'white' }}>
        <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 10, textAlign: 'center' }}>Delivery Type</Text>
        {['Standard', 'Express'].map((type) => (
            <TouchableOpacity
                key={type}
                onPress={() => setSelectedDelivery(type)}
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 10,
                    paddingBottom: 5,
                    borderBottomWidth: 1,
                    borderStyle: 'dashed',
                    borderColor: Colors.lightGray
                }}
            >
                <Ionicons
                    name={selectedDelivery === type ? 'radio-button-on' : 'radio-button-off'}
                    size={20}
                    color={selectedDelivery === type ? Colors.primaryColor : 'gray'}
                />
                <View>
                    <Text style={{ marginLeft: 10, fontSize: 15, fontWeight: 'bold' }}>{type}</Text>
                    <Text style={{ marginLeft: 10, color: 'gray', fontSize: 13 }}>₹{charges?.[type === 'Standard' ? 'standardDeliveryCost' : 'expressDeliveryCost']}</Text>
                </View>
            </TouchableOpacity>
        ))}
    </View>
);

// ==================== COMPONENT 8: Delivery Tip ====================
const DeliveryTip = ({ selectedTip, setSelectedTip }) => {
    const [customMode, setCustomMode] = useState(false);
    const [customValue, setCustomValue] = useState('');

    const predefinedTips = [
        { label: "😐 5", value: 5 },
        { label: "😄 10", value: 10 },
        { label: "😍 15", value: 15 },
        { label: "👏 20", value: 20 }
    ];

    const handleCustomSubmit = () => {
        const parsedValue = parseFloat(customValue);
        if (!isNaN(parsedValue) && parsedValue >= 0) {
            setSelectedTip(parsedValue);
        } else {
            setSelectedTip(null);
        }
    };

    return (
        <View>
            {/* Header */}
            <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
                borderBottomWidth: 1,
                paddingHorizontal: 15,
                borderStyle: 'dashed',
                paddingBottom: 10,
                backgroundColor: 'white',
                borderColor: Colors.lightGray,
                marginTop: 5,
                paddingTop: 10
            }}>
                <FontAwesome5 size={20} name={'money-bill-wave'} />
                <View>
                    <Text style={{ fontWeight: 'bold' }}>Delivery Partner Tip</Text>
                    <Text style={{ color: 'gray', fontSize: 12, marginBottom: 5 }}>
                        This amount goes to your delivery partner
                    </Text>
                </View>
            </View>

            {/* Tip Options or Custom Input */}
            <View style={{
                backgroundColor: 'white',
                paddingHorizontal: 15,
                paddingVertical: 20,
                borderBottomWidth: 1,
                borderColor: Colors.lightGray,
                borderStyle: 'dashed'
            }}>
                {!customMode ? (
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        {predefinedTips.map((tip) => (
                            <TouchableOpacity
                                key={tip.value}
                                onPress={() => {
                                    setSelectedTip(tip.value);
                                    setCustomMode(false);
                                }}
                                style={{
                                    borderWidth: 1,
                                    borderColor: selectedTip === tip.value ? Colors.primaryColor : '#ccc',
                                    borderRadius: 6,
                                    padding: 8,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                }}
                            >
                                <Text style={{ fontSize: 10 }}>{tip.label}</Text>
                            </TouchableOpacity>
                        ))}
                        <TouchableOpacity
                            onPress={() => {
                                setCustomMode(true);
                                setSelectedTip(null);
                            }}
                            style={{
                                borderWidth: 1,
                                borderColor: '#ccc',
                                borderRadius: 6,
                                padding: 8,
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            <Text>Custom</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View>
                        <TextInput
                            placeholder="Enter custom tip amount"
                            keyboardType="numeric"
                            value={customValue}
                            onChangeText={setCustomValue}
                            onEndEditing={handleCustomSubmit}
                            style={{
                                borderWidth: 1,
                                borderColor: '#ccc',
                                borderRadius: 6,
                                padding: 10,
                                fontSize: 14
                            }}
                        />
                        <TouchableOpacity
                            onPress={() => {
                                setCustomMode(false);
                                setCustomValue('');
                            }}
                            style={{
                                marginTop: 10,
                                alignSelf: 'flex-start'
                            }}
                        >
                            <Text style={{ color: Colors.primaryColor }}>← Back to Options</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </View>
    );
};


// ==================== COMPONENT 9: Price Summary ====================
const PriceSummary = ({
    showBillDetails,
    setShowBillDetails,
    totalMRPPrice,
    amount,
    totalCouponPrice,
    delcharges,
    charges,
    totalGst,
    grandTotal,
    selectedCoupon,
    selectedTip
}) => (
    <>
        <View style={{
            backgroundColor: 'white',
            flexDirection: 'row',
            justifyContent: 'space-between',
            padding: 12,
            borderBottomWidth: 1,
            borderStyle: 'dashed',
            borderColor: Colors.lightGray
        }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                <MaterialIcons name="sticky-note-2" size={24} color="black" />
                <View>
                    <Text style={{ fontWeight: 'bold' }}>To Pay</Text>
                    <Text style={{ color: 'gray', fontSize: 12, marginBottom: 5 }}>Incl. of all taxes and charges</Text>
                </View>
            </View>
            <TouchableOpacity
                onPress={() => setShowBillDetails(!showBillDetails)}
                style={{ marginTop: 5, flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', gap: 5 }}
            >
                <View style={{ justifyContent: 'center', alignItems: 'flex-end' }}>
                    <Text style={{ fontWeight: 'bold', fontSize: 14 }}>
                        {/* <Text style={{ textDecorationLine: 'line-through', color: '#888' }}>₹1268.08{" "}</Text> */}
                        ₹{Number(grandTotal).toFixed(2)}
                    </Text>
                    {/* <Text style={{
                        backgroundColor: Colors.lightGreen,
                        color: '#4CAF50',
                        marginTop: 2,
                        fontSize: 10,
                        padding: 5,
                        borderRadius: 10
                    }}>
                        SAVING ₹643.09
                    </Text> */}
                </View>
                <MaterialIcons
                    name={showBillDetails ? "keyboard-arrow-up" : "keyboard-arrow-right"}
                    size={24}
                    color="black"
                />
            </TouchableOpacity>
        </View>

        {showBillDetails && (
            <View style={{ padding: 15, backgroundColor: 'white' }}>
                <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>Bill details</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={{ color: 'gray', fontSize: 12, }}>Items total </Text>
                        <View style={{
                            padding: 5,
                            backgroundColor: Colors.lightBlue,
                            borderRadius: 10,
                            backgroundColor: Colors.lightGreen
                        }}>
                            <Text style={{ fontSize: 9, color: '#4CAF50' }}>Saved ₹{totalMRPPrice}</Text>
                        </View>
                    </View>
                    <Text style={{ color: 'gray', fontSize: 13 }}>₹{Number(amount).toFixed(2)}</Text>
                </View>
                {selectedCoupon && (
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 }}>
                        <Text style={{ color: 'gray', fontSize: 12, }}>Coupon</Text>
                        <Text style={{ color: 'gray', fontSize: 12, }}> - ₹{Number(totalCouponPrice).toFixed(2)}</Text>
                    </View>
                )}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 }}>
                    <Text style={{ color: 'gray', fontSize: 12, }}>Delivery charge</Text>
                    <Text style={{ color: 'gray', fontSize: 12, }}>₹{Number(delcharges).toFixed(2)}</Text>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 }}>
                    <Text style={{ color: 'gray', fontSize: 12, }}>Platform Fee</Text>
                    <Text style={{ color: 'gray', fontSize: 12, }}>₹{Number(charges?.platformFee).toFixed(2)}</Text>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 }}>
                    <Text style={{ color: 'gray', fontSize: 12, }}>Handling charge</Text>
                    <Text style={{ color: 'gray', fontSize: 12, }}>₹{Number(charges?.handlingFee).toFixed(2)}</Text>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 }}>
                    <Text style={{ color: 'gray', fontSize: 12, }}>Total GST</Text>
                    <Text style={{ color: 'gray', fontSize: 12, }}>₹{Number(totalGst).toFixed(2)}</Text>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 }}>
                    <Text style={{ color: 'gray', fontSize: 12, }}>Tip</Text>
                    <Text style={{ color: 'gray', fontSize: 12, }}>₹{Number(selectedTip).toFixed(2)}</Text>
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
                    <Text style={{ fontWeight: 'bold' }}>Grand total</Text>
                    <Text style={{ fontWeight: 'bold' }}>₹{Number(grandTotal).toFixed(2)}</Text>
                </View>
            </View>
        )}
    </>
);

// ==================== COMPONENT 10: Delivery Address ====================
const DeliveryAddress = ({ address }) => (
    <View style={{
        padding: 15,
        backgroundColor: 'white',
        marginVertical: 10,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    }}>
        <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            marginBottom: 10,
            color: '#333',
        }}>
            Delivery To
        </Text>
        <View style={{
            borderTopWidth: 1,
            borderTopColor: '#eee',
            paddingTop: 10,
        }}>
            <Text style={{
                fontSize: 16,
                fontWeight: '600',
                marginBottom: 4,
                color: '#222',
            }}>
                {address.fullName}
            </Text>
            <Text style={{
                fontSize: 14,
                color: '#555',
                marginBottom: 2,
            }}>
                {address.houseNo}, {address.area}
            </Text>
            <Text style={{
                fontSize: 14,
                color: '#555',
                marginBottom: 2,
            }}>
                {address.landmark && `${address.landmark}, `}{address.city}, {address.state} - {address.pincode}
            </Text>
            <Text style={{
                fontSize: 14,
                color: '#555',
                marginTop: 6,
            }}>
                Phone: {address.phoneNumber}
            </Text>
            <Text style={{
                fontSize: 13,
                fontWeight: 'bold',
                color: '#007AFF',
                marginTop: 8,
                alignSelf: 'flex-start',
                backgroundColor: '#E6F0FF',
                paddingVertical: 3,
                paddingHorizontal: 8,
                borderRadius: 5,
            }}>
                {address.type}
            </Text>
        </View>
    </View>
);

// ==================== COMPONENT 11: Payment Mode Selector ====================
const PaymentModeSelector = ({
    selectedPaymentMode,
    setSelectedPaymentMode,
    walletBalance,
    grandTotal,
    onAddMoneyPress
}) => {
    const isWalletSufficient = walletBalance >= grandTotal;

    return (
        <View style={{
            padding: 15,
            backgroundColor: 'white',
            marginTop: 5,
            borderRadius: 8,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
        }}>
            <Text style={{
                fontSize: 18,
                fontWeight: 'bold',
                marginBottom: 15,
                color: '#333',
            }}>
                Select Payment Method
            </Text>

            {/* Wallet Payment Option */}
            <TouchableOpacity
                onPress={() => isWalletSufficient && setSelectedPaymentMode('wallet')}
                disabled={!isWalletSufficient}
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    padding: 12,
                    borderRadius: 8,
                    backgroundColor: selectedPaymentMode === 'wallet' ? '#f0f9ff' : '#f9f9f9',
                    borderWidth: 1,
                    borderColor: selectedPaymentMode === 'wallet' ? Colors.primaryColor : '#e0e0e0',
                    marginBottom: 12,
                    opacity: isWalletSufficient ? 1 : 0.6
                }}
            >
                <View style={{
                    backgroundColor: Colors.primaryColor,
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: 12
                }}>
                    <Ionicons name="wallet" size={18} color="white" />
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={{
                        fontWeight: 'bold',
                        fontSize: 15,
                        color: '#333',
                        marginBottom: 2
                    }}>
                        Wallet
                    </Text>
                    <Text style={{
                        fontSize: 12,
                        color: '#555',
                    }}>
                        Balance: ₹{walletBalance.toFixed(2)}
                    </Text>
                </View>
                {!isWalletSufficient && (
                    <TouchableOpacity
                        onPress={onAddMoneyPress}
                        style={{
                            backgroundColor: Colors.primaryColor,
                            paddingHorizontal: 10,
                            paddingVertical: 5,
                            borderRadius: 4,
                        }}
                    >
                        <Text style={{ color: 'white', fontSize: 12 }}>Add Money</Text>
                    </TouchableOpacity>
                )}
                <Ionicons
                    name={selectedPaymentMode === 'wallet' ? "checkmark-circle" : "ellipse-outline"}
                    size={20}
                    color={selectedPaymentMode === 'wallet' ? Colors.primaryColor : '#ccc'}
                    style={{ marginLeft: 10 }}
                />
            </TouchableOpacity>

            {!isWalletSufficient && (
                <Text style={{
                    color: Colors.voilentRed,
                    fontSize: 12,
                    marginBottom: 10,
                    textAlign: 'center'
                }}>
                    Add ₹{(grandTotal - walletBalance).toFixed(2)} more to your wallet to use this payment method
                </Text>
            )}

            {/* Online Payment Option */}
            <TouchableOpacity
                onPress={() => setSelectedPaymentMode('online')}
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    padding: 12,
                    borderRadius: 8,
                    backgroundColor: selectedPaymentMode === 'online' ? '#f0f9ff' : '#f9f9f9',
                    borderWidth: 1,
                    borderColor: selectedPaymentMode === 'online' ? Colors.primaryColor : '#e0e0e0'
                }}
            >
                <View style={{
                    backgroundColor: Colors.primaryColor,
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: 12
                }}>
                    <Ionicons name="card" size={18} color="white" />
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={{
                        fontWeight: 'bold',
                        fontSize: 15,
                        color: '#333',
                        marginBottom: 2
                    }}>
                        Online Payment
                    </Text>
                    <Text style={{
                        fontSize: 12,
                        color: '#555',
                    }}>
                        Credit/Debit Card, UPI, Net Banking
                    </Text>
                </View>
                <Ionicons
                    name={selectedPaymentMode === 'online' ? "checkmark-circle" : "ellipse-outline"}
                    size={20}
                    color={selectedPaymentMode === 'online' ? Colors.primaryColor : '#ccc'}
                    style={{ marginLeft: 10 }}
                />
            </TouchableOpacity>
        </View>
    );
};

// ==================== COMPONENT 12: Proceed to Pay Button ====================
const ProceedToPayButton = ({
    onPress,
    disabled,
    selectedPaymentMode
}) => (
    <TouchableOpacity
        onPress={onPress}
        disabled={disabled}
        style={{
            position: 'absolute',
            bottom: 10,
            left: 20,
            right: 20,
            backgroundColor: disabled ? '#ccc' : Colors.primaryColor,
            paddingVertical: 15,
            borderRadius: 30,
            alignItems: 'center',
            opacity: disabled ? 0.7 : 1
        }}
    >
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold' }}>
            {selectedPaymentMode === 'wallet' ? 'Pay from Wallet' : 'Proceed To Pay'}
        </Text>
    </TouchableOpacity>
);

// ==================== MAIN COMPONENT ====================
export default function CartScreen() {
    const { showToast } = useToast()
    const { userDetails, cart, loadCart, pickAdd } = useAuth();
    const [selectedDelivery, setSelectedDelivery] = useState('Standard');
    const [selectedTip, setSelectedTip] = useState(0);
    const [selectedPaymentMode, setSelectedPaymentMode] = useState(null);
    const router = useRouter();
    const [charges, setCharges] = useState({})
    const [promocode, setPromocode] = useState('');
    const [coupons, setCoupons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCoupon, setSelectedCoupon] = useState(null);
    const [showBillDetails, setShowBillDetails] = useState(false);

    const { amount, totalMRPPrice, totalAmountSaved } = calculateCartDetails(cart);

    const delcharges = (amount < 199 && (charges?.under199Cost || 0)) +
        (selectedDelivery === 'Standard' ? charges?.standardDeliveryCost : charges?.expressDeliveryCost);
    const totalGst = calculateTotalGST(cart)
    const totalCouponPrice = calculateCouponDiscount(amount, selectedCoupon)
    const grandTotal = amount + delcharges + charges?.platformFee + charges?.handlingFee + totalGst - totalCouponPrice + selectedTip

    // Assume wallet balance comes from user details
    const walletBalance = userDetails?.walletBalance || 0;

    useEffect(() => {
        if (selectedCoupon && (Number(amount) < selectedCoupon.minOrderValue)) {
            setSelectedCoupon(null);
        }

        // Auto-select payment mode if wallet is sufficient
        if (walletBalance >= grandTotal && selectedPaymentMode !== 'wallet') {
            setSelectedPaymentMode('wallet');
        } else if (walletBalance < grandTotal && selectedPaymentMode === 'wallet') {
            setSelectedPaymentMode('online');
        }
    }, [amount, selectedCoupon, walletBalance, grandTotal]);

    const fetchCoupons = async () => {
        setLoading(true);
        const minTime = new Promise(res => setTimeout(res, 1000));
        try {
            const res = await getCoupons('shop');
            await minTime;
            if (res.success) {
                setCoupons(res.data || []);
            } else {
                showToast(res.message, 'error');
            }
        } catch (e) {
            showToast('Please try again!', 'error')
        } finally {
            setLoading(false);
        }
    };

    const fetchCharges = async () => {
        setLoading(true);
        const minTime = new Promise(res => setTimeout(res, 1000));
        try {
            const res = await getCharges();
            await minTime;
            if (res.success) {
                setCharges(res.data || {});
            } else {
                showToast(res.message || 'Please try again!', 'error')
            }
        } catch (e) {
            console.log(e);
            showToast('Please try again!', 'error')
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCoupons();
        fetchCharges();
    }, []);

    const filteredCoupons = coupons.filter(c =>
        c.code.toLowerCase().includes(promocode.trim().toLowerCase())
    );

    const amountNum = Number(amount) || 0;
    const applicableCoupons = filteredCoupons.filter(c => amountNum >= c.minOrderValue);
    const notApplicableCoupons = filteredCoupons.filter(c => amountNum < c.minOrderValue);

    const handleDelete = async (productId) => {
        try {
            const id = userDetails?._id;
            const res = await deleteProduct(id, productId);
            if (res.success) {
                showToast('Successfully removed the product!', 'success')
                await loadCart(id)
            } else {
                showToast(res.message || 'Please try again!', 'error')
            }
        } catch (e) {
            showToast('Please try again!', 'error')
        }
    };

    const handleDecreaseQuantity = async (item) => {
        if (item?.quantity > item?.productId?.minQtyPerOrder) {
            try {
                const data = await updateProduct(userDetails?._id, item?.productId?._id, item?.quantity - 1);
                if (data.success) {
                    await loadCart(userDetails?._id);
                    showToast('Product quantity updated!', 'success')
                } else {
                    showToast(data.message || 'Could not update product quantity', 'error')
                }
            } catch (e) {
                showToast('Could not update product quantity', 'error')
            }
        }
    };

    const handleIncreaseQuantity = async (item) => {
        if (item?.quantity < item?.productId?.maxQtyPerOrder && item?.quantity < item?.productId?.stockQuantity) {
            try {
                const data = await updateProduct(userDetails?._id, item?.productId?._id, item?.quantity + 1);
                if (data.success) {
                    await loadCart(userDetails?._id);
                    showToast('Product quantity updated!', 'success')
                } else {
                    showToast(data.message || 'Could not update product quantity', 'error')
                }
            } catch (e) {
                showToast('Could not update product quantity', 'error')
            }
        }
    };

    const handleAddMoneyToWallet = () => {
        showToast('Redirect to add money to wallet screen', 'success')
    };

    const handleProceedToPay = async () => {
        if (!selectedPaymentMode) {
            showToast('Please select a payment method', 'warning')
            return;
        }

        if (selectedPaymentMode === 'wallet' && walletBalance < grandTotal) {
            showToast('Insufficient wallet balance', 'warning');
            return;
        }
        const payload = {
            userId: userDetails?._id,
            address: { ...pickAdd, addressId: pickAdd?._id },
            products: cart,
            subtotal: amount,
            grandTotal: grandTotal,
            promoCodeAmount: totalCouponPrice || 0,
            deliveryCharges: delcharges,
            handlingFee: charges?.handlingFee,
            platformFee: charges?.platformFee,
            gst: charges?.totalGst || 0,
            paymentMode: selectedPaymentMode,
            tip: selectedTip,
        }
        if (grandTotal && grandTotal > 0) {
            try {
                const data = await bookOrder(payload);
                if (data.success) {
                    await loadCart(userDetails?._id);
                    showToast('Successfully placed the order!', 'success');
                    router.replace('(tabs)/orders')
                } else {
                    showToast(data.message || 'Could not order', 'error')
                }
            } catch (e) {
                showToast('Please try again!', 'error')
            }
        }
    };

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white' }}>
                <ActivityIndicator size={34} color={Colors.primaryColor} />
            </View>
        )
    }

    if (amount === 0) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white' }}>
                {/* <Image 
                    source={require('../assets/images/empty-cart.png')} 
                    style={{ width: 200, height: 200, marginBottom: 20 }}
                    resizeMode="contain"
                /> */}
                <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
                    Your cart is empty
                </Text>
                <Text style={{ color: 'gray', marginBottom: 20, textAlign: 'center', paddingHorizontal: 40 }}>
                    Looks like you haven't added anything to your cart yet
                </Text>
                <TouchableOpacity
                    onPress={() => router.replace('/categories')}
                    style={{
                        backgroundColor: Colors.primaryColor,
                        paddingHorizontal: 30,
                        paddingVertical: 12,
                        borderRadius: 25,
                        flexDirection: 'row',
                        alignItems: 'center'
                    }}
                >
                    <Ionicons name="cart" size={18} color="white" style={{ marginRight: 8 }} />
                    <Text style={{ color: 'white', fontWeight: 'bold' }}>Browse Categories</Text>
                </TouchableOpacity>
            </View>
        )
    }

    return (
        <View style={{ flex: 1, backgroundColor: Colors.lightGray }}>
            <CartHeader onBackPress={() => router.back()} />

            <ScrollView contentContainerStyle={{ paddingBottom: 120, marginTop: 10 }}>
                <DeliveryNote />

                {/* Cart Items */}
                {cart?.map((item, index) => (
                    <CartItem
                        key={index}
                        item={item}
                        onDelete={handleDelete}
                        onDecrease={() => handleDecreaseQuantity(item)}
                        onIncrease={() => handleIncreaseQuantity(item)}
                    />
                ))}

                <AddMoreItems onPress={() => router.back()} />

                <View style={{ backgroundColor: 'white', padding: 15, marginTop: 5 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 15 }}>
                        <Ionicons name="pricetags" size={20} color={Colors.primaryColor} style={{ marginRight: 8 }} />
                        <Text style={{ fontSize: 16, fontWeight: 'bold', color: Colors.primaryColor }}>
                            Available Promo Codes
                        </Text>
                    </View>

                    <PromoCodeSearch value={promocode} onChangeText={setPromocode} />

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
                            <Text style={{ color: '#888', marginTop: 10, fontSize: 14 }}>
                                No coupons found
                            </Text>
                        </View>
                    )}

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
                        <CouponItem
                            key={coupon._id}
                            coupon={coupon}
                            isSelected={selectedCoupon?._id === coupon._id}
                            onSelect={setSelectedCoupon}
                            isApplicable={true}
                            amountNum={amountNum}
                        />
                    ))}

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
                        <CouponItem
                            key={coupon._id}
                            coupon={coupon}
                            isSelected={selectedCoupon?._id === coupon._id}
                            onSelect={setSelectedCoupon}
                            isApplicable={false}
                            amountNum={amountNum}
                        />
                    ))}
                </View>

                <DeliveryType
                    selectedDelivery={selectedDelivery}
                    setSelectedDelivery={setSelectedDelivery}
                    charges={charges}
                />

                <DeliveryTip
                    selectedTip={selectedTip}
                    setSelectedTip={setSelectedTip}
                />

                <PriceSummary
                    showBillDetails={showBillDetails}
                    setShowBillDetails={setShowBillDetails}
                    totalMRPPrice={totalMRPPrice}
                    amount={amount}
                    totalCouponPrice={totalCouponPrice}
                    delcharges={delcharges}
                    charges={charges}
                    totalGst={totalGst}
                    grandTotal={grandTotal}
                    selectedTip={selectedTip}
                    selectedCoupon={selectedCoupon}
                />

                <PaymentModeSelector
                    selectedPaymentMode={selectedPaymentMode}
                    setSelectedPaymentMode={setSelectedPaymentMode}
                    walletBalance={walletBalance}
                    grandTotal={grandTotal}
                    onAddMoneyPress={handleAddMoneyToWallet}
                />

                <DeliveryAddress address={pickAdd} />
            </ScrollView>

            <ProceedToPayButton
                onPress={handleProceedToPay}
                disabled={!selectedPaymentMode}
                selectedPaymentMode={selectedPaymentMode}
            />
        </View>
    )
}