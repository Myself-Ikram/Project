import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native'
import ProdcutCard from './ProdcutCard';
import { useAuth } from '../context/AuthContext';
import { getProducts } from '../libs/products';

const SearchCom = ({ searchText }) => {
    const { pickAdd, cart, userDetails } = useAuth()
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true)
    const [filteredProducts, setFilteredProducts] = useState([])
    const cartids = cart?.map((item) => item?.productId?._id) || [];

    useEffect(() => {
        fetchProducts()
    }, [])
    const fetchProducts = async () => {
        try {
            setLoading(true);
            const res = await getProducts(pickAdd?.latitude, pickAdd?.longitude)
            if (res.success) {
                setProducts(res.data || [])
            } else {
                Alert.alert('Error', res.message);
            }
        } catch (e) {
            console.log(e, 'errro');
            // Alert.alert('Error', 'Could not fetch user addresses');
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        const fitlerData = products?.filter(i => i?.productName?.toLowerCase()?.includes(searchText?.toLowerCase()))
        setFilteredProducts(fitlerData)
    }, [searchText])

    console.log(filteredProducts?.length);

    return (
        filteredProducts?.length === 0 ? (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', height: 500 }}>
                <Text style={{ fontSize: 16, color: '#999' }}>{loading ? 'Loading...' : 'No products found'}</Text>
            </View>
        ) : (
            <ScrollView
                contentContainerStyle={{ paddingHorizontal: 10, paddingBottom: 50, marginTop: 10 }}
                showsVerticalScrollIndicator={false}
            >
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                    {filteredProducts?.map((p, i) => (
                        <ProdcutCard key={p._id} item={p} index={i} inCart={cartids.includes(p._id)} cartQuantity={cart?.find(i => i?.productId?._id)} />
                    ))}
                </View>
            </ScrollView>
        )

    )
}

export default SearchCom

const styles = StyleSheet.create({})