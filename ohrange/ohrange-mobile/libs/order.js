import axiosInstance from "../utlis/AxiosConfig";

export const getCharges = async () => {
    try {
        const res = await axiosInstance.get(`/deliveryCosts`)
        if (res.data) {
            return { success: true, message: res.data?.message || 'Success', data: res.data || {} }
        }
    } catch (error) {
        console.log(error?.response?.data?.message,);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}

export const getOrders = async (userId) => {
    try {
        const res = await axiosInstance.get(`/user/order/list/${userId}`)
        if (res.data) {
            return { success: true, message: res.data?.message || 'Success', data: res.data || [] }
        }
    } catch (error) {
        console.log(error?.response?.data?.message,);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}

export const bookOrder = async (payload) => {
    console.log(payload);

    try {
        const res = await axiosInstance.post(`/user/order`, payload)

        if (res.data) {
            console.log(res.data, 'hi');
            return { success: true, message: res.data?.message || 'Success', }
        }
    } catch (error) {
        console.log(error.response?.data || error, 'check');
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}