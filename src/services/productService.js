import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config";

export const productService = {
  async getAllProducts() {
    try {
      console.log("🔄 Đang lấy dữ liệu từ Firebase...");
      const querySnapshot = await getDocs(collection(db, "products"));
      const products = [];

      querySnapshot.forEach((doc) => {
        products.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      console.log("✅ Lấy được", products.length, "sản phẩm từ Firebase");
      return products;
    } catch (error) {
      console.error("❌ Lỗi khi lấy sản phẩm:", error);
      throw error;
    }
  },

  async getProductById(id) {
    try {
      const docRef = doc(db, "products", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return {
          id: docSnap.id,
          ...docSnap.data(),
        };
      } else {
        return null;
      }
    } catch (error) {
      console.error("Error getting product:", error);
      throw error;
    }
  },
};
