import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Card = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  height: 100%;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  }
`;

const ImageContainer = styled.div`
  width: 100%;
  height: 200px;
  overflow: hidden;
  position: relative;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;

  ${Card}:hover & {
    transform: scale(1.05);
  }
`;

const ImagePlaceholder = styled.div`
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 3rem;
`;

const CardContent = styled.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
`;

const ProductName = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 0.5rem;
  line-height: 1.4;
`;

const ProductDescription = styled.p`
  color: #666;
  font-size: 0.9rem;
  line-height: 1.5;
  margin-bottom: 1rem;
  flex-grow: 1;
`;

const ProductPrice = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 1rem;
`;

const ProductCategory = styled.span`
  display: inline-block;
  background: #e9ecef;
  color: #495057;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  margin-bottom: 1rem;
  align-self: flex-start;
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: auto;
`;

const ViewDetailsButton = styled.button`
  background: #667eea;
  color: white;
  border: none;
  padding: 0.75rem;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
  width: 100%;

  &:hover {
    background: #5a6fd8;
  }
`;

const AddToCartButton = styled.button`
  background: #28a745;
  color: white;
  border: none;
  padding: 0.75rem;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &:hover {
    background: #218838;
  }

  &:disabled {
    background: #6c757d;
    cursor: not-allowed;
  }
`;

const LoginPrompt = styled.div`
  background: #fff3cd;
  color: #856404;
  padding: 0.75rem;
  border-radius: 8px;
  font-size: 0.9rem;
  text-align: center;
  border: 1px solid #ffeaa7;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;

const StockInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 0.9rem;
`;

const InStock = styled.span`
  color: #28a745;
  font-weight: 500;
`;

const OutOfStock = styled.span`
  color: #dc3545;
  font-weight: 500;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  margin-bottom: 1rem;
`;

const Star = styled.span`
  color: #ffc107;
  font-size: 1rem;
`;

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    description?: string;
    image?: string;
    category?: string;
    stock?: number;
    rating?: number;
  };
  showAddToCart?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  showAddToCart = false,
}) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleViewDetails = () => {
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = () => {
    addToCart(product);
    alert(`✅ Đã thêm "${product.name}" vào giỏ hàng!`);
  };

  const renderStars = (rating: number = 0) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i}>★</Star>);
    }

    if (hasHalfStar) {
      stars.push(<Star key="half">☆</Star>);
    }

    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} style={{ color: "#e9ecef" }}>
          ★
        </Star>
      );
    }

    return stars;
  };

  // FIX: Mặc định có hàng nếu không có thông tin stock
  const isInStock = (product.stock ?? 100) > 0; // Thay 0 bằng 100 để mặc định có hàng

  // Debug để kiểm tra
  console.log("🔍 Product:", product.name);
  console.log("🔍 Stock:", product.stock);
  console.log("🔍 Is in stock:", isInStock);
  console.log("🔍 Show add to cart:", showAddToCart);

  return (
    <Card>
      <ImageContainer>
        {product.image ? (
          <ProductImage src={product.image} alt={product.name} />
        ) : (
          <ImagePlaceholder>🛒</ImagePlaceholder>
        )}
      </ImageContainer>

      <CardContent>
        {product.category && (
          <ProductCategory>{product.category}</ProductCategory>
        )}

        <ProductName>{product.name}</ProductName>

        {product.description && (
          <ProductDescription>{product.description}</ProductDescription>
        )}

        <StockInfo>
          <span>Tình trạng:</span>
          {isInStock ? (
            <InStock>
              ✅ Còn hàng {product.stock ? `(${product.stock} cái)` : ""}
            </InStock>
          ) : (
            <OutOfStock>❌ Hết hàng</OutOfStock>
          )}
        </StockInfo>

        {product.rating && (
          <Rating>
            {renderStars(product.rating)}
            <span>({product.rating})</span>
          </Rating>
        )}

        <ProductPrice>
          {new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
          }).format(product.price)}
        </ProductPrice>

        <ButtonGroup>
          <ViewDetailsButton onClick={handleViewDetails}>
            👁️ Xem chi tiết
          </ViewDetailsButton>

          {showAddToCart ? (
            <AddToCartButton onClick={handleAddToCart} disabled={!isInStock}>
              {isInStock ? <>🛒 Thêm vào giỏ</> : <>⏳ Hết hàng</>}
            </AddToCartButton>
          ) : (
            <LoginPrompt>🔐 Đăng nhập để mua hàng</LoginPrompt>
          )}
        </ButtonGroup>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
