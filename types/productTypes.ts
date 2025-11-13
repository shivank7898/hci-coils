export interface ProductDimensions {
    length: string;
    width: string;
    height: string;
    formatted: string;
  }
  
  export interface Product {
    id: number;
    name: string;
    description: string;
    plength: number;
    pwidth: number;
    pheight: number;
    price: number;
    price_formatted: string;
    category: string;
    sku: string;
    hsn_code: string;
    status: 'active' | 'inactive';
    image_url: string;
    image_url_thumbnail: string;
    dimensions: ProductDimensions;
    created_at: string;
    updated_at: string;
  }
  
  export interface ProductPagination {
    current_page: number;
    per_page: number;
    total: number;
    total_pages: number;
    has_next: boolean;
    has_prev: boolean;
  }
  
  export interface ProductFilters {
    category?: string;
    status?: string;
    search?: string | null;
    sort?: string;
  }
  
  export interface ProductsApiResponse {
    success: boolean;
    data: Product[];
    pagination: ProductPagination;
    filters: ProductFilters;
  }
  
  export interface GetProductsParams {
    category?: string;
    page?: number;
    per_page?: number;
    sort?: 'id_desc' | 'id_asc' | 'plength_asc' | 'plength_desc' | 'name_asc' | 'name_desc' | 'price_asc' | 'price_desc';
    status?: 'active' | 'all';
    search?: string;
  }