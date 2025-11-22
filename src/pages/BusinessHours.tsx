import React from "react";
import styled from "styled-components";
import {
  Clock,
  MapPin,
  Phone,
  Mail,
  Star,
  Truck,
  Shield,
  Heart,
} from "lucide-react";

const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 4rem;
`;

const Title = styled.h1`
  font-size: 3rem;
  color: #333;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.p`
  font-size: 1.3rem;
  color: #666;
  max-width: 600px;
  margin: 0 auto;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin-bottom: 4rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Section = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: 0 4px 25px rgba(0, 0, 0, 0.1);
`;

const SectionTitle = styled.h2`
  color: #333;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 1.8rem;
`;

const HoursGrid = styled.div`
  display: grid;
  gap: 1rem;
`;

const HourItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.2rem;
  background: #f8f9fa;
  border-radius: 12px;
  border-left: 5px solid #667eea;
  transition: all 0.3s ease;

  &:hover {
    transform: translateX(5px);
    background: #e3f2fd;
  }

  &:nth-child(even) {
    border-left-color: #764ba2;
  }
`;

const Day = styled.span`
  font-weight: 600;
  color: #333;
  font-size: 1.1rem;
`;

const Time = styled.span`
  color: #e74c3c;
  font-weight: 700;
  font-size: 1.1rem;
`;

const ContactInfo = styled.div`
  display: grid;
  gap: 1.5rem;
  margin-top: 2rem;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  padding: 1.2rem;
  background: #f8f9fa;
  border-radius: 12px;
  transition: all 0.3s ease;

  &:hover {
    background: #e3f2fd;
    transform: translateY(-2px);
  }
`;

const ContactIcon = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
`;

const ContactText = styled.div`
  flex: 1;
`;

const ContactLabel = styled.div`
  font-weight: 600;
  color: #333;
  margin-bottom: 0.3rem;
