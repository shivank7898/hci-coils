import { AxiosError, AxiosRequestConfig } from 'axios';
import Toast from 'react-native-toast-message';
import { api, setBaseUrl } from '@/api';
import { ApiRequestConfig, ErrorResponse } from '@/types';


// Main API request function
export const apiRequest = async <TResponse = unknown, TPayload = unknown>({
    url,
    method = 'GET',
    payload = null,
    baseUrl,
    responseType = 'json',
    showErrorToast = true,
}: ApiRequestConfig<TPayload>): Promise<TResponse | null> => {
    try {
        // Set base URL if provided
        if (baseUrl) {
            setBaseUrl(baseUrl);
        }

        // Create config
        const config: AxiosRequestConfig = {
            method,
            url,
            ...(payload && (method !== 'GET' ? { data: payload } : { params: payload })),
            responseType,
        };

        const response = await api.request<TResponse>(config);
        return response.data;
    } catch (error) {
        const axiosError = error as AxiosError<ErrorResponse>;

        // Handle 401 separately (interceptor already handles logout)
        if (axiosError.response?.status === 401) {
            return null;
        }

        // Extract error message
        const errorMessage =
            axiosError.response?.data?.error?.message ||
            axiosError.response?.data?.message ||
            axiosError.message ||
            'Request failed. Please try again.';

        // Show error toast
        if (showErrorToast && errorMessage !== 'Invalid signature.') {
            Toast.show({
                type: 'error',
                text1: 'Error',
                text2: errorMessage,
                visibilityTime: 4000,
            });
        }

        // Log error for debugging
        console.error('API Error:', {
            url,
            method,
            status: axiosError.response?.status,
            message: errorMessage,
        });

        // Return error response data if available
        if (axiosError.response?.data) {
            return axiosError.response.data as TResponse;
        }

        return null;
    }
};