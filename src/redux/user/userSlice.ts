import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'
import type { LoginCredentials, UpdateUserPayload, User } from '~/types'

import authorizedAxiosInstance from '~/utils/authorizedAxios'
import { API_ROOT } from '~/utils/constants'

interface UserState {
  currentUser: User | null
}

const initialState = {
  currentUser: null
}

export const loginUserAPI = createAsyncThunk(
  'user/loginUserAPI',
  async (credentials: LoginCredentials) => {
    const response = await authorizedAxiosInstance.post(`${API_ROOT}/v1/users/login`, credentials)
    return response.data.data
  }
)

export const logoutUserAPI = createAsyncThunk(
  'user/logoutUserAPI',
  async (showSuccessMessage: boolean = true) => {
    const response = await authorizedAxiosInstance.delete(`${API_ROOT}/v1/users/logout`)
    if (showSuccessMessage) {
      toast.success('Logout successful')
    }
    return response.data
  }
)

export const updateUserAPI = createAsyncThunk(
  'user/updateUserAPI',
  async (userData: UpdateUserPayload) => {
    const response = await authorizedAxiosInstance.put(`${API_ROOT}/v1/users/update`, userData)
    return response.data
  }
)

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginUserAPI.fulfilled, (state, action) => {
        state.currentUser = action.payload
      })
    builder
      .addCase(logoutUserAPI.fulfilled, (state) => {
        // Xóa thông tin người dùng hiện tại khi đăng xuất
        // Kết hợp Protected Route => Điều hướng về trang đăng nhập
        state.currentUser = null
      })
    builder
      .addCase(updateUserAPI.fulfilled, (state, action) => {
        // Cập nhật thông tin người dùng hiện tại
        state.currentUser = action.payload
      })
  }
})

// export const {} = userSlice.actions

export const selectCurrentUser = (state: { user: UserState }) => state.user.currentUser

export const userReducer = userSlice.reducer
