export interface User {
  user_id: string
  email: string
  full_name: string
  avatar?: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegistrationUser {
  email: string
  password: string
  full_name: string
}

export interface UpdateUserPayload {
  full_name?: string
  avatar?: string
}


export type ProductType = {
  product_id: string;
  name: string;
  short_description: string;
  description: string;
  brand: string;
  images: Record<string, string>;
};

export type VariantType = {
  variant_id: string;
  product_id: string;
  name: string;
  short_description: string;
  description: string;
  categorySlug: string;
  price: number;
  size: Size;
  color: Color;
  stock: number;
  images: Record<string, string>;
  createdAt: Date;
  updatedAt: Date;
};

export interface Size {
  size_id: string;
  name: string;
  created_at: Date;
  updated_at: Date;
}

export interface Color {
  color_id: string;
  name: string;
  created_at: Date;
  updated_at: Date;
}

export type ProductsType = ProductType[];

export type CartItemType = ProductType & {
  quantity: number;
  selectedSize: Size;
  selectedColor: Color;
};

export type CartItemsType = CartItemType[];

export interface CartItem {
  id: string
  size: string
  color: string
  quantity: number
  product_name: string
  price: number
}

export interface CartMeta {
  total: number
  uniqueVariants: number
  page: number
  pageSize: number
  totalPages: number
}

export interface CartResponse {
  message: string
  data: {
    items: {
      variant_id: string
      size: string
      color: string
      quantity: number
      price: number
      product_name: string
    }[]
    meta: CartMeta
  }
}

export interface CartState {
  items: CartItem[]
  meta: CartMeta | null
  loading: boolean
  error: string | null
}

export interface RootState {
  cart: CartState
}