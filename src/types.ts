export interface User {
  user_id: string
  email: string
  username: string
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
  username?: string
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