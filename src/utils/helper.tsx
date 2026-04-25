import type { CartItem, CartResponse } from "~/types";

export const normalizeCart = (items: CartResponse['data']['items']): CartItem[] =>
  items.map((item) => ({
    id: `${item.variant_id}`,
    size: item.size,
    color: item.color,
    quantity: item.quantity,
    product_name: item.product_name,
    price: item.price
  }))