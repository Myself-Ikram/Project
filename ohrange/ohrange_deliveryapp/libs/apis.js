import axiosInstance from "../utlis/AxiosConfig";

export const getMyOrders = async () => {
    try {
        const res = await axiosInstance.get(`/delivery/myOrders`)
        if (res.data) {
            return { success: true, message: res.data?.message || 'Success', data: res.data }
        }
    } catch (error) {
        console.log(error.response?.data);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}
export const getProcessingOrders = async (vendorId) => {
    try {
        const res = await axiosInstance.get(`/delivery/processing/${vendorId}`)
        if (res.data) {
            return { success: true, message: res.data?.message || 'Success', data: res.data }
        }
    } catch (error) {
        console.log(error.response?.data);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}

export const acceptThisOrder = async (orderId) => {
    try {
        const res = await axiosInstance.get(`/delivery/acceptOrder/${orderId}`)
        if (res.data) {
            return { success: true, message: res.data?.message || 'Success', data: res.data }
        }
    } catch (error) {
        console.log(error.response?.data);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}

export const updateOrderStatus = async (orderId, queryParams) => {
    console.log(queryParams, 'hi');

    try {
        const res = await axiosInstance.get(`/delivery/updateStatus/${orderId}?status=${queryParams.status}&&otp=${queryParams.otp}`)
        if (res.data) {
            return { success: true, message: res.data?.message || 'Success', data: res.data }
        }
    } catch (error) {
        console.log(error.response?.data);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}