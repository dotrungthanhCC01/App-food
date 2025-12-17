// App-Food/src/screens/address/type.ts

export interface Address {
  dia_chi_id?: number;
  nguoi_dung_id: number;
  ten_nguoi_nhan: string;
  sdt: string;
  dia_chi: string;
  mac_dinh: boolean;
}

export interface AddressResponse {
  success: boolean;
  message: string;
  data?: Address[];
}

export interface CreateAddressData {
  nguoi_dung_id: number;
  ten_nguoi_nhan: string;
  sdt: string;
  dia_chi: string;
  mac_dinh: boolean;
}

export interface UpdateAddressData {
  ten_nguoi_nhan?: string;
  sdt?: string;
  dia_chi?: string;
  mac_dinh?: boolean;
}

export interface SingleAddressResponse {
  success: boolean;
  message: string;
  data?: Address;
}
