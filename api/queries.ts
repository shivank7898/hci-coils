import { apiRequest } from "@/helper/apiHelper";
import { buildQueryString } from "@/helper/queryParamsHelper";
import { GetProductsParams, Product, ProductsApiResponse } from "@/types";
import { PRODUCTS_ENDPOINT } from "./endpoints";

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