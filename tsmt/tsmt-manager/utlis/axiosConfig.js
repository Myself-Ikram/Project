import axios from 'axios';
import { hosturl } from '../src/components/constants/constant';

export const axiosRequest = async ({ url, method = 'GET', data = null, isForm = false }) => {
    const token = localStorage.getItem('token');

    const config = {
        method,
        url: `${hosturl}${url}`,
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };

    if (isForm) {
        config.headers['Content-Type'] = 'multipart/form-data';
        config.data = data;
    } else if (data) {
        config.data = data;
    }

    try {
        const res = await axios(config);
        return res.data;
    } catch (err) {
        const message = err.response?.data?.message || 'Something went wrong';
        throw new Error(message);
    }
}; 
