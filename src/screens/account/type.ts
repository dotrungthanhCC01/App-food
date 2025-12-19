// App-Food/src/screens/account/type.ts

export interface User {
  user_id: number;
  email: string;
  full_name: string;
  phone: string;
  avatar?: string;
}

export interface UpdateUserData {
  ho_ten?: string;
  sdt?: string;
  email?: string;
  avatar?: string;
}

export interface UpdateUserResponse {
  success: boolean;
  message: string;
  data?: {
    user_id: number;
    email: string;
    ho_ten: string;
    ngay_sinh: string;
    sdt: string;
    avatar?: string;
  };
}

export interface ChangePasswordData {
  user_id: number;
  mat_khau_cu: string;
  mat_khau_moi: string;
}

export interface ChangePasswordResponse {
  success: boolean;
  message: string;
}