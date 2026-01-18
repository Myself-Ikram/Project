import axiosInstance from "../utlis/AxiosConfig";


export const getBanners = async (type) => {
    try {
        const res = await axiosInstance.get(`/banners`)
        const data = res.data?.find(i => i?.bannerType === type)?.images
        if (data) {
            return { success: true, message: res.data?.message || 'Success', data }
        }
    } catch (error) {
        console.log(error.response?.data);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}

export const getAllBanners = async () => {
    try {

        const res = await axiosInstance.get(`/banners`)
        if (res.data) {
            return { success: true, message: res.data || 'Success', data: res.data }
        }
    } catch (error) {
        console.log(error.response?.data, error);
        return { success: false, message: error?.response?.data?.message || 'Something went wrong!' }
    }
}