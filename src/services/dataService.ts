import apiService from './apiService';

const DataService = {

    getCategories: async () => {
        const response = await apiService.get('/api/category');
        return response.data;
    },

    getProductsByCategory: async (categoryId: number) => {
        const response = await apiService.get(`/api/category/${categoryId}/products`);
        return response.data;
    },

    getOrdersByStatus: async (status: string, nguoi_dung_id: number) => {
        // encodeURIComponent để tránh lỗi space trong URL
        const response = await apiService.get(`/api/order/status/${encodeURIComponent(status)}`, {
            params: { nguoi_dung_id }
        });
        return response.data;
    },


    cancelOrder: async (orderId: number, nguoi_dung_id: number) => {
        return await apiService.put(
            `/api/order/cancel/${orderId}`,
            { nguoi_dung_id }, // gửi lên backend
            { headers: { "Content-Type": "application/json" } }
        );
    },

    getCart: async (nguoi_dung_id: number) => {
        const response = await apiService.get(`/api/cart/${nguoi_dung_id}`);
        return response.data;
    },


    addToCart: async (nguoi_dung_id: number, san_pham_id: number, so_luong: number) => {
        const response = await apiService.post(
            `/api/cart/add/${nguoi_dung_id}`,  // đường dẫn theo router
            { san_pham_id, so_luong },        // body gửi lên server
            { headers: { "Content-Type": "application/json" } }
        );
        return response.data;
    },


    updateCartByProduct: async (nguoi_dung_id: number, san_pham_id: number, so_luong: number) => {
        const response = await apiService.put(
            `/api/cart/update-product/${nguoi_dung_id}`,
            { san_pham_id, so_luong },
            { headers: { "Content-Type": "application/json" } }
        );
        return response.data;
    },

    removeProductFromCart: async (nguoi_dung_id: number, san_pham_id: number) => {
        const response = await apiService.delete(
            `/api/cart/remove/${nguoi_dung_id}/${san_pham_id}`
        );
        return response.data;
    }







};

export default DataService;
