// App-Food/src/screens/account/index.tsx

import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { useAccount } from "./hook";

interface AccountScreenProps {
  goLogin?: () => void;
  goRegister?: () => void;
  goAddress?: () => void;
}

const AccountScreen = ({ goLogin, goRegister, goAddress }: AccountScreenProps) => {
  const {
    user,
    showEditModal,
    setShowEditModal,
    showPasswordModal,
    setShowPasswordModal,
    editFullName,
    setEditFullName,
    editPhone,
    setEditPhone,
    editEmail,
    setEditEmail,
    oldPassword,
    setOldPassword,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    isLoadingUpdate,
    isLoadingPassword,
    handleLogout,
    handleSaveProfile,
    handleDeleteAccount,
    handleChangePassword,
    handleGoAddress,
  } = useAccount(goAddress);

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>LOTTERIA</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* CHƯA ĐĂNG NHẬP */}
        {!user && (
          <View style={styles.notLoginBox}>
            <View style={styles.headerRow}>
              <Text style={styles.title}>My FAVORITE</Text>
              <View style={styles.languageSwitch}>
                <Text style={styles.langActive}>VI</Text>
                <Text style={styles.langDivider}> / </Text>
                <Text style={styles.langInactive}>EN</Text>
              </View>
            </View>

            <Text style={styles.desc}>
              Hãy tạo tài khoản Lotteria để tận hưởng ưu đãi mua hàng dành riêng cho bạn
            </Text>

            <View style={styles.btnRow}>
              <TouchableOpacity style={styles.authBtn} onPress={goLogin}>
                <Text style={styles.btnText}>Đăng nhập</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.authBtn} onPress={goRegister}>
                <Text style={styles.btnText}>Đăng ký</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* ĐÃ ĐĂNG NHẬP */}
        {user && (
          <View style={styles.profileSection}>
            <View style={styles.headerRow}>
              <Text style={styles.title}>My FAVORITE</Text>
              <View style={styles.languageSwitch}>
                <Text style={styles.langActive}>VI</Text>
                <Text style={styles.langDivider}> / </Text>
                <Text style={styles.langInactive}>EN</Text>
              </View>
            </View>

            {/* BANNER CARD */}
            <View style={styles.bannerCard}>
              <View style={styles.bannerContent}>
                <Text style={styles.bannerName}>{user.full_name}</Text>
                <Image
                  source={{ uri: "https://cdn-icons-png.flaticon.com/512/3588/3588592.png" }}
                  style={styles.bannerImage}
                />
              </View>
            </View>

            {/* THÔNG TIN TÀI KHOẢN */}
            <View style={styles.infoSection}>
              <View style={styles.infoHeader}>
                <Text style={styles.infoTitle}>Thông tin tài khoản</Text>
                <TouchableOpacity onPress={() => setShowPasswordModal(true)}>
                  <Text style={styles.changePasswordLink}>Đổi mật khẩu</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity 
                style={styles.infoCard}
                activeOpacity={0.7}
                onPress={() => setShowEditModal(true)}
              >
                <View style={styles.infoRow}>
                  <Ionicons name="person-outline" size={22} color="#ff5765" />
                  <Text style={styles.infoLabel}>Họ tên:</Text>
                  <Text style={styles.infoValue}>{user.full_name}</Text>
                </View>


                <View style={styles.infoRow}>
                  <Ionicons name="call-outline" size={22} color="#ff5765" />
                  <Text style={styles.infoLabel}>SĐT:</Text>
                  <Text style={styles.infoValue}>{user.phone}</Text>
                </View>

                <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
                  <Ionicons name="mail-outline" size={22} color="#ff5765" />
                  <Text style={styles.infoLabel}>Email:</Text>
                  <Text style={styles.infoValue}>{user.email}</Text>
                </View>

                <Image
                  source={{ uri: "https://cdn-icons-png.flaticon.com/512/616/616554.png" }}
                  style={styles.dogImage}
                />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* MENU */}
        <View style={styles.menuBox}>
          <MenuItem 
            icon="logo-facebook" 
            title="Tài khoản mạng xã hội" 
            onPress={() => Alert.alert("Thông báo", "Tính năng đang phát triển")}
          />
          <MenuItem 
            icon="location" 
            title="Địa chỉ giao hàng" 
            onPress={handleGoAddress}
          />
          <MenuItem 
            icon="document-text" 
            title="Lịch sử đơn hàng" 
            onPress={() => Alert.alert("Thông báo", "Tính năng đang phát triển")}
          />
          <MenuItem 
            icon="pricetag" 
            title="Coupon của tôi" 
            onPress={() => Alert.alert("Thông báo", "Tính năng đang phát triển")}
          />
          <MenuItem 
            icon="heart" 
            title="Món yêu thích" 
            onPress={() => Alert.alert("Thông báo", "Tính năng đang phát triển")}
          />
          <MenuItem 
            icon="help-circle" 
            title="Hỗ trợ" 
            onPress={() => Alert.alert("Thông báo", "Tính năng đang phát triển")}
          />
          <MenuItem 
            icon="chatbubbles" 
            title="Ý kiến khách hàng" 
            onPress={() => Alert.alert("Thông báo", "Tính năng đang phát triển")}
          />
        </View>

        {/* FOOTER */}
        <View style={styles.footerInfo}>
          <Text style={styles.footerText}>Mọi thắc mắc vui lòng liên hệ qua CSKH:</Text>
          <Text style={styles.footerText}>Hotline: <Text style={styles.hotline}>19006778</Text></Text>
          <Text style={styles.footerText}>Email: <Text style={styles.email}>CSKH@lotteria.vn</Text></Text>

          <View style={styles.socialRow}>
            <Text style={styles.followText}>Follow with Lotteria Vietnam</Text>
            <Ionicons name="logo-facebook" size={28} color="#3b5998" style={styles.socialIcon} />
            <Ionicons name="logo-instagram" size={28} color="#E4405F" style={styles.socialIcon} />
          </View>
        </View>

        {user && (
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Đăng xuất</Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      {/* MODAL CHỈNH SỬA THÔNG TIN */}
      <Modal visible={showEditModal} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowEditModal(false)} disabled={isLoadingUpdate}>
              <Ionicons name="arrow-back" size={28} color="#333" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Tài khoản</Text>
            <View style={{ width: 28 }} />
          </View>

          <ScrollView style={styles.modalContent}>
            <Text style={styles.sectionTitle}>Thông tin tài khoản của bạn</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Họ và tên *</Text>
              <TextInput
                style={styles.input}
                value={editFullName}
                onChangeText={setEditFullName}
                placeholder="Nhập họ và tên"
                editable={!isLoadingUpdate}
              />
              <Text style={styles.hint}>Cần nhập từ 2 kí tự chữ, tối đa 30 kí tự chữ</Text>
            </View>


            <View style={styles.inputGroup}>
              <Text style={styles.label}>Số điện thoại *</Text>
              <TextInput
                style={styles.input}
                value={editPhone}
                onChangeText={setEditPhone}
                placeholder="Nhập số điện thoại"
                keyboardType="phone-pad"
                maxLength={10}
                editable={!isLoadingUpdate}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email *</Text>
              <TextInput
                style={styles.input}
                value={editEmail}
                onChangeText={setEditEmail}
                placeholder="Nhập email"
                keyboardType="email-address"
                autoCapitalize="none"
                editable={!isLoadingUpdate}
              />
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity 
                style={styles.deleteBtn} 
                onPress={handleDeleteAccount}
                disabled={isLoadingUpdate}
              >
                <Text style={styles.deleteBtnText}>Xóa tài khoản</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.saveBtn, isLoadingUpdate && styles.saveBtnDisabled]} 
                onPress={handleSaveProfile}
                disabled={isLoadingUpdate}
              >
                {isLoadingUpdate ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.saveBtnText}>Cập nhật</Text>
                )}
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </Modal>

      {/* MODAL ĐỔI MẬT KHẨU */}
      <Modal visible={showPasswordModal} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowPasswordModal(false)} disabled={isLoadingPassword}>
              <Ionicons name="arrow-back" size={28} color="#333" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Đổi mật khẩu</Text>
            <View style={{ width: 28 }} />
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Mật khẩu cũ</Text>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.input}
                  value={oldPassword}
                  onChangeText={setOldPassword}
                  placeholder="Vui lòng nhập"
                  secureTextEntry
                  editable={!isLoadingPassword}
                />
                <Ionicons name="eye-off-outline" size={24} color="#999" style={styles.eyeIcon} />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Mật khẩu mới</Text>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.input}
                  value={newPassword}
                  onChangeText={setNewPassword}
                  placeholder="Vui lòng nhập"
                  secureTextEntry
                  editable={!isLoadingPassword}
                />
                <Ionicons name="eye-off-outline" size={24} color="#999" style={styles.eyeIcon} />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nhập lại mật khẩu</Text>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.input}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="Vui lòng nhập"
                  secureTextEntry
                  editable={!isLoadingPassword}
                />
                <Ionicons name="eye-off-outline" size={24} color="#999" style={styles.eyeIcon} />
              </View>
            </View>

            <TouchableOpacity 
              style={[styles.updatePasswordBtn, isLoadingPassword && styles.updatePasswordBtnDisabled]} 
              onPress={handleChangePassword}
              disabled={isLoadingPassword}
            >
              {isLoadingPassword ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.updatePasswordText}>Cập nhật</Text>
              )}
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

