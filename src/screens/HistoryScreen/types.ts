export interface OrdersData {
    don_hang: Order[];
}
export interface Order {
    id: number;
    tong_tien: string;
    trang_thai: string;
    ghi_chu: string;
    tong_san_pham: number;
    anh_dai_dien: string;
}