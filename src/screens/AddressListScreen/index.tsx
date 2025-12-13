// ============================================
// ADDRESS LIST SCREEN - NO DEFAULT COLUMN
// File: src/screens/AddressListScreen/index.tsx
// ============================================

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'http://192.168.1.101:5000/api';

interface Address {
  id: number;
  ten_nhan: string;
  so_dien_thoai: string;
  dia_chi_chi_tiet: string;
  phuong_xa: string;
  quan_huyen: string;
  thanh_pho: string;
}

const AddressListScreen: React.FC = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  
  const fromCheckout = params.fromCheckout === 'true';
  const [nguoiDungId, setNguoiDungId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [addresses, setAddresses] = useState<Address[]>([]);

  useEffect(() => {
    initializeAndFetch();
  }, []);

  const initializeAndFetch = async () => {
    try {
      const storedUserId = await AsyncStorage.getItem('nguoi_dung_id');
      const userId = storedUserId ? parseInt(storedUserId) : null;
      
      if (userId) {
        setNguoiDungId(userId);
        await fetchAddresses(userId);
      }
    } catch (error) {
      console.error('❌ Lỗi khi khởi tạo:', error);
      setLoading(false);
    }
  };

  const fetchAddresses = async (userId: number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/address/${userId}`);
      const data = await response.json();
      
      console.log('📍 Address data:', data);
      
      if (data.success) {
        setAddresses(data.data || []);
      } else {
        setAddresses([]);
      }
    } catch (error) {
      console.error('❌ Lỗi khi tải địa chỉ:', error);
      Alert.alert('Lỗi', 'Không thể tải danh sách địa chỉ');
    } finally {
      setLoading(false);
    }
  };

  // Chọn địa chỉ và quay về checkout
  const handleSelectAddress = (address: Address) => {
    if (fromCheckout) {
      router.push({
        pathname: '/(tabs)/order',
        params: {
          nguoiDungId: nguoiDungId?.toString(),
          selectedAddress: JSON.stringify(address),
        },
      });
    }
  };

  // Xóa địa chỉ
  const handleDeleteAddress = (addressId: number) => {
    Alert.alert(
      'Xác nhận xóa',
      'Bạn có chắc chắn muốn xóa địa chỉ này?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            try {
              const response = await fetch(`${API_BASE_URL}/address/${addressId}`, {
                method: 'DELETE',
              });

              const data = await response.json();

              if (data.success) {
                Alert.alert('Thành công', 'Đã xóa địa chỉ');
                if (nguoiDungId) {
                  await fetchAddresses(nguoiDungId);
                }
              } else {
                Alert.alert('Lỗi', data.message || 'Không thể xóa địa chỉ');
              }
            } catch (error) {
              console.error('❌ Lỗi khi xóa:', error);
              Alert.alert('Lỗi', 'Không thể xóa địa chỉ');
            }
          },
        },
      ]
    );
  };

  // Chỉnh sửa địa chỉ
  const handleEditAddress = (address: Address) => {
    router.push({
      pathname: '/(tabs)/address',
      params: {
        addressId: address.id.toString(),
        fromCheckout: fromCheckout ? 'true' : 'false',
      },
    });
  };

  // Thêm địa chỉ mới
  const handleAddNewAddress = () => {
    router.push({
      pathname: '/(tabs)/addaddress',
      params: {
        nguoiDungId: nguoiDungId?.toString(),
        fromCheckout: fromCheckout ? 'true' : 'false',
      },
    });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B6B" />
        <Text style={styles.loadingText}>Đang tải...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {fromCheckout ? 'Chọn địa chỉ giao hàng' : 'Địa chỉ của tôi'}
        </Text>
        <TouchableOpacity onPress={handleAddNewAddress}>
          <Ionicons name="add" size={28} color="#FF6B6B" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {addresses.length > 0 ? (
          addresses.map((address) => (
            <TouchableOpacity
              key={address.id}
              style={[
                styles.addressCard,
                fromCheckout && styles.addressCardClickable,
              ]}
              onPress={() => fromCheckout && handleSelectAddress(address)}
              activeOpacity={fromCheckout ? 0.7 : 1}
            >
              {/* Header của card */}
              <View style={styles.cardHeader}>
                <Text style={styles.addressName}>{address.ten_nhan}</Text>
                {!fromCheckout && (
                  <View style={styles.actionButtons}>
                    <TouchableOpacity
                      style={styles.iconButton}
                      onPress={() => handleEditAddress(address)}
                    >
                      <Ionicons name="create-outline" size={20} color="#666" />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.iconButton}
                      onPress={() => handleDeleteAddress(address.id)}
                    >
                      <Ionicons name="trash-outline" size={20} color="#FF6B6B" />
                    </TouchableOpacity>
                  </View>
                )}
              </View>

              {/* Thông tin địa chỉ */}
              <View style={styles.cardBody}>
                <View style={styles.infoRow}>
                  <Ionicons name="call-outline" size={16} color="#666" />
                  <Text style={styles.infoText}>{address.so_dien_thoai}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Ionicons name="location-outline" size={16} color="#666" />
                  <Text style={styles.infoText}>
                    {[
                      address.dia_chi_chi_tiet,
                      address.phuong_xa,
                      address.quan_huyen,
                      address.thanh_pho,
                    ]
                      .filter(Boolean)
                      .join(', ')}
                  </Text>
                </View>
              </View>

              {/* Nút chọn khi từ checkout */}
              {fromCheckout && (
                <View style={styles.selectSection}>
                  <Text style={styles.selectText}>Chọn địa chỉ này</Text>
                  <Ionicons name="chevron-forward" size={20} color="#FF6B6B" />
                </View>
              )}
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons name="location-outline" size={64} color="#CCC" />
            <Text style={styles.emptyText}>Chưa có địa chỉ nào</Text>
            <TouchableOpacity style={styles.addButton} onPress={handleAddNewAddress}>
              <Text style={styles.addButtonText}>Thêm địa chỉ mới</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={{ height: 20 }} />
      </ScrollView>

      {/* Footer */}
      {addresses.length > 0 && !fromCheckout && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.footerButton} onPress={handleAddNewAddress}>
            <Ionicons name="add-circle" size={20} color="#FFF" />
            <Text style={styles.footerButtonText}>Thêm địa chỉ mới</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 10, fontSize: 14, color: '#666' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  headerTitle: { 
    fontSize: 18, 
    fontWeight: '600', 
    color: '#000', 
    flex: 1, 
    textAlign: 'center', 
    marginLeft: -28 
  },
  content: { flex: 1 },
  addressCard: {
    backgroundColor: '#FFF',
    marginTop: 10,
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  addressCardClickable: {
    borderWidth: 2,
    borderColor: '#FFB8C1',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  addressName: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#000',
    flex: 1,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    padding: 4,
  },
  cardBody: { gap: 8, marginBottom: 12 },
  infoRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  infoText: { flex: 1, fontSize: 14, color: '#666', lineHeight: 20 },
  selectSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    gap: 4,
  },
  selectText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FF6B6B',
  },
  emptyContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    paddingVertical: 80 
  },
  emptyText: { fontSize: 16, color: '#999', marginTop: 16, marginBottom: 24 },
  addButton: { 
    paddingVertical: 12, 
    paddingHorizontal: 24, 
    borderRadius: 8, 
    backgroundColor: '#FF6B6B' 
  },
  addButtonText: { fontSize: 15, fontWeight: '600', color: '#FFF' },
  footer: { 
    backgroundColor: '#FFF', 
    padding: 16, 
    borderTopWidth: 1, 
    borderTopColor: '#E5E5E5' 
  },
  footerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: '#FF6B6B',
  },
  footerButtonText: { fontSize: 16, fontWeight: '600', color: '#FFF' },
});

export default AddressListScreen;