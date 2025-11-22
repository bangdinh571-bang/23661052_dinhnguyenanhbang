import React from "react";
import styled from "styled-components";
import { Users, Target, Award, Heart } from "lucide-react";

const Container = styled.div`
  max-width: 1200px;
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
`;

const Subtitle = styled.p`
  font-size: 1.3rem;
  color: #666;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;
`;

const HeroSection = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  border-radius: 20px;
  text-align: center;
  margin-bottom: 4rem;
`;

const HeroTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 1rem;
`;

const HeroText = styled.p`
  font-size: 1.2rem;
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.6;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
`;

const FeatureCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const FeatureIcon = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  color: white;
`;

const FeatureTitle = styled.h3`
  font-size: 1.5rem;
  color: #333;
  margin-bottom: 1rem;
`;

const FeatureDescription = styled.p`
  color: #666;
  line-height: 1.6;
`;

const StorySection = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  margin-bottom: 4rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const StoryContent = styled.div`
  h2 {
    font-size: 2.2rem;
    color: #333;
    margin-bottom: 1.5rem;
  }

  p {
    color: #666;
    line-height: 1.7;
    margin-bottom: 1.5rem;
    font-size: 1.1rem;
  }
`;

const StoryImage = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  height: 400px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
`;

const TeamSection = styled.div`
  margin-top: 4rem;
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  color: #333;
  margin-bottom: 3rem;
`;

const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
`;

const TeamMember = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const MemberImage = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  margin: 0 auto 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 2rem;
  font-weight: bold;
`;

const MemberName = styled.h3`
  font-size: 1.3rem;
  color: #333;
  margin-bottom: 0.5rem;
`;

const MemberRole = styled.p`
  color: #667eea;
  font-weight: 600;
  margin-bottom: 1rem;
`;

const MemberBio = styled.p`
  color: #666;
  line-height: 1.5;
`;

const StatsSection = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin: 4rem 0;
`;

const StatCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

const StatNumber = styled.div`
  font-size: 3rem;
  font-weight: bold;
  color: #667eea;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  color: #666;
  font-size: 1.1rem;
  font-weight: 500;
