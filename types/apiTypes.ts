import { Method } from "axios";

// API Request Config
export interface ApiRequestConfig<T = unknown> {
    url: string;
    method?: Method;
    payload?: T | FormData | null;
    baseUrl?: string;
    responseType?: 'json' | 'arraybuffer' | 'blob' | 'text';
    showErrorToast?: boolean;
}

// API Response wrapper
export interface ApiResponse<T = unknown> {
    data: T;
    message?: string;
    success?: boolean;
    error?: {
        message?: string;
        code?: string;
    };
}

// Error response type
export interface ErrorResponse {
    error?: {
        message?: string;
        code?: string;
    };
    message?: string;
}