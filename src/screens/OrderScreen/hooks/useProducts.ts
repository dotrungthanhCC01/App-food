import { useEffect, useState } from 'react';
import { Product, getProductsByCategory } from '../types';
import DataService from '../../../services/dataService';



interface UseProductsResult {
    products: Product[];
    loading: boolean;
    error: Error | null;
    refetch: () => void;
}

const useProducts = (categoryId: number): UseProductsResult => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<Error | null>(null);
    const [refetchIndex, setRefetchIndex] = useState(0);

    const fetchProducts = async () => {
        setLoading(true);
        setError(null);
        try {
            const res: getProductsByCategory = await DataService.getProductsByCategory(categoryId);

            setProducts(res.data);
        } catch (err) {
            console.error("Error fetching products:", err);
            setError(err instanceof Error ? err : new Error('An unknown error occurred'));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [categoryId, refetchIndex]);

    const refetch = () => setRefetchIndex(prev => prev + 1);

    return { products, loading, error, refetch };
};

export default useProducts;