const MenuItem = ({ icon, title, onPress }: any) => {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuLeft}>
        <Ionicons name={icon} size={26} color="#1a1a1a" />
        <Text style={styles.menuText}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={22} color="#666" />
    </TouchableOpacity>
  );
};

export default AccountScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8e8e8" },
  header: { backgroundColor: "#ff5765", paddingVertical: 20, paddingTop: 50, alignItems: "center" },
  headerTitle: { fontSize: 35, fontWeight: "800", color: "#fff", letterSpacing: 2 },
  notLoginBox: { backgroundColor: "#fff", padding: 25, marginTop: 0 },
  profileSection: { backgroundColor: "#fff", padding: 20, paddingTop: 25 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%", marginBottom: 20 },
  title: { fontSize: 28, fontWeight: "700", color: "#ff5765" },
  languageSwitch: { flexDirection: "row" },
  langActive: { color: "#ff5765", fontWeight: "700", fontSize: 18 },
  langDivider: { color: "#333", fontSize: 18 },
  langInactive: { color: "#333", fontSize: 18 },
  desc: { textAlign: "center", color: "#333", marginBottom: 25, fontSize: 15, lineHeight: 22 },
  btnRow: { flexDirection: "row", gap: 15, width: "100%" },
  authBtn: { flex: 1, backgroundColor: "#ff5765", paddingVertical: 16, borderRadius: 30, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 17 },
  bannerCard: { backgroundColor: "#ff5765", borderRadius: 15, padding: 20, marginBottom: 20 },
  bannerContent: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  bannerName: { fontSize: 22, fontWeight: "700", color: "#fff" },
  bannerImage: { width: 80, height: 80, resizeMode: "contain" },
  infoSection: { marginBottom: 10 },
  infoHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 15 },
  infoTitle: { fontSize: 18, fontWeight: "700", color: "#333" },
  changePasswordLink: { fontSize: 15, fontWeight: "600", color: "#ff5765" },
  infoCard: { backgroundColor: "#fff", borderRadius: 15, padding: 15, borderWidth: 1, borderColor: "#e0e0e0", position: "relative" },
  infoRow: { flexDirection: "row", alignItems: "center", paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: "#f5f5f5" },
  infoLabel: { fontSize: 15, color: "#666", marginLeft: 12, width: 90 },
  infoValue: { fontSize: 15, color: "#333", flex: 1, fontWeight: "500" },
  dogImage: { position: "absolute", bottom: 10, right: 10, width: 100, height: 100, resizeMode: "contain", opacity: 0.8 },
  menuBox: { backgroundColor: "#f5d9d9", marginTop: 15 },
  menuItem: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 18, paddingHorizontal: 20, backgroundColor: "#f5d9d9", borderBottomWidth: 1, borderBottomColor: "#fff" },
  menuLeft: { flexDirection: "row", alignItems: "center", flex: 1, gap: 15 },
  menuText: { fontSize: 16, color: "#1a1a1a", fontWeight: "500" },
  footerInfo: { backgroundColor: "#f5d9d9", padding: 20, paddingTop: 25 },
  footerText: { color: "#333", fontSize: 14, marginBottom: 5 },
  hotline: { color: "#ff5765", fontWeight: "700" },
  email: { color: "#ff5765", fontWeight: "700" },
  socialRow: { flexDirection: "row", alignItems: "center", marginTop: 15 },
  followText: { fontSize: 14, color: "#333", marginRight: 10 },
  socialIcon: { marginLeft: 10 },
  logoutBtn: { backgroundColor: "#ff5765", marginHorizontal: 20, marginVertical: 20, paddingVertical: 15, borderRadius: 30 },
  logoutText: { color: "#fff", textAlign: "center", fontWeight: "700", fontSize: 17 },
  modalContainer: { flex: 1, backgroundColor: "#fff" },
  modalHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingTop: 50, paddingBottom: 15, borderBottomWidth: 1, borderBottomColor: "#f0f0f0" },
  modalTitle: { fontSize: 18, fontWeight: "600", color: "#333" },
  modalContent: { flex: 1, padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#333", marginBottom: 25 },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 15, color: "#333", marginBottom: 10, fontWeight: "500" },
  input: { borderWidth: 1.5, borderColor: "#ff5765", borderRadius: 8, padding: 15, fontSize: 16, backgroundColor: "#fff", color: "#333" },
  hint: { fontSize: 12, color: "#999", marginTop: 5 },
  passwordContainer: { position: "relative" },
  eyeIcon: { position: "absolute", right: 15, top: 15 },
  buttonRow: { flexDirection: "row", gap: 15, marginTop: 30 },
  deleteBtn: { flex: 1, borderWidth: 2, borderColor: "#ff5765", paddingVertical: 16, borderRadius: 30, alignItems: "center" },
  deleteBtnText: { color: "#ff5765", fontSize: 17, fontWeight: "700" },
  saveBtn: { flex: 1, backgroundColor: "#ff5765", paddingVertical: 16, borderRadius: 30, alignItems: "center" },
  saveBtnText: { color: "#fff", fontSize: 17, fontWeight: "700" },
  saveBtnDisabled: { backgroundColor: "#ffb3b8" },
  updatePasswordBtn: { backgroundColor: "#ff5765", paddingVertical: 16, borderRadius: 30, alignItems: "center", marginTop: 30 },
  updatePasswordText: { color: "#fff", fontSize: 17, fontWeight: "700" },
  updatePasswordBtnDisabled: { backgroundColor: "#ffb3b8" },
});