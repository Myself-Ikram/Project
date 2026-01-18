import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  ActivityIndicator,
  RefreshControl,
  Alert,
  Modal, // Import Modal
  Animated, // Import Animated for animation
  Dimensions // Import Dimensions to get screen height
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, SERVER } from '../../constants/styles';
import { getAllSubCategories, getBrands, getProducts } from '../../libs/products';
import { useAuth } from '../../context/AuthContext';
import ProdcutCard from '../../components/ProdcutCard';
import { router, useLocalSearchParams } from 'expo-router';
import { useToast } from '../../hooks/ToastProvider';
import { Picker } from '@react-native-picker/picker'; // <-- Add this import

const { height: screenHeight } = Dimensions.get('window'); // Get screen height

export default function VegetablesFruitsScreen() {
  const { showToast } = useToast()
  const { userDetails, pickAdd, cart } = useAuth();
  const params = useLocalSearchParams();
  console.log(pickAdd, 'hi');

  const subCategory = params?.subCategory ? JSON.parse(params.subCategory) : null;
  const cartids = cart?.map((item) => item?.productId?._id) || [];

  /* ----------------------- STATE ----------------------- */
  const [selectedOption, setSelectedOption] = useState({ name: 'All', image: '', _id: '' });
  const [isSearchMode, setIsSearchMode] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [subCategories, setSubCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showNoProductsModal, setShowNoProductsModal] = useState(false); // New state for modal visibility

  /* ------------------------ REF ------------------------ */
  const scrollRef = useRef(null);
  const modalTranslateY = useRef(new Animated.Value(screenHeight)).current; // For modal animation

  /* ------------------- PARALLEL FETCH ------------------ */
  const showLoader = (promise) => {
    const minTime = new Promise((res) => setTimeout(res, 1200));
    return Promise.all([promise, minTime]);
  };

  const fetchData = async (selected = subCategory || { name: 'All', image: '', _id: '' }) => {
    try {
      if (!refreshing) setLoading(true);
      await showLoader(
        (async () => {
          const [res1, res2, res3] = await Promise.all([
            getAllSubCategories(),
            getProducts(pickAdd?.latitude, pickAdd?.longitude),
            getBrands()
          ]);
          if (res1.success) {
            setSubCategories(res1.data || []);
            setSelectedOption(selected);
          }
          if (res2.success) {
            setProducts(res2.data || []);
          }
          if (res3.success) {
            setBrands(res3.data || []);
          }
          setSelectedBrand('none')
          setSelectedSort(null)
        })()
      );
    } catch {
      showToast('Something went wrong. Please try again.', 'error', 3000); // Auto-dismiss after 3s
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  /* ---------------------- EFFECTS ---------------------- */
  useEffect(() => { fetchData(); }, []);
  useEffect(() => {
    setSelectedBrand('none'); // Reset brand when category changes
  }, [selectedOption]);

  useEffect(() => {
    if (params?.subCategory) {
      try { setSelectedOption(JSON.parse(params.subCategory)); }
      catch { setSelectedOption({ name: 'All', image: '', _id: '' }); }
    } else setSelectedOption({ name: 'All', image: '', _id: '' });
  }, [params?.subCategory]);

  useEffect(() => {
    if (!scrollRef.current || !subCategories?.length) return;
    let idx = selectedOption.name === 'All'
      ? 0
      : subCategories.findIndex((c) => c._id === selectedOption._id) + 1;
    scrollRef.current.scrollTo({ x: Math.max(0, (idx - 2) * 80), animated: true });
  }, [selectedOption, subCategories]);

  useEffect(() => {
    // Show modal if products are loaded and filteredProducts is empty
    if (!loading && products?.length === 0) {
      setShowNoProductsModal(true);
      Animated.timing(modalTranslateY, {
        toValue: 0, // Animate to fully visible
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else if (filteredProducts?.length > 0) {
      // Hide modal if products are found
      Animated.timing(modalTranslateY, {
        toValue: screenHeight, // Animate to hidden
        duration: 300,
        useNativeDriver: true,
      }).start(() => setShowNoProductsModal(false));
    }
  }, [loading, filteredProducts?.length]); // Depend on loading and filteredProducts.length

  /* ---------------------- FILTER ----------------------- */
  const amountSearch = searchText.trim().toLowerCase();
  // const filteredProducts = products.filter((p) => {
  //   const matchCat = selectedOption.name === 'All' || p?.subcategoryItem?._id === selectedOption._id;
  //   const matchSearch = !amountSearch || p?.productName?.toLowerCase().includes(amountSearch);
  //   return matchCat && matchSearch;
  // });

  /* -------------------- HANDLERS ----------------------- */
  const handleSelectOption = (opt) => setSelectedOption(opt);
  const handleRefresh = () => { setRefreshing(true); fetchData(selectedOption); };
  const handleNavigateToAddress = () => {
    setShowNoProductsModal(false);
    router.push('myAddress'); // Navigate to the myAddress page
  };

  /* -------------------- FILTER ----------------------- */
  // In your VegetablesFruitsScreen component
  const discountOptions = [
    { label: 'Min 10%', value: 10 },
    { label: 'Min 20%', value: 20 },
    { label: 'Min 50%', value: 50 },
    { label: 'Min 80%', value: 80 },
  ];
  const [selectedDiscount, setSelectedDiscount] = useState(null);

  const [selectedSort, setSelectedSort] = useState(null);

  const [selectedBrand, setSelectedBrand] = useState('none')

  let filteredProducts = products.filter((p) => {
    const matchCat = selectedOption.name === 'All' || p?.subcategoryItem?._id === selectedOption._id;
    const matchSearch = !amountSearch || p?.productName?.toLowerCase().includes(amountSearch);
    const matchBrand = selectedBrand === 'none' ? true : p?.brandId?._id === selectedBrand;
    console.log(matchBrand, 'hi');

    let matchDiscount = true;

    if (selectedDiscount) {
      const discount = p.mrp && p.price ? ((p.mrp - p.price) / p.mrp) * 100 : 0;
      matchDiscount = discount >= selectedDiscount;
    }

    return matchCat && matchSearch && matchBrand && matchDiscount;
  });

  if (selectedSort === 'low') {
    filteredProducts = filteredProducts.slice().sort((a, b) => (a.price || 0) - (b.price || 0));
  } else if (selectedSort === 'high') {
    filteredProducts = filteredProducts.slice().sort((a, b) => (b.price || 0) - (a.price || 0));
  }


  /* ----------------------- UI -------------------------- */
  if (loading)
    return (
      <View style={{ flex: 1, backgroundColor: 'white', justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={Colors.primaryColor} />
      </View>
    );

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* Header */}
      <View style={{
        flexDirection: 'row', alignItems: 'center', padding: 15,
        justifyContent: 'center', elevation: 10, backgroundColor: 'white',
      }}>
        {isSearchMode ? (
          <TextInput
            value={searchText} onChangeText={setSearchText} autoFocus placeholder="Search"
            style={{
              flex: 1, marginHorizontal: 20, paddingHorizontal: 10,
              paddingVertical: 6, backgroundColor: '#f0f0f0', borderRadius: 8,
            }}
          />
        ) : (
          <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{selectedOption.name}</Text>
        )}
        <TouchableOpacity style={{ position: 'absolute', right: 10 }} onPress={() => setIsSearchMode(!isSearchMode)}>
          <Ionicons name={isSearchMode ? 'close' : 'search'} size={24} />
        </TouchableOpacity>
      </View>

      {/* Chips Row */}
      {!isSearchMode && (
        <ScrollView
          ref={scrollRef} horizontal showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ height: 100 }} style={{ paddingTop: 10, paddingLeft: 10, maxHeight: 100 }}
        >
          <View style={{ flexDirection: 'row' }}>
            {/* ALL CHIP */}
            <Chip title="All" selected={selectedOption.name === 'All'} onPress={() => handleSelectOption({ name: 'All', _id: '' })} />

            {/* SUB-CATEGORIES */}
            {subCategories?.map((cat) => (
              <Chip key={cat._id} title={cat.name} img={`${SERVER}${cat.image}`}
                selected={selectedOption._id === cat._id}
                onPress={() => handleSelectOption(cat)}
              />
            ))}
          </View>
        </ScrollView>
      )}
      <View >
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingVertical: 8, paddingLeft: 10 }}>
          {discountOptions?.filter(opt => {
            return products.some(p => {
              const discount = p.mrp && p.price ? ((p.mrp - p.price) / p.mrp) * 100 : 0;
              return discount >= opt.value;
            });
          }).map(opt => (
            <TouchableOpacity
              key={opt.value}
              onPress={() => setSelectedDiscount(selectedDiscount === opt.value ? null : opt.value)}
              style={{
                backgroundColor: selectedDiscount === opt.value ? Colors.primaryColor : '#f0f0f0',
                borderRadius: 20,
                paddingVertical: 6,
                paddingHorizontal: 16,
                marginRight: 10,
                borderWidth: selectedDiscount === opt.value ? 1 : 0,
                borderColor: Colors.primaryColor,
              }}
            >
              <Text style={{ color: selectedDiscount === opt.value ? '#fff' : '#333', fontWeight: 'bold' }}>{opt.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        {/* Price Sort Selector */}

        <View style={{ flexDirection: 'row' }}>
          <View style={{ paddingHorizontal: 10, flex: 1 }}>
            <Text style={{ marginBottom: 2, color: '#666' }}>Price:</Text>
            <View style={{
              height: 38, // Reduce this to visually shorten height
              borderWidth: 1,
              borderColor: '#e0e0e0',
              borderRadius: 10,
              overflow: 'hidden',
              backgroundColor: '#f0f0f0',
              justifyContent: 'center', // Center Picker vertically
            }}>
              <Picker
                selectedValue={selectedSort}
                onValueChange={(itemValue) => setSelectedSort(itemValue)}

                dropdownIconColor={Colors.primaryColor}
              >
                <Picker.Item label="None" value={null} style={{ fontSize: 12 }} />
                <Picker.Item label="Low to High" value="low" style={{ fontSize: 12 }} />
                <Picker.Item label="High to Low" value="high" style={{ fontSize: 12 }} />
              </Picker>
            </View>

          </View>
          <View style={{ paddingHorizontal: 10, flex: 1 }}>
            <Text style={{ marginBottom: 2, color: '#666' }}>Brands:</Text>
            <View style={{
              height: 38, // Reduce this to visually shorten height
              borderWidth: 1,
              borderColor: '#e0e0e0',
              borderRadius: 10,
              overflow: 'hidden',
              backgroundColor: '#f0f0f0',
              justifyContent: 'center', // Center Picker vertically
            }}>
              <Picker
                selectedValue={selectedBrand}
                onValueChange={(itemValue) => setSelectedBrand(itemValue)}
                dropdownIconColor={Colors.primaryColor}
              >
                <Picker.Item label="All" value={'none'} style={{ fontSize: 12 }} />
                {brands?.map(i => (
                  <Picker.Item key={i?._id} label={i?.brandName} value={i?._id} style={{ fontSize: 12 }} />
                ))}

              </Picker>
            </View>
          </View>

        </View>
      </View>
      {/* Products / Empty */}
      {filteredProducts?.length === 0 ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', }}>
          {!loading && !showNoProductsModal && <Text style={{ fontSize: 16, color: '#999' }}>No products found</Text>}
        </View>
      ) : (
        <ScrollView
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
          contentContainerStyle={{ paddingHorizontal: 10, paddingBottom: 90, marginTop: 10, }}
          showsVerticalScrollIndicator={false}
        >
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            {filteredProducts?.map((p, i) => (
              <ProdcutCard key={p._id} item={p} index={i} inCart={cartids.includes(p._id)} cartQuantity={cart?.find(c => c?.productId?._id === p?._id)} />
            ))}
          </View>
        </ScrollView>
      )}

      {/* Cart Floating Bar */}
      {cart?.length > 0 && (
        <View style={{
          position: 'absolute', bottom: 30, left: 10, right: 10,
          padding: 10, backgroundColor: Colors.primaryColor, borderRadius: 20,
          paddingHorizontal: 25,
          elevation: 2,
          height: 50,
          justifyContent: 'center'
        }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ color: '#fff', fontSize: 16 }}>{cart?.length} Items</Text>
            <TouchableOpacity onPress={() => router.push('cart')} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <MaterialCommunityIcons name="cart" size={18} color="#fff" />
              <Text style={{ color: '#fff', fontSize: 16 }}>View Cart</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* No Products Modal (Bottom Sheet) */}
      <Modal
        animationType="none" // Controlled by Animated API
        transparent={true}
        visible={showNoProductsModal}
      // onRequestClose={() => setShowNoProductsModal(false)}
      >
        <TouchableOpacity
          style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}
          activeOpacity={1}
        // onPressOut={() => {
        //   Animated.timing(modalTranslateY, {
        //     toValue: screenHeight,
        //     duration: 300,
        //     useNativeDriver: true,
        //   }).start(() => setShowNoProductsModal(false));
        // }}
        // Close on overlay press
        >
          <Animated.View
            style={{
              backgroundColor: 'white',
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              padding: 20,
              paddingBottom: 40,
              alignItems: 'center',
              transform: [{ translateY: modalTranslateY }],
              elevation: 5, // For Android shadow
              shadowColor: '#000', // For iOS shadow
              shadowOffset: { width: 0, height: -2 },
              shadowOpacity: 0.1,
              shadowRadius: 3,
            }}
            onStartShouldSetResponder={() => true} // Prevent closing when interacting with modal content
          >
            <View style={{ width: 40, height: 5, backgroundColor: '#ccc', borderRadius: 2.5, marginBottom: 15 }} />

            <Ionicons name="sad-outline" size={60} color={Colors.primaryColor} style={{ marginBottom: 15 }} />
            <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' }}>
              Oops! No Products Here Yet
            </Text>
            <Text style={{ fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 25 }}>
              It seems there are no vendors delivering to your current location for this category, or no products are available.
            </Text>

            <TouchableOpacity
              onPress={handleNavigateToAddress}
              style={{
                backgroundColor: Colors.primaryColor,
                paddingVertical: 14,
                paddingHorizontal: 30,
                borderRadius: 10,
                width: '90%',
                alignItems: 'center',
              }}
            >
              <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}>
                Change Delivery Address
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

/* -------------------- CHIP COMPONENT ------------------ */
function Chip({ title, img, selected, onPress }) {
  return (
    <View style={{ alignItems: 'center', marginRight: 20, width: 60 }}>
      <TouchableOpacity
        onPress={onPress}
        style={{
          backgroundColor: selected ? Colors.lightGreen : Colors.lightBlue,
          borderRadius: 30, padding: 10,
        }}
      >
        {img ? (
          <Image source={{ uri: img }} style={{ width: 40, height: 40 }} resizeMode="center" />
        ) : (
          <View style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontWeight: 'bold' }}>{title[0]}</Text>
          </View>
        )}
      </TouchableOpacity>
      <Text numberOfLines={1} style={{ fontSize: 11, marginTop: 2 }}>{title}</Text>
    </View>
  );
}