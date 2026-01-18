import axiosInstance from "../utlis/AxiosConfig";


export const getBrands = async () => {
    try {
        const res = await axiosInstance.get(`/brands`)
        if (res.data) {
            return { success: true, message: res.data?.message || 'Success', data: res.data }
        }
    } catch (error) {
        console.log(error.response?.data);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}

export const getCategories = async () => {
    try {
        const res = await axiosInstance.get(`/subcategories`)
        if (res.data) {
            return { success: true, message: res.data?.message || 'Success', data: res.data }
        }
    } catch (error) {
        console.log(error.response?.data);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}
export const getAllSubCategories = async () => {
    try {
        const res = await axiosInstance.get(`/subcategories/only/subcategory`)
        if (res.data) {
            return { success: true, message: res.data?.message || 'Success', data: res.data?.subcategoryItems }
        }
    } catch (error) {
        console.log(error.response?.data);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}
export const getProducts = async (lat, long) => {
    try {
        const res = await axiosInstance.get(`/vendor/product/nearby/list?lat=${lat}&long=${long}`)
        if (res.data) {
            return { success: true, message: res.data?.message || 'Success', data: res.data?.products || [] }
        }
    } catch (error) {
        console.log(error?.response?.data?.message,);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}

export const getCoupons = async (type) => {
    try {
        const res = await axiosInstance.get(`/coupons/valid?type=${type}`)
        if (res.data) {
            return { success: true, message: res.data?.message || 'Success', data: res.data || [] }
        }
    } catch (error) {
        console.log(error);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}


//Sample
// const fetchUser = async () => {
//         try {
//             setLoading(true);
//             const id = userDetails?._id;
//             const res = await getUserData(id);
//             if (res.success) {
//                 setAddresses(res.data.address || []);
//                 const findIndex = res.data?.address?.findIndex(i => i?.active);
//                 setSelectedAddressIndex(findIndex);
//             } else {
//                 Alert.alert('Error', res.message);
//             }
//         } catch (e) {
//             Alert.alert('Error', 'Could not fetch user addresses');
//         } finally {
//             setLoading(false);
//         }
//     };