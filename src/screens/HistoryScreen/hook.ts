import { useEffect, useState } from "react";
import DataService from "../../services/dataService";
import { Order } from "../HistoryScreen/types";

interface UseOrdersResult {
  orders: Order[];
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

const useOrders = (status: string): UseOrdersResult => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [refetchIndex, setRefetchIndex] = useState(0);

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);

    try {
      const nguoi_dung_id = 1; // cố định
      console.log("Fetching orders for status:", status, "nguoi_dung_id:", nguoi_dung_id);
      const res = await DataService.getOrdersByStatus(status, nguoi_dung_id);
      console.log("API response:", res);
      setOrders(res.data?.don_hang || []);
    } catch (err: any) {
      console.error("Error fetching orders:", err);
      setError(err instanceof Error ? err : new Error("Unknown error occurred"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [status, refetchIndex]);

  const refetch = () => setRefetchIndex((p) => p + 1);

  return { orders, loading, error, refetch };
};

export default useOrders;
