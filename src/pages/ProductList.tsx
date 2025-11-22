import React, { useState, useMemo, useEffect } from "react";
import styled from "styled-components";
import ProductCard from "../components/ProductCard";
import { Search, User, LogOut } from "lucide-react";
import { productService } from "../services/productService";
import { authService } from "../services/authService";
import { useNavigate } from "react-router-dom";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  color: #333;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: #666;
  max-width: 600px;
  margin: 0 auto;
`;

// STYLED COMPONENTS CHO PHẦN USER
const UserSection = styled.div`
  position: absolute;
  top: 0;
  right: 2rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  z-index: 10;

  @media (max-width: 768px) {
    position: relative;
    right: auto;
    justify-content: center;
    margin-bottom: 1rem;
  }
`;

const LoginButton = styled.button`
  padding: 0.75rem 1.5rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: #5a6fd8;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
  }
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  background: white;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const UserAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #667eea;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.2rem;
`;

const UserDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const UserEmail = styled.span`
  font-weight: 500;
  color: #333;
  font-size: 0.9rem;
`;

const UserStatus = styled.span`
  font-size: 0.8rem;
  color: #28a745;
`;

const LogoutButton = styled.button`
  padding: 0.5rem 1rem;
  background: #ff6b6b;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: #ff5252;
  }
`;

const ControlsContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const SearchContainer = styled.div`
  position: relative;
  flex: 1;
  max-width: 400px;

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 3rem;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const SearchIcon = styled(Search)`
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #666;
`;

const FilterGroup = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    justify-content: space-between;
  }
`;

const Select = styled.select`
  padding: 0.75rem 1rem;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  background: white;
  cursor: pointer;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const NoProducts = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: #666;
`;

const NoProductsIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
`;

const Loading = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: #666;
`;

const ErrorMessage = styled.div`
  background: #ffe6e6;
  color: #d63031;
  padding: 1rem;
  border-radius: 8px;
  text-align: center;
  margin-bottom: 2rem;
`;

const RetryButton = styled.button`
  background: #667eea;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  margin-top: 1rem;
  transition: background-color 0.3s ease;

  &:hover {
    background: #5a6fd8;
  }
`;

// THÊM COMPONENT CHO TÍNH NĂNG USER ĐÃ ĐĂNG NHẬP
const PremiumFeature = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  text-align: center;
`;

