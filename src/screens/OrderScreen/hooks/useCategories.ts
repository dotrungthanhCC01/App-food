import { useEffect, useState } from 'react';
import { Category } from '../types';
import DataService from '../../../services/dataService';

interface UseCategoriesResult {
    categories: Category[];
    loading: boolean;
    error: Error | null;
    refetch: () => void;
}

const useCategories = (): UseCategoriesResult => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<Error | null>(null);
    const [refetchIndex, setRefetchIndex] = useState(0);

    const fetchCategories = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await DataService.getCategories();
            // console.log("Fetched API response:", res);
            // Lấy mảng categories từ res.data
            setCategories(res.data);
        } catch (err) {
            console.error("Error fetching categories:", err);
            setError(err instanceof Error ? err : new Error('An unknown error occurred'));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, [refetchIndex]);

    const refetch = () => {
        setRefetchIndex(prev => prev + 1);
    };

    return { categories, loading, error, refetch };
};

export default useCategories;
