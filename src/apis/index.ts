import authorizedAxiosInstance from '~/utils/authorizedAxios'
import { API_ROOT } from '~/utils/constants'

import { toast } from 'react-toastify'
import type { RegistrationUser } from '~/types'

export const registerUserAPI = async (data: RegistrationUser) => {
  const response = await authorizedAxiosInstance.post(
    `${API_ROOT}/v1/users/register`,
    data
  )

  toast.success(
    'Account created successfully! Please check and verify your account before logging in!',
    { theme: 'colored' }
  )

  return response.data
}

export const verifyUserAPI = async (data: { email: string; token: string }) => {
  const response = await authorizedAxiosInstance.post(
    `${API_ROOT}/v1/users/verify`,
    data
  )

  toast.success(
    'Account verified successfully! Now you can login to enjoy our services! Have a good day!',
    { theme: 'colored' }
  )

  return response.data
}

export const refreshTokenAPI = async () => {
  const response = await authorizedAxiosInstance.get(`${API_ROOT}/v1/users/refresh_token`)
  return response.data
}

export const getProducts = async (params: { slug?: string; search?: string; sort?: string }) => {
  const response = await authorizedAxiosInstance.get(`${API_ROOT}/v1/products`, { params })
  return response.data
}

export const getProductById = async (productId: string) => {
  const response = await authorizedAxiosInstance.get(`${API_ROOT}/v1/products/${productId}`)
  return response.data
}

export const getVariantByProductId = async (productId: string) => {
  const response = await authorizedAxiosInstance.get(`${API_ROOT}/v1/variants/product/${productId}`)
  console.log('API response for variants:', response.data)
  return response.data
}