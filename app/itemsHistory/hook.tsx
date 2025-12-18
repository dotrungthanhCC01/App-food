import API_BASE_URL from "@/src/config/api";
import UserSession from "@/src/utils/userSession";

export const getOrderDetail = async (orderId: string | number) => {
  const userId = await UserSession.getUserId();

  if (!userId) {
    throw new Error("Vui lòng đăng nhập để xem chi tiết đơn hàng");
  }

  const res = await fetch(`${API_BASE_URL}/order/${orderId}?nguoi_dung_id=${userId}`);

  if (!res.ok) {
    throw new Error("Không lấy được chi tiết đơn hàng");
  }

  return await res.json();
};
