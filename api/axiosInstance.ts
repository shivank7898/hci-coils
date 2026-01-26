import { useDynamicStore } from '@/store/dynamicStore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { router } from 'expo-router';
import Toast from 'react-native-toast-message';

// Create axios instance
export const api = axios.create({
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 30000, // 30 seconds
});

import { clearAuthData } from '@/helper/authHelper';

// Logout handler
export const handleLogout = async () => {
    try {
        const { resetState } = useDynamicStore.getState();
        await clearAuthData();
        resetState();
        Toast.show({
            type: 'error',
            text1: 'Session Expired',
            text2: 'Please login again',
        });
        router.replace('/(auth)/sign-in');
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
            const requestUrl = error.config?.url || '';
            const isAuthEndpoint = 
                requestUrl.includes('/signin.php') ||
                requestUrl.includes('/signup.php') ||
                requestUrl.includes('/verify_email.php') ||
                requestUrl.includes('/forgot_password.php');
                
            if (!isAuthEndpoint) {
                await handleLogout();
            }
        }

        return Promise.reject(error);
    }
);

// Set base URL dynamically
export const setBaseUrl = (baseUrl: string) => {
    api.defaults.baseURL = baseUrl;
};