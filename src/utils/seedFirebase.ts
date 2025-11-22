import { productService } from "../services/productService";
import { mockProducts } from "../data/mockData";

export const seedFirebase = async () => {
  try {
    console.log("🚀 Bắt đầu thêm dữ liệu vào Firebase...");

    let successCount = 0;
    let errorCount = 0;

    for (const product of mockProducts) {
      try {
        // Tách id ra và chỉ gửi dữ liệu sản phẩm
        const { id, ...productData } = product;
        await productService.addProduct(productData);
        successCount++;
        console.log(`✅ Đã thêm: ${product.name}`);
      } catch (error) {
        errorCount++;
        console.error(`❌ Lỗi khi thêm ${product.name}:`, error);
      }
    }

    console.log(
      `🎉 Hoàn thành! Thành công: ${successCount}, Lỗi: ${errorCount}`
    );
  } catch (error) {
    console.error("💥 Lỗi nghiêm trọng:", error);
  }
};
