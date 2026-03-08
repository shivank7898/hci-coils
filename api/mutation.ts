import { apiRequest } from '@/helper/apiHelper';
import { AddCartItemResponse, UpdateCartItemResponse, RemoveCartItemResponse, ClearCartResponse } from '@/types/cartTypes';
import { CART_ENDPOINT, CHANGE_PASSWORD_ENDPOINT, CONTACT_ENDPOINT, FORGOT_PASSWORD_ENDPOINT, RESEND_VERIFICATION_ENDPOINT, SIGNIN_ENDPOINT, SIGNUP_ENDPOINT, UPDATE_PROFILE_ENDPOINT, VERIFY_EMAIL_ENDPOINT } from './endpoints';

export const submitContactForm = async (payload: {
    name: string;
    email: string;
    subject: string;
    message: string;
    phone?: string;
  }) => {
    const response = await apiRequest< {
      success: boolean;
      message: string;
      contact_id: number;
      errors?: string[];
    }>({
      url: `${CONTACT_ENDPOINT}?action=submit`,
      method: 'POST',
      payload,
    });
  
    return response;
  };

export const signUp = async (payload: {
    companyName: string;
    fullName: string;
    gstNumber?: string;
    address?: string;
    phone: string;
    email: string;
    password: string;
  }) => {
    const response = await apiRequest<{
      success: boolean;
      message: string;
      email?: string;
    }>({
      url: SIGNUP_ENDPOINT,
      method: 'POST',
      payload,
      showErrorToast: false, // Disable automatic toast, using AnimatedButton instead
    });

    return response;
  };

export const verifyEmail = async (payload: {
    email: string;
    code: string;
  }) => {
    const response = await apiRequest<{
      success: boolean;
      message: string;
    }>({
      url: VERIFY_EMAIL_ENDPOINT,
      method: 'POST',
      payload,
      showErrorToast: false,
    });

    return response;
  };

export const signIn = async (payload: {
    email: string;
    password: string;
  }) => {
    const response = await apiRequest<{
      success: boolean;
      message: string;
      token?: string;
      userData?: {
        email: string;
        fullName: string;
        mobileNumber: string;
      };
      role?: string;
      user?: {
        id: number;
        name: string;
        email: string;
      };
    }>({
      url: SIGNIN_ENDPOINT,
      method: 'POST',
      payload,
      showErrorToast: false,
    });

    return response;
  };

export const forgotPassword = async (payload: {
    email: string;
  }) => {
    const response = await apiRequest<{
      success: boolean;
      message: string;
      error?: { message: string };
    }>({
      url: FORGOT_PASSWORD_ENDPOINT,
      method: 'POST',
      payload,
      showErrorToast: false,
    });

    return response;
  };

export const resendVerification = async (payload: {
    email: string;
  }) => {
    const response = await apiRequest<{
      success: boolean;
      message: string;
    }>({
      url: RESEND_VERIFICATION_ENDPOINT,
      method: 'POST',
      payload,
      showErrorToast: false,
    });

    return response;
  };

// Add item to cart
export const addCartItem = async (payload: {
    product_id: number;
    quantity: number;
  }) => {
    const response = await apiRequest<AddCartItemResponse>({
      url: CART_ENDPOINT,
      method: 'POST',
      payload: {
        action: 'add',
        ...payload,
      },
    });

    return response;
  };

// Update cart item quantity
export const updateCartItem = async (payload: {
    item_id: number;
    quantity: number;
  }) => {
    const response = await apiRequest<UpdateCartItemResponse>({
      url: CART_ENDPOINT,
      method: 'POST',
      payload: {
        action: 'update',
        ...payload,
      },
    });

    return response;
  };

// Remove item from cart
export const removeCartItem = async (payload: {
    item_id: number;
  }) => {
    const response = await apiRequest<RemoveCartItemResponse>({
      url: CART_ENDPOINT,
      method: 'POST',
      payload: {
        action: 'remove',
        ...payload,
      },
    });

    return response;
  };

// Clear cart
export const clearCartItems = async () => {
    const response = await apiRequest<ClearCartResponse>({
      url: CART_ENDPOINT,
      method: 'POST',
      payload: {
        action: 'clear',
      },
    });

    return response;
  };

// Update profile
export const updateProfile = async (payload: {
  companyName?: string;
  phone?: string;
  gstNumber?: string;
  address?: string;
}) => {
  const response = await apiRequest<{
    success: boolean;
    message?: string;
    user?: {
      id: number;
      companyName: string;
      email: string;
      phone: string;
      gstNumber: string | null;
      address: string | null;
      role: string;
      status: number;
      createdAt: string;
      updatedAt: string;
    };
  }>({
    url: UPDATE_PROFILE_ENDPOINT,
    method: 'POST',
    payload,
    showErrorToast: false,
  });

  console.log('updateProfile response:', response);

  return response;
};

// Change password
export const changePassword = async (payload: {
  currentPassword: string;
  newPassword: string;
}) => {
  const response = await apiRequest<{
    success: boolean;
    message?: string;
  }>({
    url: CHANGE_PASSWORD_ENDPOINT,
    method: 'POST',
    payload,
    showErrorToast: false,
  });

  console.log('changePassword response:', response);

  return response;
};