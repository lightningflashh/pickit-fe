import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { CartResponse, CartState, RootState } from '~/types'
import authorizedAxiosInstance from '~/utils/authorizedAxios'
import { API_ROOT } from '~/utils/constants'
import { normalizeCart } from '~/utils/helper'

const initialState: CartState = {
  items: [],
  meta: null,
  loading: false,
  error: null
}

const getErrorPayload = (err: unknown, fallback: string) => {
  if (typeof err === 'object' && err !== null && 'response' in err) {
    const e = err as { response?: { data?: string } }
    return e.response?.data || fallback
  }
  return fallback
}

/* ================= THUNKS ================= */

// GET CART
export const fetchCart = createAsyncThunk<CartResponse>(
  'cart/fetchCart',
  async (_, thunkAPI) => {
    try {
      const res = await authorizedAxiosInstance.get<CartResponse>(
        `${API_ROOT}/v1/carts/me`
      )
      return res.data
    } catch (err) {
      return thunkAPI.rejectWithValue(
        getErrorPayload(err, 'Fetch cart failed')
      )
    }
  }
)

// ADD CART
export const addToCart = createAsyncThunk<
  CartResponse,
  { variant_id: string; quantity: number }
>('cart/addToCart', async (product, thunkAPI) => {
  try {
    const res = await authorizedAxiosInstance.post<CartResponse>(
      `${API_ROOT}/v1/carts/add`,
      product
    )
    return res.data
  } catch (err) {
    return thunkAPI.rejectWithValue(
      getErrorPayload(err, 'Add failed')
    )
  }
})

// REMOVE CART
export const removeFromCart = createAsyncThunk<
  CartResponse,
  { id: string }
>('cart/removeFromCart', async (product, thunkAPI) => {
  try {
    const res = await authorizedAxiosInstance.delete<CartResponse>(
      `${API_ROOT}/v1/carts/item/${product.id}`
    )
    return res.data
  } catch (err) {
    return thunkAPI.rejectWithValue(
      getErrorPayload(err, 'Remove failed')
    )
  }
})

// CLEAR CART
export const clearCart = createAsyncThunk(
  'cart/clearCart',
  async (_, thunkAPI) => {
    try {
      await authorizedAxiosInstance.delete(`${API_ROOT}/v1/carts/all`)
      return []
    } catch (err) {
      return thunkAPI.rejectWithValue(
        getErrorPayload(err, 'Clear failed')
      )
    }
  }
)


const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    const setCart = (state: CartState, action: { payload: CartResponse }) => {
      const data = action.payload.data
      state.items = normalizeCart(data.items)
      state.meta = data.meta
      state.loading = false
    }

    builder
      // FETCH
      .addCase(fetchCart.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCart.fulfilled, setCart)
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

      // ADD
      .addCase(addToCart.fulfilled, setCart)

      // REMOVE
      .addCase(removeFromCart.fulfilled, setCart)

      // CLEAR
      .addCase(clearCart.fulfilled, (state) => {
        state.items = []
        state.meta = null
      })
  }
})

/* ================= SELECTORS ================= */

export const selectCart = (state: RootState) => state.cart.items
export const selectCartMeta = (state: RootState) => state.cart.meta
export const selectCartLoading = (state: RootState) => state.cart.loading
export const selectCartError = (state: RootState) => state.cart.error

/* ================= EXPORT ================= */

export const cartReducer = cartSlice.reducer