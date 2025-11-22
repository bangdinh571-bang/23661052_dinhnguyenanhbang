import React from "react";
import styled from "styled-components";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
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

const CartContent = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const CartItems = styled.div`
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const EmptyCart = styled.div`
  text-align: center;
  padding: 3rem;
  color: #666;
`;

const EmptyCartIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
`;

const CartItem = styled.div`
  display: grid;
  grid-template-columns: 100px 1fr auto auto;
  gap: 1rem;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid #e9ecef;

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 768px) {
    grid-template-columns: 80px 1fr;
    gap: 0.5rem;
  }
`;

const ItemImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
`;

const ImagePlaceholder = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
`;

const ItemInfo = styled.div`
  h3 {
    margin: 0 0 0.5rem 0;
    color: #333;
    font-size: 1.1rem;
  }

  p {
    margin: 0;
    color: #666;
    font-size: 0.9rem;
  }
`;

const ItemPrice = styled.div`
  font-weight: bold;
  color: #e74c3c;
  font-size: 1.1rem;

  @media (max-width: 768px) {
    grid-column: 1 / -1;
  }
`;

const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #f8f9fa;
  border-radius: 8px;
  padding: 0.3rem;

  @media (max-width: 768px) {
    grid-column: 1 / -1;
    justify-self: start;
  }
`;

const QuantityButton = styled.button`
  background: none;
  border: none;
  padding: 0.3rem;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: #e9ecef;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const Quantity = styled.span`
  padding: 0 0.5rem;
  font-weight: 500;
  min-width: 30px;
  text-align: center;
`;

const RemoveButton = styled.button`
  background: none;
  border: none;
  color: #e74c3c;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 4px;

  &:hover {
    background: #ffe6e6;
  }

  @media (max-width: 768px) {
    grid-column: 1 / -1;
    justify-self: end;
  }
`;

const Summary = styled.div`
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  height: fit-content;
`;

const SummaryTitle = styled.h3`
  margin-bottom: 1.5rem;
  color: #333;
  font-size: 1.3rem;
`;

const SummaryItem = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e9ecef;

  &:last-child {
    border-bottom: none;
    font-weight: bold;
    font-size: 1.2rem;
    color: #e74c3c;
  }
`;

const CheckoutButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, #27ae60 0%, #2ecc71 100%);
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 500;
  cursor: pointer;
  margin-top: 1rem;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(39, 174, 96, 0.4);
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
    transform: none;
  }
`;

const ContinueShopping = styled(Link)`
  display: block;
  text-align: center;
  color: #667eea;
  text-decoration: none;
  margin-top: 1rem;
  padding: 0.75rem;
  border: 2px solid #667eea;
  border-radius: 8px;
  transition: all 0.3s ease;

  &:hover {
    background: #667eea;
    color: white;
  }
`;

const ClearCartButton = styled.button`
  width: 100%;
  background: #ff6b6b;
  color: white;
  border: none;
  padding: 0.75rem;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  margin-top: 1rem;
  transition: background-color 0.3s ease;

  &:hover {
    background: #ff5252;
  }
`;

const Cart: React.FC = () => {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    getTotalPrice,
    getTotalItems,
    clearCart,
  } = useCart();

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    updateQuantity(productId, newQuantity);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Giỏ hàng của bạn đang trống!");
      return;
    }

    const total = getTotalPrice() + 30000;
    alert(
      `🎉 Đặt hàng thành công!\n\nTổng tiền: ${new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(total)}\n\nCảm ơn bạn đã mua hàng!`
    );

    clearCart();
  };

  const handleClearCart = () => {
    if (
      window.confirm("Bạn có chắc muốn xóa tất cả sản phẩm trong giỏ hàng?")
    ) {
      clearCart();
    }
  };

  if (cartItems.length === 0) {
    return (
      <Container>
        <Header>
          <Title>Giỏ Hàng</Title>
        </Header>
        <EmptyCart>
          <EmptyCartIcon>
            <ShoppingBag size={64} />
          </EmptyCartIcon>
          <h3>Giỏ hàng của bạn đang trống</h3>
          <p>Hãy thêm một số sản phẩm để bắt đầu mua sắm!</p>
          <ContinueShopping to="/products">
            🛍️ Tiếp tục mua sắm
          </ContinueShopping>
        </EmptyCart>
      </Container>
    );
  }

  const shippingFee = 30000;
  const subtotal = getTotalPrice();
  const total = subtotal + shippingFee;

  return (
    <Container>
      <Header>
        <Title>Giỏ Hàng</Title>
        <p>{getTotalItems()} sản phẩm trong giỏ hàng</p>
      </Header>

      <CartContent>
        <CartItems>
          {cartItems.map((item) => (
            <CartItem key={item.id}>
              {item.image ? (
                <ItemImage src={item.image} alt={item.name} />
              ) : (
                <ImagePlaceholder>🛒</ImagePlaceholder>
              )}
              <ItemInfo>
                <h3>{item.name}</h3>
                <p>
                  Đơn giá:{" "}
                  {new Intl.NumberFormat("vi-VN", {
                    style: "currency",
                    currency: "VND",
                  }).format(item.price)}
                </p>
              </ItemInfo>
              <ItemPrice>
                {new Intl.NumberFormat("vi-VN", {
                  style: "currency",
                  currency: "VND",
                }).format(item.price * item.quantity)}
              </ItemPrice>
              <QuantityControl>
                <QuantityButton
                  onClick={() =>
                    handleQuantityChange(item.id, item.quantity - 1)
                  }
                  disabled={item.quantity <= 1}
                >
                  <Minus size={16} />
                </QuantityButton>
                <Quantity>{item.quantity}</Quantity>
                <QuantityButton
                  onClick={() =>
                    handleQuantityChange(item.id, item.quantity + 1)
                  }
                >
                  <Plus size={16} />
                </QuantityButton>
              </QuantityControl>
              <RemoveButton onClick={() => removeFromCart(item.id)}>
                <Trash2 size={18} />
              </RemoveButton>
            </CartItem>
          ))}

          <ClearCartButton onClick={handleClearCart}>
            🗑️ Xóa tất cả sản phẩm
          </ClearCartButton>
        </CartItems>

        <Summary>
          <SummaryTitle>Tóm Tắt Đơn Hàng</SummaryTitle>
          <SummaryItem>
            <span>Tạm tính ({getTotalItems()} sản phẩm):</span>
            <span>
              {new Intl.NumberFormat("vi-VN", {
                style: "currency",
                currency: "VND",
              }).format(subtotal)}
            </span>
          </SummaryItem>
          <SummaryItem>
            <span>Phí vận chuyển:</span>
            <span>
              {new Intl.NumberFormat("vi-VN", {
                style: "currency",
                currency: "VND",
              }).format(shippingFee)}
            </span>
          </SummaryItem>
          <SummaryItem>
            <span>Tổng cộng:</span>
            <span>
              {new Intl.NumberFormat("vi-VN", {
                style: "currency",
                currency: "VND",
              }).format(total)}
            </span>
          </SummaryItem>

          <CheckoutButton onClick={handleCheckout}>
            💳 Tiến Hành Thanh Toán
          </CheckoutButton>
          <ContinueShopping to="/products">
            🛒 Tiếp tục mua sắm
          </ContinueShopping>
        </Summary>
      </CartContent>
    </Container>
  );
};

export default Cart;
