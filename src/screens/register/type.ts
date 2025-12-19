// App-Food/src/screens/register/type.ts

export interface RegisterFormData {
  ho_ten: string;
  sdt: string;
  email: string;
  mat_khau: string;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  data?: {
    user_id: number;
  };
}