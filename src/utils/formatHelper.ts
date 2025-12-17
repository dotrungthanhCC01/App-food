// utils/formatHelper.ts

// Format giá tiền
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(price);
};

// Lấy màu theo danh mục
export const getCategoryColor = (category?: string): string => {
  if (!category) return '#ffa502';
  
  const colors: Record<string, string> = {
    'gà rán': '#ff6b6b',
    'burger': '#4ecdc4',
    'combo': '#45b7d1',
    'đồ uống': '#96ceb4',
    'món phụ': '#ffa502',
    'khác': '#95a5a6',
  };
  
  return colors[category.toLowerCase()] || '#ffa502';
};

// Format tên danh mục
export const formatCategoryName = (category?: string): string => {
  if (!category) return 'Khác';
  
  const mappings: Record<string, string> = {
    'gà rán': 'Gà rán',
    'burger': 'Burger',
    'combo': 'Combo',
    'đồ uống': 'Đồ uống',
    'món phụ': 'Món phụ',
  };
  
  return mappings[category.toLowerCase()] || category;
};