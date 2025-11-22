import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Menu, X, Clock, User } from "lucide-react";
import { useCart } from "../context/CartContext";
import { authService } from "../services/authService";
import styled from "styled-components";

const HeaderContainer = styled.header`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 1rem 0;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
`;

const Nav = styled.nav`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled(Link)`
  font-size: 2rem;
  font-weight: bold;
  color: white;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const NavLinks = styled.div<{ isOpen: boolean }>`
  display: flex;
  gap: 2rem;
  align-items: center;

  @media (max-width: 768px) {
    position: fixed;
    top: 0;
    right: 0;
    height: 100vh;
    width: 300px;
    background: white;
    flex-direction: column;
    padding: 2rem;
    transform: translateX(${(props) => (props.isOpen ? "0" : "100%")});
    transition: transform 0.3s ease;
    box-shadow: -5px 0 15px rgba(0, 0, 0, 0.1);
  }
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.3rem;

  &:hover {
    color: #ffd700;
  }

  @media (max-width: 768px) {
    color: #333;
    font-size: 1.2rem;
  }
`;

const CartButton = styled.button`
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;
  padding: 0.5rem;
  transition: color 0.3s ease;

  &:hover {
    color: #ffd700;
  }
`;

const CartCount = styled.span`
  background: #ff4757;
  color: white;
  border-radius: 50%;
  padding: 0.2rem 0.5rem;
  font-size: 0.8rem;
  position: absolute;
  top: -8px;
  right: -8px;
  min-width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const LoginButton = styled.button`
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 6px;
  padding: 0.5rem 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: translateY(-2px);
  }
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: white;
  background: rgba(255, 255, 255, 0.2);
  padding: 0.5rem 1rem;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.3);
`;

const UserAvatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: white;
  color: #667eea;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 0.9rem;
`;

const LogoutButton = styled.button`
  background: #ff6b6b;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background-color 0.3s ease;

  &:hover {
    background: #ff5252;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 1.5rem;

  @media (max-width: 768px) {
    display: block;
  }
`;

const CloseButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: #333;
  cursor: pointer;
  font-size: 1.5rem;
  position: absolute;
  top: 1rem;
  right: 1rem;

  @media (max-width: 768px) {
    display: block;
  }
`;

const UserSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 0.5rem;
  }
`;

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { getTotalItems } = useCart();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const navigate = useNavigate();

  // Lắng nghe trạng thái đăng nhập
  React.useEffect(() => {
    const unsubscribe = authService.onAuthStateChange((user) => {
      setCurrentUser(user);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    const result = await authService.logout();
    if (result.success) {
      setCurrentUser(null);
      setIsMobileMenuOpen(false);
      alert("👋 Đã đăng xuất thành công!");
    } else {
      alert("❌ Lỗi khi đăng xuất: " + result.error);
    }
  };

  const handleLogin = () => {
    navigate("/login");
    setIsMobileMenuOpen(false);
  };

  const totalItems = getTotalItems();

  return (
    <HeaderContainer>
      <Nav>
        <Logo to="/" onClick={() => setIsMobileMenuOpen(false)}>
          🍪 SweetStore
        </Logo>

        <NavLinks isOpen={isMobileMenuOpen}>
          <CloseButton onClick={() => setIsMobileMenuOpen(false)}>
            <X size={24} />
          </CloseButton>

          <NavLink to="/" onClick={() => setIsMobileMenuOpen(false)}>
            Trang chủ
          </NavLink>
          <NavLink to="/products" onClick={() => setIsMobileMenuOpen(false)}>
            Sản phẩm
          </NavLink>
          <NavLink to="/about" onClick={() => setIsMobileMenuOpen(false)}>
            Về chúng tôi
          </NavLink>
          <NavLink to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
            Liên hệ
          </NavLink>
          <NavLink
            to="/business-hours"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <Clock size={16} />
            Giờ hàng
          </NavLink>

          {/* User Section */}
          <UserSection>
            {currentUser ? (
              <>
                <UserInfo>
                  <UserAvatar>
                    <User size={16} />
                  </UserAvatar>
                  <span style={{ fontSize: "0.9rem" }}>
                    {currentUser.email?.split("@")[0]}
                  </span>
                </UserInfo>
                <LogoutButton onClick={handleLogout}>Đăng xuất</LogoutButton>
              </>
            ) : (
              <LoginButton onClick={handleLogin}>
                <User size={16} />
                Đăng nhập
              </LoginButton>
            )}

            <CartButton
              onClick={() => {
                navigate("/cart");
                setIsMobileMenuOpen(false);
              }}
            >
              <ShoppingCart size={20} />
              Giỏ hàng
              {totalItems > 0 && <CartCount>{totalItems}</CartCount>}
            </CartButton>
          </UserSection>
        </NavLinks>

        <MobileMenuButton onClick={() => setIsMobileMenuOpen(true)}>
          <Menu size={24} />
        </MobileMenuButton>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;
