import { api, setBaseUrl } from '@/api/axiosInstance';
import { ApiRequestConfig, ErrorResponse } from '@/types';
import { AxiosError, AxiosRequestConfig } from 'axios';
import Toast from 'react-native-toast-message';

export const apiRequest = async <TResponse = unknown, TPayload = unknown>({
    url,
    method = 'GET',
    payload = null,
    baseUrl = process.env.EXPO_PUBLIC_BACKEND_URL as string,
    responseType = 'json',
    showErrorToast = true,
}: ApiRequestConfig<TPayload>): Promise<TResponse | null> => {
    try {
        if (baseUrl) {
            setBaseUrl(baseUrl);
        }

        const config: AxiosRequestConfig = {
            method,
            url,
            ...(payload && (method !== 'GET' ? { data: payload } : { params: payload })),
            responseType,
        };

        const response = await api.request<TResponse>(config);
        console.log('response------------------', response.data);
        return response.data;
    } catch (error) {
        console.log('error------------------', error);
        const axiosError = error as AxiosError<ErrorResponse>;

        console.log('axiosError', axiosError);
        if (axiosError.response?.status === 401) {
            return null;
        }

        const errorMessage =
            axiosError.response?.data?.error?.message ||
            axiosError.response?.data?.message ||
            axiosError.message ||
            'Request failed. Please try again.';

        if (showErrorToast && errorMessage !== 'Invalid signature.') {
            Toast.show({
                type: 'error',
                text1: 'Error',
                text2: errorMessage,
                visibilityTime: 4000,
            });
        }

        console.error('API Error:', {
            url,
            method,
            status: axiosError.response?.status,
            message: errorMessage,
        });

        if (axiosError.response?.data) {
            return axiosError.response.data as TResponse;
        }

        return null;
    }
};