import { apiRequest } from "@/helper/apiHelper";
import { buildQueryString } from "@/helper/queryParamsHelper";
import { GetCartResponse, GetProductsParams, Product, ProductsApiResponse } from "@/types";
import { CART_ENDPOINT, GET_PROFILE_ENDPOINT, PRODUCTS_ENDPOINT } from "./endpoints";

// Get all products
export const getProducts = async (params: GetProductsParams = {}) => {
  const queryString = buildQueryString({
    action: 'get_all',
    page: params.page,
    per_page: params.per_page,
  });

  const response = await apiRequest<ProductsApiResponse>({
    url: `${PRODUCTS_ENDPOINT}?${queryString}`,
    method: 'GET',
  });

  return response;
};

// Get products by category
export const getProductsByCategory = async (
  category: string,
  params: Omit<GetProductsParams, 'category'> = {}
) => {
  const queryString = buildQueryString({
    action: 'get_by_category',
    category: category,
    page: params.page,
    per_page: params.per_page,
    sort: params.sort,
  });

  const response = await apiRequest<ProductsApiResponse>({
    url: `${PRODUCTS_ENDPOINT}?${queryString}`,
    method: 'GET',
  });

  return response;
};

// Get single product by ID
export const getProductById = async (id: number) => {
  const queryString = buildQueryString({
    action: 'get_by_id',
    id: id,
  });

  const response = await apiRequest<{ success: boolean; data: Product }>({
    url: `${PRODUCTS_ENDPOINT}?${queryString}`,
    method: 'GET',
  });

  return response;
};

// Get cart items
export const getCart = async () => {
  const response = await apiRequest<GetCartResponse>({
    url: CART_ENDPOINT,
    method: 'POST',
    payload: {
      action: 'get',
    },
  });

  return response;
};

// Get profile
export const getProfile = async () => {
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
    url: GET_PROFILE_ENDPOINT,
    method: 'GET',
    showErrorToast: false,
  });

  console.log('getProfile response:', response);

  return response;
};