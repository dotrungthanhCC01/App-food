import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Body from "./body";
import Header from "./header";
import useCategories from "./hooks/useCategories";
import TabBar from "./TabBar";

const OrderScreen: React.FC = () => {
  const { categories, loading, error } = useCategories();
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const { categoryId } = useLocalSearchParams<{ categoryId?: string }>();

  useEffect(() => {
    if (loading || categories.length === 0) return;

    // Ưu tiên category từ banner
    if (categoryId) {
      const idFromParam = Number(categoryId);
      const exists = categories.some((c) => c.id === idFromParam);

      if (exists) {
        setSelectedCategoryId(idFromParam);
        return;
      }
    }

    // fallback: category đầu tiên
    if (selectedCategoryId === null) {
      setSelectedCategoryId(categories[0].id);
    }
  }, [loading, categories, categoryId]);

  if (loading)
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Đang tải...</Text>
      </View>
    );

  if (error)
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>{error?.message ? String(error.message) : "Lỗi"}</Text>
      </View>
    );

  return (
    <View style={styles.container}>
      <Header />
      <TabBar onSelectCategory={setSelectedCategoryId} />
      {selectedCategoryId !== null && (
        <View style={styles.bodyContainer}>
          <Body categoryId={selectedCategoryId} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "transparent" },
  bodyContainer: { flex: 80, marginTop: 5 },
});

export default OrderScreen;
