// App-Food/src/screens/address/index.tsx

import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  ActivityIndicator,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { useAddress } from "./hook";

interface AddressScreenProps {
  goBack?: () => void;
}

const AddressScreen = ({ goBack }: AddressScreenProps) => {
  const {
    addresses,
    showAddressModal,
    setShowAddressModal,
    addressName,
    setAddressName,
    addressPhone,
    setAddressPhone,
    addressDetail,
    setAddressDetail,
    isLoading,
    openAddAddress,
    openEditAddress,
    handleSaveAddress,
    handleDeleteAddress,
    handleSetDefaultAddress,
  } = useAddress();

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={goBack}>
          <Ionicons name="arrow-back" size={28} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Địa chỉ giao hàng</Text>
        <TouchableOpacity onPress={openAddAddress}>
          <Ionicons name="add" size={32} color="#ff5765" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {isLoading && addresses.length === 0 ? (
          <View style={styles.emptyContainer}>
            <ActivityIndicator size="large" color="#ff5765" />
            <Text style={styles.loadingText}>Đang tải...</Text>
          </View>
        ) : addresses.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="location-outline" size={80} color="#ccc" />
            <Text style={styles.emptyText}>Chưa có địa chỉ nào</Text>
            <Text style={styles.emptySubText}>Thêm địa chỉ để giao hàng nhanh hơn</Text>
            <TouchableOpacity style={styles.addFirstBtn} onPress={openAddAddress}>
              <Text style={styles.addFirstBtnText}>Thêm địa chỉ đầu tiên</Text>
            </TouchableOpacity>
          </View>
        ) : (
          addresses.map((address) => (
            <View key={address.dia_chi_id} style={styles.addressCard}>
              <View style={styles.addressCardHeader}>
                <View style={styles.addressNameRow}>
                  <Text style={styles.addressName}>{address.ten_nguoi_nhan}</Text>
                  {address.mac_dinh && (
                    <View style={styles.defaultBadge}>
                      <Text style={styles.defaultText}>Mặc định</Text>
                    </View>
                  )}
                </View>
                <TouchableOpacity onPress={() => handleDeleteAddress(address.dia_chi_id!)}>
                  <Ionicons name="trash-outline" size={22} color="#ff5765" />
                </TouchableOpacity>
              </View>

              <View style={styles.addressInfoRow}>
                <Ionicons name="call-outline" size={18} color="#666" />
                <Text style={styles.addressPhone}>{address.sdt}</Text>
              </View>

              <View style={styles.addressInfoRow}>
                <Ionicons name="location-outline" size={18} color="#666" />
                <Text style={styles.addressDetail}>{address.dia_chi}</Text>
              </View>

              <View style={styles.addressActions}>
                <TouchableOpacity
                  style={styles.editAddressBtn}
                  onPress={() => openEditAddress(address)}
                >
                  <Ionicons name="create-outline" size={18} color="#ff5765" />
                  <Text style={styles.editAddressText}>Chỉnh sửa</Text>
                </TouchableOpacity>

                {!address.mac_dinh && (
                  <TouchableOpacity
                    style={styles.setDefaultBtn}
                    onPress={() => handleSetDefaultAddress(address.dia_chi_id!)}
                  >
                    <Ionicons name="checkmark-circle-outline" size={18} color="#fff" />
                    <Text style={styles.setDefaultText}>Đặt làm mặc định</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))
        )}
      </ScrollView>

      {/* MODAL THÊM/SỬA ĐỊA CHỈ */}
      <Modal visible={showAddressModal} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowAddressModal(false)} disabled={isLoading}>
              <Ionicons name="close" size={28} color="#333" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>
              {addressName ? "Sửa địa chỉ" : "Thêm địa chỉ mới"}
            </Text>
            <View style={{ width: 28 }} />
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Tên người nhận *</Text>
              <TextInput
                style={styles.input}
                value={addressName}
                onChangeText={setAddressName}
                placeholder="Nhập họ tên"
                editable={!isLoading}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Số điện thoại *</Text>
              <TextInput
                style={styles.input}
                value={addressPhone}
                onChangeText={setAddressPhone}
                placeholder="Nhập số điện thoại"
                keyboardType="phone-pad"
                maxLength={10}
                editable={!isLoading}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Địa chỉ chi tiết *</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={addressDetail}
                onChangeText={setAddressDetail}
                placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành phố"
                multiline
                numberOfLines={4}
                editable={!isLoading}
              />
              <Text style={styles.hint}>Ví dụ: 123 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP.HCM</Text>
            </View>

            <TouchableOpacity 
              style={[styles.saveBtn, isLoading && styles.saveBtnDisabled]} 
              onPress={handleSaveAddress}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.saveBtnText}>Lưu địa chỉ</Text>
              )}
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

