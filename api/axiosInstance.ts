import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import { router } from 'expo-router';
import { useDynamicStore } from '@/store/dynamicStore';

// Create axios instance
export const api = axios.create({
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 30000, // 30 seconds
});

// Logout handler
export const handleLogout = async () => {
    try {
        const { resetState } = useDynamicStore.getState();
        await AsyncStorage.removeItem('accessToken');
        await AsyncStorage.removeItem('refreshToken');
        resetState();
        Toast.show({
            type: 'error',
            text1: 'Session Expired',
            text2: 'Please login again',
        });
        router.replace('/(tabs)');
    } catch (error) {
        console.error('Logout error:', error);
    }
};

// Request interceptor
api.interceptors.request.use(
    async (config) => {
        // Handle FormData
        if (config.data instanceof FormData) {
            config.headers['Content-Type'] = 'multipart/form-data';
        }

        // Add auth token
        const token = await AsyncStorage.getItem('accessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        console.error('Request interceptor error:', error);
        return Promise.reject(error);
    }
);

// Response interceptor
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        // Handle 401 Unauthorized
        if (error.response?.status === 401) {
            await handleLogout();
        }

        return Promise.reject(error);
    }
);

// Set base URL dynamically
export const setBaseUrl = (baseUrl: string) => {
    api.defaults.baseURL = baseUrl;
};