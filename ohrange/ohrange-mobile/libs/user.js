import axiosInstance from "../utlis/AxiosConfig"


export const addUserAddress = async (payload) => {
    console.log(payload);
    try {
        const res = await axiosInstance.post('/user/auth/add-address', payload)
        if (res.data) {
            console.log(res.data);
            return { success: true, message: res.data?.message }
        }
    } catch (error) {
        console.log(error?.response?.data);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}

export const editUserAddress = async (payload) => {
    try {
        const res = await axiosInstance.patch('/user/auth/edit-address', payload)
        if (res.data) {
            console.log(res.data);
            return { success: true, message: res.data?.message }
        }
    } catch (error) {
        console.log(error?.response?.data);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}

export const delUserAddress = async (id, number) => {
    try {
        const res = await axiosInstance.post(`/user/auth/delete-address`, { addressId: id, phoneNumber: number })
        if (res.data) {
            console.log(res.data);
            return { success: true, message: res.data?.message || 'Success' }
        }
    } catch (error) {
        console.log(error.response?.data);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}

export const updateUserStatus = async (id, number, userId) => {

    try {
        const res = await axiosInstance.put(`/user/auth/edit/activestatus `, { addressId: id, phoneNumber: number })
        if (res.data) {
            const res2 = await axiosInstance.delete(`/user/cart/delete-all/${userId}`)
            if (res2.data) {
                return { success: true, message: res.data?.message || 'Success' }
            }
            return { success: true, message: res.data?.message || 'Success' }
        }
    } catch (error) {
        console.log(error.response?.data);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}

export const getUserData = async (userId) => {
    try {
        const res = await axiosInstance.get(`/user/auth/me/${userId}`)
        if (res.data) {
            return { success: true, message: res.data?.message || 'Success', data: res.data?.user }
        }
    } catch (error) {
        console.log(error.response?.data);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}

//  Cart
export const getCart = async (userId) => {
    try {
        const res = await axiosInstance.get(`/user/cart/${userId}`)
        console.log(userId);

        if (res.data) {

            return { success: true, message: res.data?.message || 'Success', data: res.data?.products }
        }
    } catch (error) {
        console.log(error.response?.data);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}

export const addCart = async (userId, productId, quantity) => {
    try {
        const res = await axiosInstance.post(`/user/cart`, { productId, quantity, userId })
        if (res.data) {
            return { success: true, message: res.data?.message || 'Success', }
        }
    } catch (error) {
        console.log(error.response?.data);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}

export const reOrderProduct = async (items) => {
    console.log('hi');

    // try {
    //     const res = await axiosInstance.patch(`/user/cart`, { items })
    //     if (res.data) {
    //         return { success: true, message: res.data?.message || 'Success' }
    //     }
    // } catch (error) {
    //     console.log(error.response?.data, error);
    //     return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    // }
}



export const updateProduct = async (userId, productId, quantity) => {
    try {
        const res = await axiosInstance.patch(`/user/cart/${userId}/${productId}`, { quantity })
        if (res.data) {
            return { success: true, message: res.data?.message || 'Success', }
        }
    } catch (error) {
        console.log(error.response?.data, error);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}

export const deleteProduct = async (userId, productId) => {
    try {
        const res = await axiosInstance.delete(`/user/cart/delete/${userId}/${productId}`)
        if (res.data) {
            return { success: true, message: res.data?.message || 'Success', }
        }
    } catch (error) {
        console.log(error.response?.data);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}

