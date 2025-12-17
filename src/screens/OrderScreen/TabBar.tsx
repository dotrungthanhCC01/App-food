import React from "react";
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import useCategories from "./hooks/useCategories";
import { Category } from "./types";

interface TabBarProps {
  onSelectCategory: (id: number) => void;
}

const COLORS = ["#FFADAD", "#FFD6A5", "#FDFFB6", "#CAFFBF"];

const CategoryItem: React.FC<{ category: Category; onSelect: (id: number) => void }> = ({ category, onSelect }) => {
  const bgColor = COLORS[category.id % COLORS.length];

  return (
    <View style={styles.categoryWrapper}>
      <TouchableOpacity
        style={[styles.categoryItem, { backgroundColor: bgColor }]}
        onPress={() => onSelect(category.id)}
      >
        <Image source={{ uri: category.anh_url || "https://via.placeholder.com/100" }} style={styles.categoryImage} />
      </TouchableOpacity>
      <Text style={styles.categoryText}>{category.ten_danh_muc ? String(category.ten_danh_muc) : ""}</Text>
    </View>
  );
};

const TabBar: React.FC<TabBarProps> = ({ onSelectCategory }) => {
  const { categories, loading, error, refetch } = useCategories();

  if (loading)
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#E71A37" />
        <Text>Đang tải danh mục...</Text>
      </View>
    );

  if (error)
    return (
      <View style={styles.loadingContainer}>
        <Text style={{ color: "red", marginBottom: 10 }}>{error?.message ? String(error.message) : "Lỗi"}</Text>
        <TouchableOpacity style={styles.refetchButton} onPress={refetch}>
          <Text style={styles.refetchText}>Thử lại</Text>
        </TouchableOpacity>
      </View>
    );

  return (
    <FlatList
      data={categories}
      renderItem={({ item }) => <CategoryItem category={item} onSelect={onSelectCategory} />}
      keyExtractor={(item) => String(item.id)}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.categoryListContent}
      style={styles.categoryList}
    />
  );
};

const styles = StyleSheet.create({
  categoryWrapper: { alignItems: "center", marginHorizontal: 5, width: 105 },
  categoryItem: {
    width: 105,
    height: 80,
    borderRadius: 8,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  categoryImage: { width: "100%", height: "100%", borderRadius: 8 },
  categoryText: { fontSize: 14, textAlign: "center", color: "#000", marginTop: 5 },
  categoryListContent: { paddingHorizontal: 10 },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  refetchButton: { backgroundColor: "#E71A37", paddingHorizontal: 20, paddingVertical: 10, borderRadius: 5 },
  refetchText: { color: "#fff", fontWeight: "bold" },
  categoryList: { paddingVertical: 10, backgroundColor: "transparent" },
});

export default TabBar;
