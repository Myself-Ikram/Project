import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, SERVER } from '../constants/styles';
import { router } from 'expo-router';


export const CategoryGrid = ({ title, item }) => {

    return (
        <View style={styles2.container}>
            <Text style={styles2.heading}>{title}</Text>
            <View style={styles2.gridContainer}>
                {item?.subcategoryName?.map((sub) => (
                    <View style={{ width: '25%', marginBottom: 15 }} key={sub._id}>
                        <TouchableOpacity
                            onPress={() => {
                                router.navigate({
                                    pathname: '(tabs)/categories',
                                    params: { subCategory: JSON.stringify(sub) },
                                });
                            }}
                            key={sub.id}
                            style={styles2.categoryBox}
                        >
                            <Image resizeMode="contain" source={sub?.image ? { uri: `${SERVER}${sub.image}` } : require('../assets/images/fruits.png')} style={styles2.image} />
                        </TouchableOpacity>
                    </View>
                ))}
                {/* {categories2?.map((sub) => (
                    <View style={{ width: '20%' }} key={sub.id}>
                        <TouchableOpacity
                            onPress={() => {
                                router.push(`(tabs)/categories`);
                            }}
                            key={sub.id}
                            style={styles2.categoryBox}
                        >
                            <Image source={sub.image} style={styles2.image} />
                        </TouchableOpacity>
                    </View>
                ))} */}
            </View>
        </View>
    );
};
const styles2 = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
    },
    heading: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'flex-start', // Changed from 'space-between'
    },
    categoryBox: {
        aspectRatio: 1,
        backgroundColor: Colors.lightBlue,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 10,
        // marginTop: 2,
    },
    image: {
        width: 70,
        height: 70,
        // resizeMode: 'cover'
    },
    text: {
        fontSize: 11,
        textAlign: 'center',
        marginTop: 5,
    },
});
// ...existing code...