`;

const About: React.FC = () => {
  return (
    <Container>
      <Header>
        <Title>Về Chúng Tôi</Title>
        <Subtitle>
          SweetStore - Nơi mang đến những trải nghiệm mua sắm ngọt ngào và đáng
          tin cậy nhất
        </Subtitle>
      </Header>

      <HeroSection>
        <HeroTitle>Cam Kết Chất Lượng & Dịch Vụ</HeroTitle>
        <HeroText>
          Với hơn 5 năm kinh nghiệm trong ngành bán lẻ, chúng tôi tự hào mang
          đến những sản phẩm chất lượng cao cùng dịch vụ chăm sóc khách hàng tận
          tâm.
        </HeroText>
      </HeroSection>

      <StatsSection>
        <StatCard>
          <StatNumber>5K+</StatNumber>
          <StatLabel>Khách Hàng Hài Lòng</StatLabel>
        </StatCard>
        <StatCard>
          <StatNumber>500+</StatNumber>
          <StatLabel>Sản Phẩm Đa Dạng</StatLabel>
        </StatCard>
        <StatCard>
          <StatNumber>99%</StatNumber>
          <StatLabel>Đánh Giá Tích Cực</StatLabel>
        </StatCard>
        <StatCard>
          <StatNumber>24/7</StatNumber>
          <StatLabel>Hỗ Trợ Khách Hàng</StatLabel>
        </StatCard>
      </StatsSection>

      <StorySection>
        <StoryContent>
          <h2>Câu Chuyện Của Chúng Tôi</h2>
          <p>
            Thành lập từ năm 2018, SweetStore bắt đầu từ một cửa hàng nhỏ với
            ước mơ mang đến cho người tiêu dùng Việt Nam những sản phẩm chất
            lượng với giá cả hợp lý.
          </p>
          <p>
            Qua nhiều năm phát triển, chúng tôi đã mở rộng thành chuỗi cửa hàng
            trực tuyến, phục vụ hàng nghìn khách hàng trên khắp cả nước. Mỗi sản
            phẩm chúng tôi cung cấp đều được lựa chọn kỹ lưỡng và kiểm tra chất
            lượng nghiêm ngặt.
          </p>
          <p>
            Chúng tôi tin rằng, niềm vui của khách hàng chính là thành công lớn
            nhất của SweetStore.
          </p>
        </StoryContent>
        <StoryImage>Hành Trình Phát Triển</StoryImage>
      </StorySection>

      <FeaturesGrid>
        <FeatureCard>
          <FeatureIcon>
            <Target size={32} />
          </FeatureIcon>
          <FeatureTitle>Tầm Nhìn</FeatureTitle>
          <FeatureDescription>
            Trở thành địa chỉ mua sắm trực tuyến đáng tin cậy hàng đầu Việt Nam,
            luôn tiên phong trong công nghệ và dịch vụ khách hàng.
          </FeatureDescription>
        </FeatureCard>

        <FeatureCard>
          <FeatureIcon>
            <Award size={32} />
          </FeatureIcon>
          <FeatureTitle>Sứ Mệnh</FeatureTitle>
          <FeatureDescription>
            Cung cấp sản phẩm chất lượng cao với giá cả cạnh tranh, mang đến
            trải nghiệm mua sắm tuyệt vời cho mọi khách hàng.
          </FeatureDescription>
        </FeatureCard>

        <FeatureCard>
          <FeatureIcon>
            <Heart size={32} />
          </FeatureIcon>
          <FeatureTitle>Giá Trị Cốt Lõi</FeatureTitle>
          <FeatureDescription>
            Chính trực - Chất lượng - Sáng tạo - Tận tâm. Đây là những giá trị
            chúng tôi luôn duy trì và phát huy.
          </FeatureDescription>
        </FeatureCard>
      </FeaturesGrid>

      <TeamSection>
        <SectionTitle>Đội Ngũ Của Chúng Tôi</SectionTitle>
        <TeamGrid>
          <TeamMember>
            <MemberImage>NV</MemberImage>
            <MemberName>Nguyễn Văn An</MemberName>
            <MemberRole>CEO & Founder</MemberRole>
            <MemberBio>
              Với 10 năm kinh nghiệm trong ngành bán lẻ, An là người dẫn dắt và
              định hướng chiến lược phát triển cho SweetStore.
            </MemberBio>
          </TeamMember>

          <TeamMember>
            <MemberImage>TT</MemberImage>
            <MemberName>Trần Thị Bích</MemberName>
            <MemberRole>Giám đốc Marketing</MemberRole>
            <MemberBio>
              Chuyên gia marketing với nhiều chiến dịch thành công, Bích mang
              đến những ý tưởng sáng tạo cho thương hiệu.
            </MemberBio>
          </TeamMember>

          <TeamMember>
            <MemberImage>LV</MemberImage>
            <MemberName>Lê Văn Cường</MemberName>
            <MemberRole>Trưởng phòng Kinh doanh</MemberRole>
            <MemberBio>
              Với kinh nghiệm quản lý chuỗi cung ứng, Cường đảm bảo sản phẩm
              luôn có sẵn và chất lượng ổn định.
            </MemberBio>
          </TeamMember>

          <TeamMember>
            <MemberImage>PT</MemberImage>
            <MemberName>Phạm Thị Dung</MemberName>
            <MemberRole>Chuyên viên CSKH</MemberRole>
            <MemberBio>
              Luôn nhiệt tình và tận tâm, Dung là cầu nối quan trọng giữa
              SweetStore và khách hàng.
            </MemberBio>
          </TeamMember>
        </TeamGrid>
      </TeamSection>
    </Container>
  );
};

export default About;
