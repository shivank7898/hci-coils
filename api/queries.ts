import { apiRequest } from "@/helper/apiHelper";
import { GetProductsParams, ProductsApiResponse } from "@/types";
import { PRODUCTS_ENDPOINT } from "./endpoints";

export const getProducts = async (params: GetProductsParams = {}) => {
    const queryParams = new URLSearchParams({
      action: 'get_all',
      ...(params.category && { category: params.category }),
      ...(params.page && { page: params.page.toString() }),
      ...(params.per_page && { per_page: params.per_page.toString() }),
      ...(params.sort && { sort: params.sort }),
      ...(params.status && { status: params.status }),
      ...(params.search && { search: params.search }),
    });
  
    const response = await apiRequest<ProductsApiResponse>({
      url: `${PRODUCTS_ENDPOINT}?${queryParams.toString()}`,
      method: 'GET',
    });
  
    return response;
  };