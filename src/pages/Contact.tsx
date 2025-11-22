import React, { useState } from "react";
import styled from "styled-components";
import { Phone, Mail, MapPin, Send, Clock, MessageCircle } from "lucide-react";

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
  gap: 4rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ContactInfo = styled.div`
  h2 {
    color: #333;
    margin-bottom: 2rem;
    font-size: 2rem;
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1.5rem;
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-3px);
  }
`;

const ContactIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
`;

const ContactContent = styled.div`
  h3 {
    margin: 0 0 0.5rem 0;
    color: #333;
    font-size: 1.2rem;
  }

  p {
    margin: 0;
    color: #666;
    line-height: 1.5;
  }

  a {
    color: #667eea;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const ContactForm = styled.form`
  background: white;
  padding: 2.5rem;
  border-radius: 20px;
  box-shadow: 0 4px 25px rgba(0, 0, 0, 0.1);
`;

const FormTitle = styled.h2`
  color: #333;
  margin-bottom: 2rem;
  font-size: 2rem;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  color: #333;
  font-weight: 500;
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem;
  border: 2px solid #e9ecef;
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 1rem;
  border: 2px solid #e9ecef;
  border-radius: 10px;
  font-size: 1rem;
  resize: vertical;
  min-height: 150px;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1.2rem 2rem;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const MapSection = styled.div`
  margin-top: 3rem;
`;

const MapPlaceholder = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  height: 300px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
  font-weight: bold;
`;

const BusinessHours = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  margin-top: 2rem;
`;

const HoursTitle = styled.h3`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #333;
  margin-bottom: 1rem;
`;

const HoursList = styled.div`
  display: grid;
  gap: 0.5rem;
`;

const HourItem = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid #f1f3f4;

  &:last-child {
    border-bottom: none;
  }
`;

const Day = styled.span`
  color: #666;
`;

const Time = styled.span`
  color: #e74c3c;
  font-weight: 500;
`;

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Giả lập gửi form
    setTimeout(() => {
      console.log("Form submitted:", formData);
      alert(
        "Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong thời gian sớm nhất."
      );
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setIsSubmitting(false);
    }, 2000);
  };

  const businessHours = [
    { day: "Thứ 2 - Thứ 6", time: "8:00 - 20:00" },
    { day: "Thứ 7", time: "8:00 - 18:00" },
    { day: "Chủ nhật", time: "8:00 - 16:00" },
  ];

  return (
    <Container>
      <Header>
        <Title>Liên Hệ Với Chúng Tôi</Title>
        <Subtitle>Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn</Subtitle>
      </Header>

      <ContentGrid>
        <ContactInfo>
          <h2>Thông Tin Liên Hệ</h2>

          <ContactItem>
            <ContactIcon>
              <Phone size={24} />
            </ContactIcon>
            <ContactContent>
              <h3>Điện Thoại</h3>
              <p>
                Hotline: <a href="tel:+84123456789">+84 123 456 789</a>
              </p>
              <p>
                Hỗ trợ: <a href="tel:+84987654321">+84 987 654 321</a>
              </p>
            </ContactContent>
          </ContactItem>

          <ContactItem>
            <ContactIcon>
              <Mail size={24} />
            </ContactIcon>
            <ContactContent>
              <h3>Email</h3>
              <p>
                Liên hệ:{" "}
                <a href="mailto:contact@sweetstore.com">
                  contact@sweetstore.com
                </a>
              </p>
              <p>
                Hỗ trợ:{" "}
                <a href="mailto:support@sweetstore.com">
                  support@sweetstore.com
                </a>
              </p>
            </ContactContent>
          </ContactItem>

          <ContactItem>
            <ContactIcon>
              <MapPin size={24} />
            </ContactIcon>
            <ContactContent>
              <h3>Địa Chỉ</h3>
              <p>123 Đường Nguyễn Văn Linh, Quận 1</p>
              <p>Thành phố Hồ Chí Minh, Việt Nam</p>
            </ContactContent>
          </ContactItem>

          <ContactItem>
            <ContactIcon>
              <MessageCircle size={24} />
            </ContactIcon>
            <ContactContent>
              <h3>Mạng Xã Hội</h3>
              <p>
                Facebook: <a href="#">SweetStore Official</a>
              </p>
              <p>
                Zalo: <a href="#">SweetStore Support</a>
              </p>
            </ContactContent>
          </ContactItem>

          <BusinessHours>
            <HoursTitle>
              <Clock size={20} />
              Giờ Làm Việc
            </HoursTitle>
            <HoursList>
              {businessHours.map((item, index) => (
                <HourItem key={index}>
                  <Day>{item.day}</Day>
                  <Time>{item.time}</Time>
                </HourItem>
              ))}
            </HoursList>
          </BusinessHours>

          <MapSection>
            <h3 style={{ marginBottom: "1rem", color: "#333" }}>
              Vị Trí Của Chúng Tôi
            </h3>
            <MapPlaceholder>Bản Đồ Google Maps</MapPlaceholder>
          </MapSection>
        </ContactInfo>

        <ContactForm onSubmit={handleSubmit}>
          <FormTitle>Gửi Tin Nhắn Cho Chúng Tôi</FormTitle>

          <FormGroup>
            <Label htmlFor="name">Họ và Tên *</Label>
            <Input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Nhập họ và tên của bạn"
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="email">Email *</Label>
            <Input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Nhập địa chỉ email"
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="phone">Số Điện Thoại</Label>
            <Input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Nhập số điện thoại"
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="subject">Tiêu Đề</Label>
            <Input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Nhập tiêu đề tin nhắn"
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="message">Nội Dung Tin Nhắn *</Label>
            <TextArea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Nhập nội dung chi tiết..."
            />
          </FormGroup>

          <SubmitButton type="submit" disabled={isSubmitting}>
            <Send size={20} />
            {isSubmitting ? "Đang gửi..." : "Gửi Tin Nhắn"}
          </SubmitButton>
        </ContactForm>
      </ContentGrid>
    </Container>
  );
};

export default Contact;
