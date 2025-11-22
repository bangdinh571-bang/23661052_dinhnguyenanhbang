import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { productService } from "../services/productService";
import { mockProducts } from "../data/mockData";
import { Product } from "../types";
import styled from "styled-components";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20px;
  padding: 4rem 2rem;
  text-align: center;
  color: white;
  margin-bottom: 3rem;
`;

const HeroTitle = styled.h1`
  font-size: 3rem;
  margin-bottom: 1rem;
  font-weight: bold;
`;

const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  text-align: center;
  margin-bottom: 2rem;
  color: #333;
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const CategoryFilter = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`;

const CategoryButton = styled.button<{ active: boolean }>`
  background: ${(props) => (props.active ? "#667eea" : "white")};
  color: ${(props) => (props.active ? "white" : "#333")};
  border: 2px solid #667eea;
  padding: 0.5rem 1.5rem;
  border-radius: 25px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;

  &:hover {
    background: ${(props) => (props.active ? "#5a6fd8" : "#f8f9fa")};
  }
`;

const ErrorMessage = styled.div`
  background: #ffeaa7;
  color: #2d3436;
  padding: 1rem;
  border-radius: 8px;
  text-align: center;
  margin-bottom: 2rem;
  border-left: 4px solid #fdcb6e;
`;

const Loading = styled.div`
  text-align: center;
  padding: 3rem;
  font-size: 1.2rem;
  color: #666;
`;

const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        console.log("🔄 Bắt đầu lấy dữ liệu...");
        const firebaseProducts = await productService.getAllProducts();
        console.log("📦 Firebase products:", firebaseProducts);

        if (firebaseProducts && firebaseProducts.length > 0) {
          setProducts(firebaseProducts);
          console.log("✅ Đang sử dụng dữ liệu từ Firebase");
        } else {
          setProducts(mockProducts);
          setError("Firebase chưa có dữ liệu. Đang sử dụng dữ liệu mẫu.");
          console.log("⚠️ Sử dụng mock data");
        }
      } catch (error) {
        console.error("❌ Lỗi kết nối Firebase:", error);
        setProducts(mockProducts);
        setError("Không thể kết nối đến Firebase. Đang sử dụng dữ liệu mẫu.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = ["all", "bánh", "kẹo"];
  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  if (loading) {
    return (
      <Container>
        <Loading>
          <div>🔄 Đang tải sản phẩm...</div>
        </Loading>
      </Container>
    );
  }

  return (
    <Container>
      <HeroSection>
        <HeroTitle>🍪 SweetStore - Thiên đường bánh kẹo</HeroTitle>
        <HeroSubtitle>
          Khám phá thế giới bánh kẹo đầy màu sắc với hương vị tuyệt vời
        </HeroSubtitle>
      </HeroSection>

      {error && <ErrorMessage>⚠️ {error}</ErrorMessage>}

      <section>
        <SectionTitle>Sản phẩm nổi bật</SectionTitle>

        <CategoryFilter>
          {categories.map((category) => (
            <CategoryButton
              key={category}
              active={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              {category === "all"
                ? "Tất cả"
                : category === "bánh"
                ? "Bánh ngọt"
                : "Kẹo"}
            </CategoryButton>
          ))}
        </CategoryFilter>

        <ProductsGrid>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ProductsGrid>

        {filteredProducts.length === 0 && (
          <div style={{ textAlign: "center", padding: "2rem", color: "#666" }}>
            Không có sản phẩm nào trong danh mục này.
          </div>
        )}
      </section>
    </Container>
  );
};

export default Home;