export default AddressScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingTop: 50, paddingBottom: 15, backgroundColor: "#fff", borderBottomWidth: 1, borderBottomColor: "#f0f0f0" },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#333" },
  content: { flex: 1, padding: 15 },
  emptyContainer: { flex: 1, alignItems: "center", justifyContent: "center", paddingVertical: 100 },
  emptyText: { fontSize: 18, fontWeight: "600", color: "#666", marginTop: 20, marginBottom: 8 },
  emptySubText: { fontSize: 14, color: "#999", marginBottom: 30 },
  loadingText: { fontSize: 16, color: "#666", marginTop: 10 },
  addFirstBtn: { backgroundColor: "#ff5765", paddingVertical: 14, paddingHorizontal: 30, borderRadius: 25 },
  addFirstBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  addressCard: { backgroundColor: "#fff", borderRadius: 15, padding: 18, marginBottom: 15, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  addressCardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  addressNameRow: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1 },
  addressName: { fontSize: 17, fontWeight: "700", color: "#333" },
  defaultBadge: { backgroundColor: "#ff5765", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  defaultText: { color: "#fff", fontSize: 11, fontWeight: "700" },
  addressInfoRow: { flexDirection: "row", alignItems: "flex-start", marginBottom: 8, gap: 8 },
  addressPhone: { fontSize: 15, color: "#666", flex: 1 },
  addressDetail: { fontSize: 15, color: "#333", flex: 1, lineHeight: 22 },
  addressActions: { flexDirection: "row", gap: 10, marginTop: 15, paddingTop: 15, borderTopWidth: 1, borderTopColor: "#f0f0f0" },
  editAddressBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5, borderWidth: 1.5, borderColor: "#ff5765", paddingVertical: 10, borderRadius: 10 },
  editAddressText: { color: "#ff5765", fontSize: 15, fontWeight: "600" },
  setDefaultBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5, backgroundColor: "#ff5765", paddingVertical: 10, borderRadius: 10 },
  setDefaultText: { color: "#fff", fontSize: 15, fontWeight: "600" },
  modalContainer: { flex: 1, backgroundColor: "#fff" },
  modalHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingTop: 50, paddingBottom: 15, borderBottomWidth: 1, borderBottomColor: "#f0f0f0" },
  modalTitle: { fontSize: 18, fontWeight: "700", color: "#333" },
  modalContent: { flex: 1, padding: 20 },
  inputGroup: { marginBottom: 25 },
  label: { fontSize: 15, color: "#333", marginBottom: 10, fontWeight: "600" },
  input: { borderWidth: 1.5, borderColor: "#ff5765", borderRadius: 10, padding: 15, fontSize: 16, backgroundColor: "#fff", color: "#333" },
  textArea: { height: 120, textAlignVertical: "top" },
  hint: { fontSize: 13, color: "#999", marginTop: 8, fontStyle: "italic" },
  saveBtn: { backgroundColor: "#ff5765", paddingVertical: 16, borderRadius: 30, alignItems: "center", marginTop: 20, shadowColor: "#ff5765", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
  saveBtnText: { color: "#fff", fontSize: 17, fontWeight: "700" },
  saveBtnDisabled: { backgroundColor: "#ffb3b8" },
});