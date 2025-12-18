import { useRouter } from "expo-router";
import { Plus, ShoppingCart, Tags } from "lucide-react-native";
import React, { useEffect, useRef, useState } from "react";
import { Alert, Dimensions, Image, Linking, Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useCart } from "../../contexts/CartContext";
import { formatPrice } from "../../utils/formatHelper";
import UserSession from "../../utils/userSession";
import { addToCart, getHomeProducts } from "./hook";

const { width: screenWidth } = Dimensions.get("window");

const banners = [
  { id: 1, title: "Best Seller", image: require("../../../assets/images/banner5.png") },
  { id: 2, title: "Cửa hàng", image: require("../../../assets/images/banner7.png") },
  { id: 3, title: "Đặt hàng", image: require("../../../assets/images/banner4.png") },
  { id: 4, title: "Khuyến mãi", image: require("../../../assets/images/banner6.png") },
];

const images = [
  require("../../../assets/images/slide1.png"),
  require("../../../assets/images/slide2.png"),
  require("../../../assets/images/slide3.png"),
  require("../../../assets/images/slide4.png"),
];

const news = [
  {
    id: 1,
    title: "MIIU GARDEN KHAI TRƯƠNG CỬA HÀNG MỚI TẠI QUẬN 1",
    image: require("../../../assets/images/news1.webp"),
    URL: "https://vnexpress.net/chien-luoc-ban-dia-hoa-do-an-nhanh-lay-long-nguoi-tieu-dung-viet-4894920.html",
  },
  {
    id: 2,
    title: "THƯƠNG HIỆU TRÀ SỮA MIIU GARDEN VÀ HÀNH TRÌNH PHÁT TRIỂN BỀN VỮNG",
    image: require("../../../assets/images/news2.webp"),
    URL: "https://vnexpress.net/burger-zero-meat-burger-patty-thuan-rau-cu-cua-lotteria-4917764.html",
  },
  {
    id: 3,
    title: "MIIU GARDEN RA MẮT DÒNG SẢN PHẨM MỚI VỚI HƯƠNG VỊ ĐẶC TRƯNG",
    image: require("../../../assets/images/news4.webp"),
    URL: "https://vnexpress.net/lotteria-ra-mat-san-pham-ramen-burger-4873625.html",
  },
  {
    id: 4,
    title: "CHƯƠNG TRÌNH KHUYẾN MÃI ĐẶC BIỆT MỪNG NGÀY LỄ 30/4 - 1/5",
    image: require("../../../assets/images/news3.webp"),
    URL: "https://vnexpress.net/chuoi-lotteria-ra-mat-banh-burger-phien-ban-moi-4554515.html",
  },
];

