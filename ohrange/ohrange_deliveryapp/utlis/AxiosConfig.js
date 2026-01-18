import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { SERVER } from '../constants/constant';

// Function to get your bearer token (e.g., from localStorage, a state management library, etc.)
const getBearerToken = async () => {
    const token = await SecureStore.getItemAsync('token')
    return token
    // Replace this with your actual logic to retrieve the token
};

const axiosInstance = axios.create({
    baseURL: SERVER, // Replace with your API's base URL
    timeout: 10000, // Optional: Request timeout in milliseconds
    headers: {
        'Content-Type': 'application/json', // Optional: Default content type
    },
});

// Add a request interceptor
axiosInstance.interceptors.request.use(
    async (config) => {
        const token = await getBearerToken();
        console.log(token);

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default axiosInstance;