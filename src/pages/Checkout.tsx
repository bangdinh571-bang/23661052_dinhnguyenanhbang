import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import styled from "styled-components";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const BackButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #667eea;
  text-decoration: none;
  margin-bottom: 2rem;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border: 2px solid #667eea;
  border-radius: 8px;
  transition: all 0.3s ease;

  &:hover {
    background: #667eea;
    color: white;
  }
`;

const CheckoutContainer = styled.div`
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h1`
  color: #333;
  margin-bottom: 2rem;
  text-align: center;
`;

const Message = styled.p`
  text-align: center;
  color: #666;
  font-size: 1.1rem;
  line-height: 1.6;
`;

const Checkout: React.FC = () => {
  return (
    <Container>
      <BackButton to="/">
        <ArrowLeft size={20} />
        Quay lại trang chủ
      </BackButton>

      <CheckoutContainer>
        <Title>Trang Thanh Toán</Title>
        <Message>
          Trang thanh toán đang được phát triển.
          <br />
          Tính năng này sẽ sớm được cập nhật để mang đến trải nghiệm mua sắm
          hoàn thiện cho bạn!
        </Message>
      </CheckoutContainer>
    </Container>
  );
};

export default Checkout;
