// components/CategoryFilter.tsx
import React, { memo } from "react";
import { ScrollView, Text, TouchableOpacity } from "react-native";

interface CategoryFilterProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  categories: string[];
}

const CategoryFilter: React.FC<CategoryFilterProps> = memo(
  ({ selectedCategory, setSelectedCategory, categories = ["Tất cả"] }) => {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mb-6"
        contentContainerStyle={{ paddingHorizontal: 8 }}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            onPress={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-2xl mx-2 ${
              selectedCategory === category ? "bg-red-500" : " border-gray-300 border"
            }`}
          >
            <Text className={`font-medium ${selectedCategory === category ? "text-white" : "text-gray-700"}`}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  }
);

CategoryFilter.displayName = "CategoryFilter";

export default CategoryFilter;
