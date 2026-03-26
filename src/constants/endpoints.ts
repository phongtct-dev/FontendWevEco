export const API_ENDPOINTS = {
  AUTH: {
    SIGN_IN: '/auth/sign-in',
    SIGN_UP: '/auth/sign-up',
    SEND_OTP: '/auth/send-verification-code',
    SIGN_OUT: '/auth/sign-out',
    VERIFY_OTP: '/auth/verify-verification-code',
    REFRESH_TOKEN: '/auth/refresh-token',
  },

  PROFILE: '/profile/profile',
  PRODUCT: '/product',
  CATEGORY: {
    BASE: '/category',
    GET_ONE: (id: string) => `/category/${id}`,
  },
  CART: '/cart',
  CHECKOUT: '/checkout',
  ORDER_SUCCESS: '/order/success/:id', // Dùng params :id để lấy data
  ORDER_HISTORY: '/orders',

  VOUCHER: {
    BASE: '/voucher',
    CHECK: '/voucher/check',
    ADMIN_ALL: '/voucher/all',
    ADMIN_CREATE: '/voucher/create',
    ADMIN_LOCK: (id: string) => `/voucher/lock/${id}`,
  },

};

export const getOrderSuccessPath = (id: string) => `/order/success/${id}`;