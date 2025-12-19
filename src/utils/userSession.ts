// App-Food/src/utils/userSession.ts

import AsyncStorage from "@react-native-async-storage/async-storage";

// Interface cho User - BỎ date_of_birth vì không dùng nữa
export interface User {
  user_id: number;
  email: string;
  full_name: string;
  phone: string;
  avatar?: string;
}

// Storage keys
const STORAGE_KEYS = {
  USER: "user",
  USER_ID: "user_id",
};

class UserSession {
  /**
   * Lưu thông tin user sau khi login
   */
  static async saveUser(user: User): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      await AsyncStorage.setItem(STORAGE_KEYS.USER_ID, user.user_id.toString());
      console.log("✅ User saved to session");
    } catch (error) {
      console.error("❌ Error saving user:", error);
      throw error;
    }
  }

  /**
   * Lấy thông tin user hiện tại
   */
  static async getUser(): Promise<User | null> {
    try {
      const userData = await AsyncStorage.getItem(STORAGE_KEYS.USER);
      if (userData) {
        return JSON.parse(userData) as User;
      }
      return null;
    } catch (error) {
      console.error("❌ Error getting user:", error);
      return null;
    }
  }

  /**
   * Lấy user_id hiện tại
   */
  static async getUserId(): Promise<number | null> {
    try {
      const userId = await AsyncStorage.getItem(STORAGE_KEYS.USER_ID);
      return userId ? parseInt(userId) : null;
    } catch (error) {
      console.error("❌ Error getting user_id:", error);
      return null;
    }
  }

  /**
   * Cập nhật thông tin user
   */
  static async updateUser(user: User): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      console.log("✅ User updated in session");
    } catch (error) {
      console.error("❌ Error updating user:", error);
      throw error;
    }
  }

  /**
   * Xóa session (logout)
   */
  static async clearSession(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.USER);
      await AsyncStorage.removeItem(STORAGE_KEYS.USER_ID);
      console.log("✅ Session cleared");
    } catch (error) {
      console.error("❌ Error clearing session:", error);
      throw error;
    }
  }

  /**
   * Kiểm tra user đã login chưa
   */
  static async isLoggedIn(): Promise<boolean> {
    try {
      const userId = await AsyncStorage.getItem(STORAGE_KEYS.USER_ID);
      return userId !== null;
    } catch (error) {
      console.error("❌ Error checking login status:", error);
      return false;
    }
  }
}

export default UserSession;