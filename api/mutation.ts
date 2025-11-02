import { apiRequest } from '@/helper/apiHelper';
import { ApiResponse } from '@/types';

// API endpoints
const ENDPOINTS = {
    USERS: '/users',
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
};

// Types
export interface CreateUserPayload {
    name: string;
    email: string;
    password: string;
}

export interface LoginPayload {
    email: string;
    password: string;
}

export interface User {
    _id: string;
    name: string;
    email: string;
    createdAt: string;
}

export interface AuthResponse {
    user: User;
    token: string;
    refreshToken?: string;
}

// Mutation functions
export const createUser = async (payload: CreateUserPayload) => {
    const response = await apiRequest<ApiResponse<User>, CreateUserPayload>({
        url: ENDPOINTS.USERS,
        method: 'POST',
        payload,
    });

    return response?.data;
};

export const loginUser = async (payload: LoginPayload) => {
    const response = await apiRequest<ApiResponse<AuthResponse>, LoginPayload>({
        url: ENDPOINTS.LOGIN,
        method: 'POST',
        payload,
    });

    return response?.data;
};

export const updateUser = async (payload: { id: string; data: Partial<User> }) => {
    const response = await apiRequest<ApiResponse<User>, Partial<User>>({
        url: `${ENDPOINTS.USERS}/${payload.id}`,
        method: 'PUT',
        payload: payload.data,
    });

    return response?.data;
};

export const deleteUser = async (id: string) => {
    const response = await apiRequest<ApiResponse<{ success: boolean }>>({
        url: `${ENDPOINTS.USERS}/${id}`,
        method: 'DELETE',
    });

    return response?.data;
};