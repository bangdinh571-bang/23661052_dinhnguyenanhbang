import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  User,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "../firebase/config";

export const authService = {
  // Đăng nhập với email và password
  async login(email: string, password: string) {
    try {
      console.log("🔄 Đang đăng nhập...", email);
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      console.log("✅ Đăng nhập thành công:", userCredential.user.email);
      return {
        success: true,
        user: userCredential.user,
      };
    } catch (error: any) {
      console.error("❌ Lỗi đăng nhập:", error);
      let errorMessage = "Đăng nhập thất bại";

      switch (error.code) {
        case "auth/invalid-email":
          errorMessage = "Email không hợp lệ";
          break;
        case "auth/user-not-found":
          errorMessage = "Người dùng không tồn tại";
          break;
        case "auth/wrong-password":
          errorMessage = "Mật khẩu không đúng";
          break;
        case "auth/too-many-requests":
          errorMessage = "Quá nhiều lần thử. Vui lòng thử lại sau";
          break;
        default:
          errorMessage = error.message;
      }

      return {
        success: false,
        error: errorMessage,
      };
    }
  },

  // Đăng ký tài khoản mới
  async register(email: string, password: string, displayName?: string) {
    try {
      console.log("🔄 Đang đăng ký tài khoản...", email);
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      console.log("✅ Đăng ký thành công:", userCredential.user.email);
      return {
        success: true,
        user: userCredential.user,
      };
    } catch (error: any) {
      console.error("❌ Lỗi đăng ký:", error);
      let errorMessage = "Đăng ký thất bại";

      switch (error.code) {
        case "auth/email-already-in-use":
          errorMessage = "Email đã được sử dụng";
          break;
        case "auth/invalid-email":
          errorMessage = "Email không hợp lệ";
          break;
        case "auth/weak-password":
          errorMessage = "Mật khẩu quá yếu (ít nhất 6 ký tự)";
          break;
        default:
          errorMessage = error.message;
      }

      return {
        success: false,
        error: errorMessage,
      };
    }
  },

  // Đăng xuất
  async logout() {
    try {
      await signOut(auth);
      console.log("✅ Đăng xuất thành công");
      return { success: true };
    } catch (error: any) {
      console.error("❌ Lỗi đăng xuất:", error);
      return {
        success: false,
        error: error.message,
      };
    }
  },

  // Lấy user hiện tại
  getCurrentUser(): User | null {
    return auth.currentUser;
  },

  // Lắng nghe trạng thái đăng nhập (THÊM HÀM NÀY)
  onAuthStateChange(callback: (user: User | null) => void) {
    return onAuthStateChanged(auth, callback);
  },
};

export default authService;
