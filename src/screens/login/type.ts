// App-Food/src/screens/login/type.ts

export interface LoginFormData {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data?: {
    id: number;  // ✅ ĐỔI: user_id → id (theo backend)
    email: string;
    ho_ten: string;
    sdt: string;
    vai_tro: string;  // ✅ THÊM: field này có trong backend
    avatar?: string;
  };
}

export interface UserData {
  user_id: number;  // ✅ GIỮ NGUYÊN: Frontend vẫn dùng user_id
  email: string;
  full_name: string;
  phone: string;
  avatar: string;
}