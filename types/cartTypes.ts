// Minimal cart item data for local state and display
export interface CartItem {
  id: number; // product_id
  cartItemId?: number; // cart item row ID from API (for update/remove operations)
  name: string;
  dimension_formatted?: string;
  description: string;
  image?: string;
  quantity: number;
  addedAt: string;
}

export interface CartState {
  items: CartItem[];
  syncCart: () => Promise<void>;
  addItem: (itemData: {
    id: number;
    name: string;
    dimension_formatted?: string;
    description: string;
    image?: string;
  }) => Promise<boolean>;
  removeItem: (productId: number) => Promise<void>;
  updateQuantity: (productId: number, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  getTotalItems: () => number;
}

// API Response Types
export interface CartApiItem {
  id: number;
  cart_id: number;
  user_id: number;
  product_id: number;
  quantity: number;
  price: number;
  product_name: string;
  plength: number;
  pwidth: number;
  pheight: number;
  description: string;
  image_url: string;
}

export interface GetCartResponse {
  success: boolean;
  items: CartApiItem[];
  total: number;
  cartCount: number;
  message?: string;
}

export interface AddCartItemResponse {
  success: boolean;
  message: string;
  cartCount: number;
}

export interface UpdateCartItemResponse {
  success: boolean;
  message: string;
  cartCount: number;
  total: number;
  itemSubtotal: number;
}

export interface RemoveCartItemResponse {
  success: boolean;
  message: string;
  cartCount: number;
}

export interface ClearCartResponse {
  success: boolean;
  message: string;
  cartCount: number;
}