const ProductList: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [currentUser, setCurrentUser] = useState<any>(null); // THÊM STATE USER
  const navigate = useNavigate();

  // LẮNG NGHE TRẠNG THÁI ĐĂNG NHẬP
  useEffect(() => {
    const unsubscribe = authService.onAuthStateChange((user) => {
      setCurrentUser(user);
      console.log(
        "👤 Trạng thái user:",
        user ? "Đã đăng nhập" : "Chưa đăng nhập"
      );
    });

    return () => unsubscribe();
  }, []);

  // Lấy dữ liệu từ Firebase
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");
      console.log("🔄 Đang tải sản phẩm từ Firebase...");

      const productsData = await productService.getAllProducts();

      console.log("✅ Nhận được sản phẩm:", productsData);
      setProducts(productsData);
    } catch (err) {
      const errorMsg = "Lỗi khi tải sản phẩm từ Firebase";
      setError(errorMsg);
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // XỬ LÝ ĐĂNG XUẤT
  const handleLogout = async () => {
    const result = await authService.logout();
    if (result.success) {
      setCurrentUser(null);
      alert("👋 Đã đăng xuất thành công!");
    } else {
      alert("❌ Lỗi khi đăng xuất: " + result.error);
    }
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        categoryFilter === "all" || product.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, categoryFilter]);

  const categories = useMemo(() => {
    return Array.from(
      new Set(products.map((product) => product.category).filter(Boolean))
    );
  }, [products]);

  // Debug
  console.log("📊 Products state:", products);
  console.log("🔍 Filtered products:", filteredProducts);
  console.log("📂 Categories:", categories);
  console.log("👤 Current user:", currentUser);

  if (loading) {
    return (
      <Container>
        <Header>
          <Title>Sản Phẩm</Title>
          <Subtitle>Đang tải sản phẩm...</Subtitle>
        </Header>
        <Loading>
          <div>🔄 Đang tải dữ liệu từ Firebase...</div>
        </Loading>
      </Container>
    );
  }

  if (error && products.length === 0) {
    return (
      <Container>
        <Header>
          <Title>Sản Phẩm</Title>
        </Header>
        <ErrorMessage>
          {error}
          <br />
          <RetryButton onClick={fetchProducts}>Thử lại</RetryButton>
        </ErrorMessage>
      </Container>
    );
  }

  return (
    <Container>
      {/* PHẦN USER SECTION - ĐÃ CẬP NHẬT */}
      <UserSection>
        {currentUser ? (
          <UserInfo>
            <UserAvatar>
              <User size={20} />
            </UserAvatar>
            <UserDetails>
              <UserEmail>{currentUser.email}</UserEmail>
              <UserStatus>🟢 Đã đăng nhập</UserStatus>
            </UserDetails>
            <LogoutButton onClick={handleLogout}>
              <LogOut size={16} />
              Đăng xuất
            </LogoutButton>
          </UserInfo>
        ) : (
          <LoginButton onClick={() => navigate("/login")}>
            <User size={18} />
            Đăng Nhập
          </LoginButton>
        )}
      </UserSection>

      <Header>
        <Title>Sản Phẩm ({products.length})</Title>
        <Subtitle>Khám phá danh sách sản phẩm đa dạng của chúng tôi</Subtitle>
      </Header>

      {/* HIỂN THỊ TÍNH NĂNG ĐẶC BIỆT CHO USER ĐÃ ĐĂNG NHẬP */}
      {currentUser && (
        <PremiumFeature>
          <h3>🎉 Chào mừng {currentUser.email}!</h3>
          <p>Bạn đang được hưởng ưu đãi đặc biệt với tư cách là thành viên</p>
        </PremiumFeature>
      )}

      {error && (
        <ErrorMessage>
          {error}
          <RetryButton onClick={fetchProducts}>Thử lại</RetryButton>
        </ErrorMessage>
      )}

      <ControlsContainer>
        <SearchContainer>
          <SearchIcon size={20} />
          <SearchInput
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </SearchContainer>

        <FilterGroup>
          <Select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="all">Tất cả danh mục</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </Select>
        </FilterGroup>
      </ControlsContainer>

      {filteredProducts.length === 0 ? (
        <NoProducts>
          <NoProductsIcon>🔍</NoProductsIcon>
          <h3>Không tìm thấy sản phẩm nào</h3>
          <p>Hãy thử điều chỉnh bộ lọc hoặc từ khóa tìm kiếm</p>
          <p>Tổng số sản phẩm trong database: {products.length}</p>
          {(searchTerm || categoryFilter !== "all") && (
            <RetryButton
              onClick={() => {
                setSearchTerm("");
                setCategoryFilter("all");
              }}
            >
              Xóa bộ lọc
            </RetryButton>
          )}
        </NoProducts>
      ) : (
        <>
          <div style={{ marginBottom: "1rem", color: "#666" }}>
            Hiển thị {filteredProducts.length} trong tổng số {products.length}{" "}
            sản phẩm
            {currentUser && (
              <span style={{ color: "#28a745", marginLeft: "1rem" }}>
                ✨ Bạn có thể thêm vào giỏ hàng
              </span>
            )}
          </div>
          <ProductGrid>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showAddToCart={!!currentUser} // CHỈ HIỆN NÚT THÊM VÀO GIỎ KHI ĐÃ ĐĂNG NHẬP
              />
            ))}
          </ProductGrid>
        </>
      )}
    </Container>
  );
};

export default ProductList;
