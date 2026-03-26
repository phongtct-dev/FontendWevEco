export type Role = 'user' | 'admin' | 'staff' | 'shipper';

export interface User {
  _id: string;
  fullName: string;
  email: string;
  phone?: string;
  address?: string;
  avatar?: string;
  role: Role;
  rank?: 'Member' | 'Silver' | 'Gold' | 'Diamond';
  isVerified: boolean;
}

export interface ProfileResponse {
  status: number;
  message: string;
  data: User; // Backend thường bọc user trong trường data
}

// Data gửi lên khi đăng nhập
export interface SignInCredentials {
  email: string;
  password?: string; // Dùng ? nếu bạn muốn xử lý linh hoạt, nhưng thường là required
}

// Data gửi lên khi đăng ký (Theo API tài liệu của bạn)
export interface SignUpCredentials {
  fullName: string;
  email: string;
  password?: string;
}
///
// Credentials cho Register (SignUp)
export interface SignUpCredentials {
  fullName: string;
  email: string;
  password?: string;
}


///interface cho OTP
export interface VerifyOtpCredentials {
  email: string;
  providedCode: string;
}


// Interface cho kết quả trả về từ API Signin (Khớp với backend result)
export interface SignInResponse {
  status: number;
  message: string;
  user: User;
  accessToken: string;
  refreshToken: string;
}

// Interface cho cấu trúc lỗi từ Server
export interface ApiError {
  message: string;
}


export interface AuthResponse {
  success: boolean;
  status: number;
  message: string;
  user: User;
  accessToken: string;
  refreshToken: string; // Thêm vào nếu backend có trả về
}

export interface ProfileUpdatePayload {
  fullName?: string;
  phone?: string;
  address?: string;
  avatar?: string;
}

export type UpdateProfilePayload = {
  fullName: string;
  phone?: string;
  address: string;
  avatar?: string;
};