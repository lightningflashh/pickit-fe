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
  id: string | number;
  name: string;
  shortDescription: string;
  description: string;
  categorySlug: string;
  price: number;
  sizes: string[];
  colors: string[];
  images: Record<string, string>;
  createdAt: Date;
  updatedAt: Date;
};

export type ProductsType = ProductType[];

export type CartItemType = ProductType & {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
};

export type CartItemsType = CartItemType[];