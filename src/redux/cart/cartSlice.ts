import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface CartItem {
  id: string | number
  selectedSize: string
  selectedColor: string
  quantity: number
  [key: string]: any
}

interface CartState {
  cart: CartItem[]
}

const initialState: CartState = {
  cart: []
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const product = action.payload

      const existingIndex = state.cart.findIndex(
        (p) =>
          p.id === product.id &&
          p.selectedSize === product.selectedSize &&
          p.selectedColor === product.selectedColor
      )

      if (existingIndex !== -1) {
        state.cart[existingIndex].quantity += product.quantity || 1
      } else {
        state.cart.push({
          ...product,
          quantity: product.quantity || 1
        })
      }
    },

    removeFromCart: (state, action: PayloadAction<CartItem>) => {
      const product = action.payload

      state.cart = state.cart.filter(
        (p) =>
          !(
            p.id === product.id &&
            p.selectedSize === product.selectedSize &&
            p.selectedColor === product.selectedColor
          )
      )
    },

    clearCart: (state) => {
      state.cart = []
    }
  }
})

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions

export const selectCart = (state: any) => state.cart.cart

export const cartReducer = cartSlice.reducer