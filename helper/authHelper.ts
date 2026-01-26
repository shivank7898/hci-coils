import { useUserStore } from '@/store/userStore';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Auth storage keys - only for token
const AUTH_KEYS = {
  ACCESS_TOKEN: 'accessToken',
} as const;

/**
 * Store authentication data
 * Token is stored in AsyncStorage, user data is stored in Zustand store
 */
export const storeAuthData = async (data: {
  token: string;
  userData?: {
    email: string;
    fullName: string;
    mobileNumber: string;
  };
  user?: {
    id: number;
    name: string;
    email: string;
  };
}): Promise<void> => {
  try {
    // Store token in AsyncStorage (for axios interceptor)
    await AsyncStorage.setItem(AUTH_KEYS.ACCESS_TOKEN, data.token);

    // Store user data in Zustand store
    useUserStore.getState().setAuthData({
      token: data.token,
      userData: data.userData,
      user: data.user,
    });
  } catch (error) {
    console.error('Error storing auth data:', error);
    throw error;
  }
};

/**
 * Get access token from AsyncStorage
 */
export const getAccessToken = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(AUTH_KEYS.ACCESS_TOKEN);
  } catch (error) {
    console.error('Error getting access token:', error);
    return null;
  }
};

/**
 * Clear all authentication data
 * Clears both AsyncStorage token and Zustand store
 */
export const clearAuthData = async (): Promise<void> => {
  try {
    // Clear token from AsyncStorage
    await AsyncStorage.removeItem(AUTH_KEYS.ACCESS_TOKEN);
    
    // Clear user data from Zustand store
    useUserStore.getState().clearAuthData();
  } catch (error) {
    console.error('Error clearing auth data:', error);
    throw error;
  }
};
