export interface CartItem {
    id: number;
    san_pham_id: number;
    so_luong: number;
    ten: string;
    gia: string; // Có thể parse thành number nếu muốn
    anh_url: string;
    trang_thai: string;
    nguoi_dung_id: number;
    gia_sau_giam: string; // Có thể parse thành number nếu muốn
    loai_giam_gia: string | null;
    gia_tri_giam_gia: number | null;
}
export interface CartData {
    items: CartItem[];
    tongTien: number;
    soLuongSanPham: number;
}