`;

const ContactValue = styled.div`
  color: #666;

  a {
    color: #667eea;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 3rem;
`;

const FeatureCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const FeatureIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  color: white;
`;

const FeatureTitle = styled.h3`
  color: #333;
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
`;

const FeatureDescription = styled.p`
  color: #666;
  font-size: 0.9rem;
  line-height: 1.4;
`;

const Notice = styled.div`
  background: linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%);
  border: 2px solid #ffd43b;
  border-radius: 15px;
  padding: 2rem;
  margin-top: 3rem;
  text-align: center;
`;

const NoticeTitle = styled.h3`
  color: #856404;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;

const NoticeText = styled.p`
  color: #856404;
  line-height: 1.6;
  margin: 0;
`;

const EmergencyContact = styled.div`
  background: linear-gradient(135deg, #ffe6e6 0%, #ffcccc 100%);
  border: 2px solid #e74c3c;
  border-radius: 15px;
  padding: 2rem;
  margin-top: 2rem;
  text-align: center;
`;

const EmergencyTitle = styled.h3`
  color: #c0392b;
  margin-bottom: 1rem;
`;

const EmergencyPhone = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: #e74c3c;
  margin: 0.5rem 0;
`;

const BusinessHours: React.FC = () => {
  const businessHours = [
    { day: "Thứ 2 - Thứ 6", time: "7:30 - 21:00" },
    { day: "Thứ 7", time: "8:00 - 20:00" },
    { day: "Chủ nhật", time: "8:00 - 18:00" },
    { day: "Ngày lễ", time: "8:00 - 16:00" },
  ];

  const deliveryHours = [
    { day: "Thứ 2 - Thứ 6", time: "8:00 - 19:00" },
    { day: "Thứ 7", time: "8:00 - 17:00" },
    { day: "Chủ nhật", time: "8:00 - 15:00" },
  ];

  return (
    <Container>
      <Header>
        <Title>
          <Clock size={40} />
          Giờ Hàng & Dịch Vụ
        </Title>
        <Subtitle>
          Thông tin giờ mở cửa và các dịch vụ hỗ trợ khách hàng
        </Subtitle>
      </Header>

      <ContentGrid>
        <Section>
          <SectionTitle>
            <Clock size={28} />
            Giờ Mở Cửa
          </SectionTitle>
          <HoursGrid>
            {businessHours.map((item, index) => (
              <HourItem key={index}>
                <Day>{item.day}</Day>
                <Time>{item.time}</Time>
              </HourItem>
            ))}
          </HoursGrid>

          <ContactInfo>
            <ContactItem>
              <ContactIcon>
                <Phone size={24} />
              </ContactIcon>
              <ContactText>
                <ContactLabel>Điện Thoại</ContactLabel>
                <ContactValue>
                  <a href="tel:+84123456789">+84 123 456 789</a>
                </ContactValue>
              </ContactText>
            </ContactItem>

            <ContactItem>
              <ContactIcon>
                <Mail size={24} />
              </ContactIcon>
              <ContactText>
                <ContactLabel>Email</ContactLabel>
                <ContactValue>
                  <a href="mailto:contact@sweetstore.com">
                    contact@sweetstore.com
                  </a>
                </ContactValue>
              </ContactText>
            </ContactItem>

            <ContactItem>
              <ContactIcon>
                <MapPin size={24} />
              </ContactIcon>
              <ContactText>
                <ContactLabel>Địa Chỉ</ContactLabel>
                <ContactValue>
                  123 Đường Nguyễn Văn Linh, Quận 1, TP.HCM
                </ContactValue>
              </ContactText>
            </ContactItem>
          </ContactInfo>
        </Section>

        <Section>
          <SectionTitle>
            <Truck size={28} />
            Giờ Giao Hàng
          </SectionTitle>
          <HoursGrid>
            {deliveryHours.map((item, index) => (
              <HourItem key={index}>
                <Day>{item.day}</Day>
                <Time>{item.time}</Time>
              </HourItem>
            ))}
          </HoursGrid>

          <FeaturesGrid>
            <FeatureCard>
              <FeatureIcon>
                <Star size={24} />
              </FeatureIcon>
              <FeatureTitle>Chất Lượng</FeatureTitle>
              <FeatureDescription>
                Sản phẩm chất lượng cao, kiểm tra nghiêm ngặt
              </FeatureDescription>
            </FeatureCard>

            <FeatureCard>
              <FeatureIcon>
                <Shield size={24} />
              </FeatureIcon>
              <FeatureTitle>Bảo Hành</FeatureTitle>
              <FeatureDescription>
                Bảo hành 1 đổi 1 trong 30 ngày
              </FeatureDescription>
            </FeatureCard>

            <FeatureCard>
              <FeatureIcon>
                <Heart size={24} />
              </FeatureIcon>
              <FeatureTitle>Hỗ Trợ 24/7</FeatureTitle>
              <FeatureDescription>
                Hỗ trợ khách hàng mọi lúc, mọi nơi
              </FeatureDescription>
            </FeatureCard>
          </FeaturesGrid>
        </Section>
      </ContentGrid>

      <Notice>
        <NoticeTitle>
          <Clock size={24} />
          Lưu Ý Quan Trọng
        </NoticeTitle>
        <NoticeText>
          <strong>Trong các ngày lễ đặc biệt</strong>, giờ mở cửa có thể thay
          đổi. Vui lòng liên hệ trước để xác nhận. Đối với đơn hàng giao trong
          ngày, vui lòng đặt trước 16:00.
        </NoticeText>
      </Notice>

      <EmergencyContact>
        <EmergencyTitle>Hỗ Trợ Khẩn Cấp</EmergencyTitle>
        <p>Liên hệ ngay khi cần hỗ trợ khẩn cấp về sản phẩm hoặc dịch vụ</p>
        <EmergencyPhone>1900 1234</EmergencyPhone>
        <p style={{ color: "#666", fontSize: "0.9rem", margin: 0 }}>
          Hotline hoạt động 24/7 cho các trường hợp khẩn cấp
        </p>
      </EmergencyContact>
    </Container>
  );
};

export default BusinessHours;
