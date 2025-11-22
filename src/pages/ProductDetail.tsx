import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Star, ArrowLeft, ShoppingCart } from "lucide-react";
import { productService } from "../services/productService";
import { mockProducts } from "../data/mockData";
import { useCart } from "../context/CartContext";
import { authService } from "../services/authService";
import styled from "styled-components";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: #667eea;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  margin-bottom: 2rem;
  font-weight: 500;
  transition: background-color 0.3s ease;

  &:hover {
    background: #5a6fd8;
  }
`;

const ProductContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: start;
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ImageSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 400px;
  object-fit: cover;
  border-radius: 15px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
`;

const ImagePlaceholder = styled.div`
  width: 100%;
  height: 400px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 4rem;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
`;

const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const ProductCategory = styled.span`
  background: #e9ecef;
  color: #495057;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
  align-self: flex-start;
`;

const ProductName = styled.h1`
  font-size: 2.5rem;
  color: #333;
  margin: 0;
  line-height: 1.2;
`;

const ProductDescription = styled.p`
  font-size: 1.1rem;
  color: #666;
  line-height: 1.6;
  margin: 0;
`;

const PriceContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const CurrentPrice = styled.span`
  font-size: 2.5rem;
  font-weight: bold;
  color: #e74c3c;
`;

const RatingContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const Stars = styled.div`
  display: flex;
  color: #ffd700;
  gap: 0.25rem;
`;

const ReviewCount = styled.span`
  color: #666;
  font-size: 1rem;
`;

const StockInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.1rem;
  font-weight: 500;
`;

const InStock = styled.span`
  color: #28a745;
`;

const OutOfStock = styled.span`
  color: #dc3545;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const AddToCartButton = styled.button`
  flex: 2;
  background: #28a745;
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &:hover {
    background: #218838;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(40, 167, 69, 0.4);
  }

  &:disabled {
    background: #6c757d;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const LoginPrompt = styled.div`
  flex: 2;
  background: #fff3cd;
  color: #856404;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-size: 1.1rem;
  text-align: center;
  border: 1px solid #ffeaa7;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;

const BackToProductsButton = styled.button`
  flex: 1;
  background: #6c757d;
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background: #5a6268;
  }
`;

const Loading = styled.div`
  text-align: center;
  padding: 3rem;
  font-size: 1.2rem;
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

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentUser, setCurrentUser] = useState<any>(null);

  // Lắng nghe trạng thái đăng nhập
  useEffect(() => {
    const unsubscribe = authService.onAuthStateChange((user) => {
      setCurrentUser(user);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;

      try {
        setLoading(true);
        setError("");

        console.log("🔄 Đang tải sản phẩm với ID:", id);

        // Thử lấy từ Firebase trước
        let productData = await productService.getProductById(id);

        // Nếu không tìm thấy trong Firebase, tìm trong mock data
        if (!productData) {
          console.log("⚠️ Không tìm thấy trong Firebase, tìm trong mock data");
          productData = mockProducts.find((p) => p.id === id) || null;
        }

        console.log("✅ Dữ liệu sản phẩm:", productData);
        setProduct(productData);

        if (!productData) {
          setError("Không tìm thấy sản phẩm");
        }
      } catch (error) {
        console.error("❌ Lỗi khi tải sản phẩm:", error);
        setError("Lỗi khi tải thông tin sản phẩm");
        // Nếu có lỗi, tìm trong mock data
        const mockProduct = mockProducts.find((p) => p.id === id) || null;
        setProduct(mockProduct);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product && isInStock) {
      addToCart(product);
      alert(`✅ Đã thêm "${product.name}" vào giỏ hàng!`);
    }
  };

  const handleBack = () => {
    navigate(-1); // Quay lại trang trước
  };

  const handleBackToProducts = () => {
    navigate("/products");
  };

  const renderStars = (rating: number = 0) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={24}
        fill={index < Math.floor(rating) ? "#ffd700" : "none"}
        color="#ffd700"
      />
    ));
  };

  // FIX: Sửa logic kiểm tra stock
  const isInStock = (product?.stock ?? 100) > 0; // Mặc định có hàng nếu không có thông tin stock

  if (loading) {
    return (
      <Container>
        <BackButton onClick={handleBack}>
          <ArrowLeft size={20} />
          Quay lại
        </BackButton>
        <Loading>🔄 Đang tải thông tin sản phẩm...</Loading>
      </Container>
    );
  }

  if (error && !product) {
    return (
      <Container>
        <BackButton onClick={handleBack}>
          <ArrowLeft size={20} />
          Quay lại
        </BackButton>
        <ErrorMessage>{error}</ErrorMessage>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container>
        <BackButton onClick={handleBack}>
          <ArrowLeft size={20} />
          Quay lại
        </BackButton>
        <ErrorMessage>❌ Sản phẩm không tồn tại</ErrorMessage>
      </Container>
    );
  }

  return (
    <Container>
      <BackButton onClick={handleBack}>
        <ArrowLeft size={20} />
        Quay lại
      </BackButton>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      <ProductContainer>
        <ImageSection>
          {product.image ? (
            <ProductImage src={product.image} alt={product.name} />
          ) : (
            <ImagePlaceholder>🛒</ImagePlaceholder>
          )}
        </ImageSection>

        <ProductInfo>
          {product.category && (
            <ProductCategory>{product.category}</ProductCategory>
          )}

          <ProductName>{product.name}</ProductName>

          <ProductDescription>
            {product.description || "Sản phẩm chất lượng cao"}
          </ProductDescription>

          <RatingContainer>
            <Stars>{renderStars(product.rating || 4.5)}</Stars>
            <ReviewCount>({product.reviewCount || 10} đánh giá)</ReviewCount>
          </RatingContainer>

          <PriceContainer>
            <CurrentPrice>
              {new Intl.NumberFormat("vi-VN", {
                style: "currency",
                currency: "VND",
              }).format(product.price)}
            </CurrentPrice>
          </PriceContainer>

          <StockInfo>
            {isInStock ? (
              <InStock>
                ✅ Còn hàng {product.stock && `(${product.stock} cái)`}
              </InStock>
            ) : (
              <OutOfStock>❌ Hết hàng</OutOfStock>
            )}
          </StockInfo>

          <ActionButtons>
            {currentUser ? (
              <AddToCartButton onClick={handleAddToCart} disabled={!isInStock}>
                <ShoppingCart size={20} />
                {isInStock ? "Thêm vào giỏ hàng" : "Hết hàng"}
              </AddToCartButton>
            ) : (
              <LoginPrompt>🔐 Đăng nhập để mua hàng</LoginPrompt>
            )}

            <BackToProductsButton onClick={handleBackToProducts}>
              ← Sản phẩm khác
            </BackToProductsButton>
          </ActionButtons>
        </ProductInfo>
      </ProductContainer>
    </Container>
  );
};

export default ProductDetail;
