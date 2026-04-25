import { configureStore } from '@reduxjs/toolkit'
import { userReducer } from '~/redux/user/userSlice'
import { combineReducers } from 'redux'
import { persistReducer } from 'redux-persist'
import { cartReducer } from '~/redux/cart/cartSlice'
import { useDispatch } from 'react-redux'

const storage = {
  getItem: (key: string) => Promise.resolve(localStorage.getItem(key)),

  setItem: (key: string, value: string) => {
    localStorage.setItem(key, value)
    return Promise.resolve()
  },

  removeItem: (key: string) => {
    localStorage.removeItem(key)
    return Promise.resolve()
  }
}

const rootPersistConfig = {
  key: 'root',
  storage,
  whitelist: ['user']
}

const reducers = combineReducers({
  user: userReducer,
  cart: cartReducer
})

const persistedReducer = persistReducer(rootPersistConfig, reducers)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false
    })
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppDispatch = () => useDispatch<AppDispatch>()