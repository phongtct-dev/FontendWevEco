import apiClient from '@/api/apiClient';
import { API_ENDPOINTS, } from '@/constants/endpoints';
import type { 
    AuthResponse, 
    ProfileResponse, 
    SignInCredentials,
    SignUpCredentials,
    User,
    VerifyOtpCredentials } from '@/types/auth';

// Bổ sung SignInCredentials vào file types/auth.ts nếu chưa có
export const authService = {
  signIn: async (credentials: SignInCredentials): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>(
      API_ENDPOINTS.AUTH.SIGN_IN, 
      credentials
    );
    return data;
  },
  
  signOut: async () => {
    await apiClient.post(API_ENDPOINTS.AUTH.SIGN_OUT);
  },



    /// signup - xac thuc

  signUp: async (data: SignUpCredentials): Promise<AuthResponse> => {
    const response = await apiClient.post(API_ENDPOINTS.AUTH.SIGN_UP, data);
    return response.data;
  },
  
  verifyOtp: async (data: VerifyOtpCredentials): Promise<AuthResponse> => {
    const response = await apiClient.post(API_ENDPOINTS.AUTH.VERIFY_OTP, data);
    return response.data;
  },

  sendOtp: async (email: string) => {
    await apiClient.post(API_ENDPOINTS.AUTH.SEND_OTP, { email });
  },


  getProfile: async (): Promise<ProfileResponse> => {
    const { data } = await apiClient.get<ProfileResponse>(API_ENDPOINTS.PROFILE);
    return data;
  },

 updateProfile: async (payload: Partial<User>): Promise<ProfileResponse> => {
    const { data } = await apiClient.patch('/profile/update-profile', payload);
    return data;
  }



}





