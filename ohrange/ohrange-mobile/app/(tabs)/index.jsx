import { useContext, useEffect, useRef, useState } from "react";
import { View, Text, ScrollView, FlatList, TouchableOpacity, StyleSheet, Dimensions, ActivityIndicator, StatusBar, Alert, Image, RefreshControl, TextInput } from "react-native";
import { Entypo, Ionicons } from "@expo/vector-icons";
import { Colors, SERVER } from "../../constants/styles";
import MyStatusBar from "../../components/myStatusBar";
import { CategoryGrid } from "../../components/ItemImageCom";
import { router } from "expo-router";
import { useAuth } from "../../context/AuthContext";
import { getAllBanners } from "../../libs/banner";
import { getCategories } from "../../libs/products";
import SearchCom from "../../components/SearchCom";
import { useToast } from "../../hooks/ToastProvider";
const { width } = Dimensions.get("window");

const DashboardScreen = () => {
  const { userDetails, pickAdd, cart } = useAuth();
  const { showToast } = useToast();

  const [categories, setCategories] = useState([])
  const [banners, setBanners] = useState([])
  const [searchText, setSearchTxt] = useState('')
  const [loading, setLoading] = useState(true)
  const [showLoader, setShowLoader] = useState(true); // NEW: loader state
  const carouselRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  // Loader for 1-2 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), 1500); // 1.5 seconds
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!showLoader) {
      fetchData();
    }
  }, [showLoader]);
  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchData(true);
    setTimeout(() => {
      setLoading(false);
      setRefreshing(false);
    }, 2000)
  };

  const fetchData = async (isRe = false) => {
    try {
      if (!refreshing) setLoading(true);
      const [res1, res2] = await Promise.all([getCategories(), getAllBanners()]);
      if (res1.success) {
        setCategories(res1.data || []);
        setBanners(res2.data || []);
      } else {

        const errorMsg = !res1.success ? res1.message : res2.message;
        // Alert.alert('Error', errorMsg || 'Something went wrong!');
        showToast(errorMsg || 'Something went wrong. Please try again.', 'error', 3000); // Auto-dismiss after 3s

      }
    } catch (error) {
      // Alert.alert('Error', 'Could not fetch data');
      showToast('Something went wrong. Please try again.', 'error', 3000); // Auto-dismiss after 3s

    } finally {
      if (!isRe) {
        setLoading(false);
      }
    }
  };


  // Show loader if showLoader is true or data is loading
  if (showLoader || loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.terinaryColor }}>
        <ActivityIndicator size="large" color={Colors.primaryColor} />
        <Text style={{ marginTop: 10, fontSize: 16, color: Colors.primaryColor, textAlign: 'center', marginHorizontal: 20 }}>
          Just a moment! We're bringing everything you need to your doorstep at lightning speed.
        </Text>
        <Text style={{ fontSize: 14, color: Colors.secondaryColor, fontStyle: 'italic', textAlign: 'center', marginHorizontal: 20, marginTop: 5 }}>
          "Time is money, and we save you both!"
        </Text>
      </View>
    );
  }

  return (
    <ScrollView refreshControl={
      <RefreshControl
        refreshing={refreshing}
        onRefresh={handleRefresh}
        colors={[Colors.primaryColor]}
      />
    } style={styles.container} showsVerticalScrollIndicator={false}>
      <MyStatusBar />

      <View style={styles.header}>
        <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
          <Ionicons name="location-outline" size={24} color="#fff" />
          <TouchableOpacity onPress={() => {
            router.push('myAddress')
          }} style={{ width: 200 }}>
            <Text style={styles.headerText} numberOfLines={1}>{pickAdd?.area}</Text>
            <Text style={{ color: 'white', fontSize: 10 }} numberOfLines={1}> {pickAdd?.city}, {pickAdd?.state}</Text>
          </TouchableOpacity>
        </View>
        <View style={{ flexDirection: 'row', gap: 18 }}>
          <TouchableOpacity onPress={() => {
            router.push('cart')
          }}>
            <View style={{ backgroundColor: 'white', position: 'absolute', right: -5, top: -5, borderRadius: 10, justifyContent: 'center', alignItems: 'center', zIndex: 10, height: 15, width: 15 }}>
              <Text style={{ fontSize: 10, color: Colors.primaryColor }}>{cart?.length || 0}</Text>
            </View>
            <Ionicons name="cart-outline" size={24} color="#fff" />

          </TouchableOpacity>
          <TouchableOpacity onPress={() => {
            router.push('profile')
          }}>
            <Ionicons name="person-outline" size={24} color="#fff" />

          </TouchableOpacity>
        </View>
      </View>
      <View style={{ backgroundColor: Colors.primaryColor }}>
        <Text style={styles.title}>Grocery Store</Text>
        <View style={{ height: 40, backgroundColor: 'white', margin: 20, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, borderRadius: 20 }}>
          <Ionicons name="search-outline" size={15} color="#666" />
          <TextInput placeholder="Search Item..." value={searchText} onChangeText={setSearchTxt} style={{ flex: 1 }} />
          {searchText !== "" &&
            <Entypo onPress={() => {
              setSearchTxt('')
            }} name="cross" size={20} color="#666" />
          }
        </View>
      </View>

      {searchText === "" ?
        <View>
          {renderCarousel()}
          <View >
            {categories?.map((category) => (
              <CategoryGrid key={category._id} title={category?.categoryId?.title} item={category} />
            ))}
          </View>
          {/* Epic */}
          <View style={{
            marginHorizontal: 16
          }}>
            <TouchableOpacity >
              <Text style={styles.subTitle}>Most Epic Brands</Text>
            </TouchableOpacity>
            <FlatList
              data={banners?.find(i => i?.bannerType === 'brands')?.images}
              horizontal
              contentContainerStyle={{ gap: 20 }}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => <Image source={{ uri: `${SERVER}${item?.url}` }} style={styles.brandImage} resizeMode='contain' />}
              keyExtractor={(item) => item._id}
            />
          </View>
          {/* Shop TOday */}
          <View style={{ height: 220, width: width, marginVertical: 10, padding: 10 }}>
            <Image
              source={{ uri: `${SERVER}${banners?.find(i => i?.bannerType === 'bottombanner')?.images?.[0]?.url}` }}
              style={{ height: 200, width: '100%', borderRadius: 10 }} />
          </View>
        </View> :
        <SearchCom searchText={searchText} />}
    </ScrollView>
  );



  function renderCarousel() {
    return (
      <View style={styles.carouselContainer2}>
        <FlatList
          ref={carouselRef}
          data={banners?.find(i => i?.bannerType === 'mainbanner')?.images}
          renderItem={({ item }) => (
            <View style={styles.slide}>
              <Image source={{ uri: `${SERVER}${item?.url}` }} style={{ height: "100%", width: '100%' }} resizeMode='stretch' />
            </View>
          )}
          keyExtractor={(item) => item?._id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={(event) => {
            const index = Math.floor(event.nativeEvent.contentOffset.x / width);
            setCurrentIndex(index);
          }}
          onMomentumScrollEnd={(event) => {
            const index = Math.floor(event.nativeEvent.contentOffset.x / width);
            setCurrentIndex(index);
          }}
        />
        <View style={styles.dotsContainer}>
          {banners?.find(i => i?.bannerType === 'mainbanner')?.images?.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, currentIndex === index ? styles.activeDot : styles.inactiveDot]}
            />
          ))}
        </View>
      </View>
    );
  }

}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: { backgroundColor: Colors.primaryColor, flexDirection: "row", justifyContent: "space-between", alignItems: 'center', padding: 15, },
  headerText: { color: "#fff", fontSize: 13, fontWeight: "bold" },
  title: { fontSize: 24, fontWeight: "bold", textAlign: "center", marginVertical: 10, color: 'white' },
  searchBar: { flexDirection: "row", alignItems: "center", backgroundColor: "#eee", padding: 10, margin: 10, borderRadius: 15, marginHorizontal: 35 },
  searchText: { marginLeft: 10, color: "#666" },
  carouselContainer: { marginTop: 10, alignItems: 'center' },
  carouselImage: { width: width - 40, height: 180, borderRadius: 10, resizeMode: "cover" },
  categoryContainer: { marginTop: 20, paddingHorizontal: 10 },
  categoryTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  productImage: { width: 80, height: 80, marginRight: 10, borderRadius: 10 },
  subTitle: { fontSize: 18, marginBottom: 5, fontWeight: "bold" },
  brandImage: { width: 75, height: 75, marginVertical: 5, borderRadius: 10, backgroundColor: Colors.lightBlue },
  carouselContainer2: {
    position: 'relative',
    height: 240,
    borderRadius: 10,
    overflow: 'hidden',
    padding: 10,
    paddingBottom: 20,

  },
  slide: {
    width: width - 20,
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 20,
    overflow: 'hidden',
    // paddingHorizontal: 20,
    // shadowColor: '#000',
    // shadowOpacity: 0.1,
    // shadowRadius: 5,
    // elevation: 3,
    backgroundColor: Colors.terinaryColor,

  },
  textContainer: {
    flex: 1,
  },
  offerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#388E3C',
  },
  discount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginVertical: 5,
  },
  button: {
    backgroundColor: Colors.primaryColor,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 5,
    marginTop: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  image: {
    width: 180,
    height: 180,
    resizeMode: 'contain',
    marginLeft: 10,
  },
  dotsContainer: {
    position: 'absolute',
    bottom: 25,
    alignSelf: 'center',
    flexDirection: 'row',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: 'green',
  },
  inactiveDot: {
    backgroundColor: 'lightgray',
  },
});

export default DashboardScreen;