const HomeScreen = () => {
  const router = useRouter();
  const scrollRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const { cartCount, setCartCount } = useCart();

  const handleCartPress = async () => {
    const user_id = await UserSession.getUserId();
    if (!user_id) {
      Alert.alert("Thông báo", "Vui lòng đăng nhập để xem được giỏ hàng");
    } else {
      router.push(`/cart`);
    }
  };

  const handlePressItem = async (item_id: number) => {
    const user_id = await UserSession.getUserId();
    if (!user_id) {
      Alert.alert("Thông báo", "vui lòng đăng nhập để xem được thông tin chi tiết sản phẩm");
    } else {
      router.push(`/items/${item_id}`);
    }
  };

  const handleAddToCart = async (productId: number) => {
    const success = await addToCart(productId, 1);
    if (success) {
      setCartCount((prev) => prev + 1);
    }
  };
  const handlePressBanner = (id: number) => {
    if (id === 1) {
      // Best Seller
      router.push({
        pathname: "/(tabs)/order",
        params: {
          categoryId: "4",
          title: "Best Seller",
        },
      });
    }
    if (id === 2) {
      router.push(`/about/AboutScreen`);
    }
    if (id === 3) {
      router.push(`/(tabs)/order`);
    }

    if (id === 4) {
      router.push({
        pathname: "/(tabs)/order",
        params: {
          categoryId: "5",
          title: "Khuyến mãi",
        },
      });
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      let nextIndex = currentIndex + 1;
      if (nextIndex >= images.length) {
        nextIndex = 0;
      }
      setCurrentIndex(nextIndex);

      scrollRef.current?.scrollTo({
        x: nextIndex * screenWidth,
        animated: true,
      });
    }, 3000);

    return () => clearInterval(timer);
  }, [currentIndex]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getHomeProducts();
        console.log("Products data:", data);
        setProducts(data);
      } catch (error) {
        console.log("Không load được sản phẩm");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      {/* Header */}
      <View className="flex flex-row px-6 py-4 bg-red-500 shadow-lg rounded-b-3xl shadow-red-500/40">
        <View className="flex flex-row items-center justify-between w-full mt-8">
          <Text className="text-3xl font-bold tracking-wide text-white">MIIU GARDEN</Text>
          <View className="relative">
            <TouchableOpacity onPress={handleCartPress}>
              <ShoppingCart size={28} color="#fff" />
            </TouchableOpacity>

            {cartCount > 0 && (
              <View className="absolute items-center justify-center w-5 h-5 bg-white rounded-full -top-2 -right-2">
                <Text className="text-xs font-bold text-red-500">{cartCount}</Text>
              </View>
            )}
          </View>
        </View>
      </View>

      {/* ScrollView chính */}
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 20,
          paddingBottom: 65,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Slide Image với indicator cải tiến */}
        <View className="mb-8 overflow-hidden shadow-2xl rounded-3xl shadow-red-200/60">
          <ScrollView
            ref={scrollRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            scrollEventThrottle={16}
          >
            {images.map((img, idx) => (
              <Image
                key={idx}
                source={img}
                style={{
                  width: screenWidth - 32,
                  height: 200,
                }}
                resizeMode="cover"
              />
            ))}
          </ScrollView>

          {/* Indicator dots cải tiến */}
          <View className="absolute left-0 right-0 flex-row justify-center bottom-4">
            {images.map((_, idx) => (
              <View
                key={idx}
                className={`h-2 mx-1 rounded-full ${
                  idx === currentIndex ? "w-6 bg-white" : "w-2 bg-white/60"
                } transition-all duration-300`}
              />
            ))}
          </View>
        </View>

        {/* Grid banners cải tiến */}
        <View className="mb-2">
          <Text className="mb-1 text-2xl font-bold text-gray-800">CÁC CHỨC NĂNG KHÁC</Text>
        </View>

        <View className="flex flex-row flex-wrap justify-between mb-6">
          {banners.map((item) => (
            <Pressable
              onPress={() => {
                handlePressBanner(item.id);
              }}
              key={item.id}
              className="w-[48%] mb-4 active:scale-95 transition-all"
            >
              <View className="flex flex-col items-center justify-center py-6 overflow-hidden  border-red-300 border-2 shadow-lg bg-[#ffebe0] rounded-3xl shadow-red-200/50">
                <Image source={item.image} className="w-[100px] h-[110px]" resizeMode="contain" />
                <Text className="px-2 mt-3 text-xl font-bold text-center text-red-500">{item.title}</Text>
              </View>
            </Pressable>
          ))}
        </View>

        {/* Special offers section cải tiến */}
        <View className="mb-2">
          <View className="flex flex-row items-center justify-between mb-3">
            <View>
              <Text className="text-2xl font-bold text-gray-800">ƯU ĐÃI ĐẶC BIỆT</Text>
            </View>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mb-6"
            contentContainerStyle={{ paddingHorizontal: 4 }}
          >
            {products.map((item) => (
              <Pressable
                onPress={() => {
                  handlePressItem(item.id);
                }}
                key={item.id}
                className="mx-2 transition-all bg-white shadow-xl rounded-3xl shadow-gray-300/50 active:scale-95"
                style={{
                  width: 180,
                  shadowOffset: { width: 0, height: 8 },
                  shadowOpacity: 0.1,
                  shadowRadius: 16,
                  elevation: 8,
                }}
              >
                <Image source={item.anh_url} className="w-full h-40 rounded-t-3xl" resizeMode="cover" />
                <View className="p-4">
                  <Text
                    className="font-bold text-gray-800 text-[15px] mb-3"
                    numberOfLines={2}
                    style={{ lineHeight: 20 }}
                  >
                    {item.ten}
                  </Text>
                  <View className="flex flex-row items-center justify-between">
                    <View className="flex-1">
                      <Text className="text-lg font-bold text-red-500">{formatPrice(item.gia_sau_giam)}</Text>
                      <View className="flex flex-row items-center mt-1">
                        <Tags color={"#ff4538"} size={16} />
                        <Text className="ml-1 text-sm text-gray-400 line-through">{formatPrice(item.gia_goc)}</Text>
                      </View>
                    </View>
                    <Pressable
                      onPress={() => {
                        handleAddToCart(item.id);
                      }}
                      className="items-center justify-center w-10 h-10 bg-red-400 shadow-lg rounded-xl shadow-red-400/40 active:scale-90"
                      style={{
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.3,
                        shadowRadius: 8,
                      }}
                    >
                      <Plus size={20} color={"#fff"} />
                    </Pressable>
                  </View>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Tin tức cải tiến */}
        <View className="mb-2">
          <View className="flex flex-row items-center justify-between mb-3">
            <View>
              <Text className="text-2xl font-bold text-gray-800">TIN TỨC</Text>
            </View>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mb-4"
            contentContainerStyle={{ paddingHorizontal: 4 }}
          >
            {news.map((item) => (
              <Pressable
                key={item.id}
                onPress={() => Linking.openURL(item.URL)}
                className="mx-2 overflow-hidden transition-all bg-white shadow-lg rounded-3xl shadow-gray-300/50 active:scale-95"
                style={{
                  width: 180,
                  shadowOffset: { width: 0, height: 6 },
                  shadowOpacity: 0.1,
                  shadowRadius: 12,
                  elevation: 6,
                }}
              >
                <Image source={item.image} className="w-full h-32" resizeMode="cover" />
                <View className="p-4">
                  <Text className="text-[14px] font-semibold text-gray-800 leading-5" numberOfLines={3}>
                    {item.title}
                  </Text>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </>
  );
};

export default HomeScreen;
