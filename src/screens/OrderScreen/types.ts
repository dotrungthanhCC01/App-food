export interface Category {
    id: number;
    ten_danh_muc: string;
    mo_ta?: string;
    ngay_tao?: string;
    anh_url?: string;
}

export interface Product {
    id: number;
    ten: string;
    danh_muc_id: number;
    mo_ta: string;
    gia: string;
    anh_url: string;
    so_luong: number;
    so_lan_ban: number;
    kich_hoat: number;
    trang_thai: string;
    ngay_tao: string; // ISO date string
    loai: string | null;
    gia_tri: string | null;
    gia_sau_giam: string;
}

export interface getProductsByCategory {
    success: boolean;
    message: string;
    data: Product[];
    total: number;
}