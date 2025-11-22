import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
} from "firebase/firestore";
import { db } from "../firebase/config";
import { Product } from "../types";
import { mockProducts } from "../data/mockData";

export const productService = {
  // Lấy tất cả sản phẩm
  async getAllProducts(): Promise<Product[]> {
    try {
      console.log("🔄 Đang lấy dữ liệu từ Firebase...");
      const querySnapshot = await getDocs(collection(db, "products"));
      const products: Product[] = [];

      querySnapshot.forEach((doc) => {
        products.push({
          id: doc.id,
          ...doc.data(),
        } as Product);
      });

      if (products.length > 0) {
        console.log("✅ Lấy được", products.length, "sản phẩm từ Firebase");
        return products;
      } else {
        console.log("⚠️ Firebase trống, sử dụng mock data");
        return mockProducts;
      }
    } catch (error) {
      console.error("❌ Lỗi Firebase, sử dụng mock data:", error);
      return mockProducts;
    }
  },

  // Lấy sản phẩm theo ID
  async getProductById(id: string): Promise<Product | null> {
    try {
      const docRef = doc(db, "products", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return {
          id: docSnap.id,
          ...docSnap.data(),
        } as Product;
      } else {
        return mockProducts.find((p) => p.id === id) || null;
      }
    } catch (error) {
      console.error("Error getting product:", error);
      return mockProducts.find((p) => p.id === id) || null;
    }
  },

  // Lấy sản phẩm theo category
  async getProductsByCategory(category: string): Promise<Product[]> {
    try {
      const q = query(
        collection(db, "products"),
        where("category", "==", category)
      );
      const querySnapshot = await getDocs(q);
      const products: Product[] = [];

      querySnapshot.forEach((doc) => {
        products.push({
          id: doc.id,
          ...doc.data(),
        } as Product);
      });

      return products.length > 0
        ? products
        : mockProducts.filter((p) => p.category === category);
    } catch (error) {
      console.error("Error getting products by category:", error);
      return mockProducts.filter((p) => p.category === category);
    }
  },

  // Thêm sản phẩm mới
  async addProduct(product: Omit<Product, "id">): Promise<string> {
    try {
      const docRef = await addDoc(collection(db, "products"), product);
      return docRef.id;
    } catch (error) {
      console.error("Error adding product:", error);
      throw error;
    }
  },

  // Cập nhật sản phẩm
  async updateProduct(id: string, product: Partial<Product>): Promise<void> {
    try {
      const docRef = doc(db, "products", id);
      await updateDoc(docRef, product);
    } catch (error) {
      console.error("Error updating product:", error);
      throw error;
    }
  },

  // Xóa sản phẩm
  async deleteProduct(id: string): Promise<void> {
    try {
      const docRef = doc(db, "products", id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error("Error deleting product:", error);
      throw error;
    }
  },
};

// Export hàm getProducts để dùng trong ProductList
export const getProducts = () => productService.getAllProducts();
