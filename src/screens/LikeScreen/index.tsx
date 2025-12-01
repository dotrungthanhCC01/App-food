import { useNavigation } from "@react-navigation/native";
import { Heart, Plus, Search, Tags, X } from "lucide-react-native";
import React, { useEffect, useRef, useState } from "react"; // Thêm useRef
import {
  Alert,
  Animated,
  Dimensions,
  Image,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const { width: screenWidth } = Dimensions.get("window");

// Định nghĩa kiểu cho Product
interface Product {
  id: number;
  title: string;
  image: any;
  price: string;
  lastPrice: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  category: string;
  isLoved: boolean;
}

// Dữ liệu mẫu cho sản phẩm yêu thích
const initialFavoriteItems: Product[] = [
  {
    id: 1,
    title: "Combo Black Deal",
    image: require("../../../assets/images/item1.webp"),
    price: "89.000đ",
    lastPrice: "129.000đ",
    rating: 4.8,
    reviews: 124,
    inStock: true,
    category: "Combo",
    isLoved: true,
  },
  {
    id: 2,
    title: "Butter Bear Deluxe",
    image: require("../../../assets/images/item2.webp"),
    price: "119.000đ",
    lastPrice: "149.000đ",
    rating: 4.9,
    reviews: 89,
    inStock: true,
    category: "Bánh",
    isLoved: true,
  },
  {
    id: 3,
    title: "Combo Merry Christmas",
    image: require("../../../assets/images/item3.webp"),
    price: "99.000đ",
    lastPrice: "139.000đ",
    rating: 4.7,
    reviews: 203,
    inStock: false,
    category: "Combo",
    isLoved: true,
  },
  {
    id: 4,
    title: "Challenge Cup Special",
    image: require("../../../assets/images/item4.webp"),
    price: "80.000đ",
    lastPrice: "120.000đ",
    rating: 4.5,
    reviews: 67,
    inStock: true,
    category: "Trà sữa",
    isLoved: true,
  },
  {
    id: 5,
    title: "Sweet Zone Premium",
    image: require("../../../assets/images/item5.webp"),
    price: "129.000đ",
    lastPrice: "159.000đ",
    rating: 4.9,
    reviews: 156,
    inStock: true,
    category: "Combo",
    isLoved: true,
  },
];

// Tách SearchBar thành component riêng với React.memo
const SearchBar = ({
  searchQuery,
  setSearchQuery,
}: {
  searchQuery: string;
  setSearchQuery: (text: string) => void;
}) => {
  const textInputRef = useRef<TextInput>(null);

  return (
    <View
      className="flex-row items-center px-4 py-3 mx-4 mb-6 bg-white rounded-2xl"
      style={{
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 5,
      }}
    >
      <Search size={20} color="#666" />
      {/* Input */}
      <TextInput
        ref={textInputRef}
        placeholder="Tìm kiếm trong yêu thích..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        className="flex-1 ml-3 text-base"
        placeholderTextColor="#999"
        autoCapitalize="none"
        autoCorrect={false}
        spellCheck={false}
      />

      {/* Nút xóa */}
      {searchQuery.length > 0 && (
        <TouchableOpacity onPress={() => setSearchQuery("")}>
          <X size={20} color="#666" />
        </TouchableOpacity>
      )}
    </View>
  );
};

// Tách CategoryFilter thành component riêng
const CategoryFilter = ({
  selectedCategory,
  setSelectedCategory,
}: {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}) => {
  const categories = ["Tất cả", "Combo", "Bánh", "Trà sữa", "Đồ uống"];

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
          className={`px-4 py-2 rounded-2xl mx-2 ${selectedCategory === category ? "bg-red-500" : "bg-gray-100"}`}
        >
          <Text className={`font-medium ${selectedCategory === category ? "text-white" : "text-gray-700"}`}>
            {category}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const LikeScreen = () => {
  const navigation = useNavigation();
  const [favoriteItems, setFavoriteItems] = useState<Product[]>(initialFavoriteItems);
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");
  const [searchQuery, setSearchQuery] = useState("");
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<Product | null>(null);
  const fadeAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const filteredItems = favoriteItems.filter((item) => {
    const matchesCategory = selectedCategory === "Tất cả" || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const removeFromFavorites = (itemId: number) => {
    setFavoriteItems((prev) => prev.filter((item) => item.id !== itemId));
    setShowDeleteConfirmation(false);

    // Hiệu ứng feedback
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.5,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const confirmRemove = (item: Product) => {
    setItemToDelete(item);
    setShowDeleteConfirmation(true);
  };

  const addToCart = (item: Product) => {
    Alert.alert("Thành công", `Đã thêm ${item.title} vào giỏ hàng`);
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      Combo: "#ff6b6b",
      Bánh: "#4ecdc4",
      "Trà sữa": "#45b7d1",
      "Đồ uống": "#96ceb4",
    };
    return colors[category] || "#ffa502";
  };

  const EmptyFavorites = () => (
    <View className="items-center justify-center flex-1 px-8 mt-20">
      <View className="items-center">
        <View className="items-center justify-center w-32 h-32 mb-6 rounded-full bg-red-50">
          <Heart size={60} color="#ff6b6b" fill="#ff6b6b" />
        </View>
        <Text className="mb-3 text-2xl font-bold text-center text-gray-800">Danh sách yêu thích trống</Text>
        <Text className="mb-8 text-base leading-6 text-center text-gray-600">
          Hãy thêm những sản phẩm bạn yêu thích vào đây để xem lại sau
        </Text>
        <TouchableOpacity
          className="px-8 py-4 bg-red-500 shadow-lg rounded-2xl shadow-red-500/30"
          onPress={() => navigation.navigate("Home" as never)}
        >
          <Text className="text-lg font-semibold text-white">Khám phá sản phẩm</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <>
      <View className="flex flex-row px-8 py-4 bg-red-500 shadow-md rounded-b-3xl shadow-red-300/50">
        <View className="flex flex-row items-center justify-center w-full mt-8">
          <Text className="text-3xl font-bold tracking-wide text-white text-pretty">MIIU GARDEN</Text>
        </View>
      </View>
      <View className="">
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />

        {favoriteItems.length === 0 ? (
          <EmptyFavorites />
        ) : (
          <Animated.ScrollView
            style={{ opacity: fadeAnim }}
            contentContainerStyle={{ paddingBottom: 50, paddingTop: 20 }}
            showsVerticalScrollIndicator={false}
          >
            <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            <CategoryFilter selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />

            <View className="px-4">
              <View className="flex-row flex-wrap justify-between">
                {filteredItems.length === 0 ? (
                  <View className="items-center w-full py-10">
                    <Text className="text-lg text-center text-gray-500">
                      Không có sản phẩm bạn đang tìm hoặc bạn chưa thêm sản phẩm đó vào danh sách yêu thích!
                    </Text>
                  </View>
                ) : (
                  filteredItems.map((item) => (
                    <View
                      key={item.id}
                      className="w-[48%] mb-5 bg-white rounded-3xl shadow-lg shadow-gray-300/50 overflow-hidden"
                      style={{
                        shadowOffset: { width: 0, height: 8 },
                        shadowOpacity: 0.1,
                        shadowRadius: 16,
                        elevation: 8,
                      }}
                    >
                      {/* Product Image with Overlay */}
                      <View className="relative">
                        <Image source={item.image} className="w-full h-40" resizeMode="cover" />

                        {/* Stock Status */}
                        {!item.inStock && (
                          <View className="absolute inset-0 items-center justify-center bg-black/50">
                            <Text className="text-sm font-bold text-white">HẾT HÀNG</Text>
                          </View>
                        )}

                        {/* Category Badge */}
                        <View
                          className="absolute px-2 py-1 rounded-full top-3 left-3"
                          style={{ backgroundColor: getCategoryColor(item.category) }}
                        >
                          <Text className="text-xs font-semibold text-white">{item.category}</Text>
                        </View>

                        {/* Action Buttons */}
                        <View className="absolute space-y-2 top-3 right-3">
                          <TouchableOpacity
                            onPress={() => confirmRemove(item)}
                            className="items-center justify-center w-8 h-8 rounded-full bg-white/90"
                          >
                            <Heart size={16} color="#ff6b6b" fill="#ff6b6b" />
                          </TouchableOpacity>
                        </View>
                      </View>

                      {/* Product Info */}
                      <View className="p-3">
                        <Text className="mb-2 text-sm font-bold text-gray-800" numberOfLines={1}>
                          {item.title}
                        </Text>

                        {/* Price */}
                        <View className="flex-row items-center justify-between">
                          <View>
                            <Text className="text-base font-bold text-red-500">{item.price}</Text>
                            <View className="flex flex-row items-center justify-center gap-1.5 mt-1">
                              <Tags color={"#ff4538"} size={18} />
                              <Text className="text-gray-400 line-through ">{item.lastPrice}</Text>
                            </View>
                          </View>

                          <TouchableOpacity
                            onPress={() => addToCart(item)}
                            disabled={!item.inStock}
                            className={`w-8 h-8 rounded-full items-center justify-center ${
                              item.inStock ? "bg-red-500" : "bg-gray-300"
                            }`}
                          >
                            <Plus size={16} color="#fff" />
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  ))
                )}
              </View>
            </View>
          </Animated.ScrollView>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteConfirmation && itemToDelete && (
          <View className="absolute inset-0 items-center justify-center bg-black/50">
            <View className="p-6 mx-4 bg-white rounded-3xl w-80">
              <Text className="mb-2 text-lg font-bold text-center">Xóa khỏi yêu thích?</Text>
              <Text className="mb-6 text-center text-gray-600">
                Bạn có chắc muốn xóa `{itemToDelete.title}` khỏi danh sách yêu thích?
              </Text>
              <View className="flex-row justify-between">
                <TouchableOpacity
                  onPress={() => setShowDeleteConfirmation(false)}
                  className="flex-1 py-3 mr-2 bg-gray-100 rounded-2xl"
                >
                  <Text className="font-semibold text-center text-gray-700">Hủy</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => removeFromFavorites(itemToDelete.id)}
                  className="flex-1 py-3 ml-2 bg-red-500 rounded-2xl"
                >
                  <Text className="font-semibold text-center text-white">Xóa</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      </View>
    </>
  );
};

export default LikeScreen;
