import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { authService } from "../services/authService";
import { useNavigate } from "react-router-dom";
import { User, Lock, Mail, Eye, EyeOff } from "lucide-react";

const LoginContainer = styled.div`
  max-width: 400px;
  margin: 50px auto;
  padding: 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h2`
  text-align: center;
  color: #333;
  margin-bottom: 2rem;
  font-size: 1.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const InputGroup = styled.div`
  position: relative;
`;

const Input = styled.input`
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

  &::placeholder {
    color: #999;
  }
`;

const InputIcon = styled.div`
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #666;
`;

const PasswordToggle = styled.button`
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #666;
  cursor: pointer;
  padding: 0.25rem;

  &:hover {
    color: #333;
  }
`;

const Button = styled.button`
  padding: 0.75rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &:hover {
    background: #5a6fd8;
    transform: translateY(-2px);
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
    transform: none;
  }
`;

const ErrorMessage = styled.div`
  background: #ffe6e6;
  color: #d63031;
  padding: 0.75rem;
  border-radius: 8px;
  text-align: center;
  margin-bottom: 1rem;
  border: 1px solid #ffcccc;
`;

const SuccessMessage = styled.div`
  background: #e6ffe6;
  color: #28a745;
  padding: 0.75rem;
  border-radius: 8px;
  text-align: center;
  margin-bottom: 1rem;
  border: 1px solid #b3ffb3;
`;

const SwitchText = styled.p`
  text-align: center;
  margin-top: 1rem;
  color: #666;
`;

const SwitchButton = styled.button`
  background: none;
  border: none;
  color: #667eea;
  cursor: pointer;
  text-decoration: underline;
  font-size: inherit;
  font-weight: 500;

  &:hover {
    color: #5a6fd8;
  }
`;

const Divider = styled.div`
  text-align: center;
  margin: 1rem 0;
  color: #666;
  position: relative;

  &::before,
  &::after {
    content: "";
    position: absolute;
    top: 50%;
    width: 45%;
    height: 1px;
    background: #e9ecef;
  }

  &::before {
    left: 0;
  }

  &::after {
    right: 0;
  }
`;

const DemoAccounts = styled.div`
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
  margin-top: 1rem;
`;

const DemoTitle = styled.h4`
  margin-bottom: 0.5rem;
  color: #333;
  font-size: 0.9rem;
`;

const DemoAccount = styled.div`
  font-size: 0.8rem;
  color: #666;
  margin-bottom: 0.25rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

const LoadingSpinner = styled.div`
  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
`;

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  // TỰ ĐỘNG CHUYỂN HƯỚNG NẾU ĐÃ ĐĂNG NHẬP
  useEffect(() => {
    const user = authService.getCurrentUser();
    if (user) {
      navigate("/products");
    }
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    // Validate cơ bản
    if (!email || !password) {
      setError("Vui lòng điền đầy đủ thông tin");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Mật khẩu phải có ít nhất 6 ký tự");
      setLoading(false);
      return;
    }

    try {
      let result;

      if (isLogin) {
        result = await authService.login(email, password);
      } else {
        result = await authService.register(email, password);
      }

      if (result.success) {
        setSuccess(`🎉 ${isLogin ? "Đăng nhập" : "Đăng ký"} thành công!`);
        setTimeout(() => {
          navigate("/products");
        }, 1000);
      } else {
        setError(result.error || "Có lỗi xảy ra");
      }
    } catch (err: any) {
      setError("Có lỗi xảy ra: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const fillDemoAccount = (demoEmail: string, demoPassword: string) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
  };

  return (
    <LoginContainer>
      <Title>
        <User size={24} />
        {isLogin ? "Đăng Nhập" : "Đăng Ký"}
      </Title>

      {error && <ErrorMessage>❌ {error}</ErrorMessage>}
      {success && <SuccessMessage>✅ {success}</SuccessMessage>}

      <Form onSubmit={handleSubmit}>
        <InputGroup>
          <InputIcon>
            <Mail size={20} />
          </InputIcon>
          <Input
            type="email"
            placeholder="Email của bạn"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </InputGroup>

        <InputGroup>
          <InputIcon>
            <Lock size={20} />
          </InputIcon>
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Mật khẩu"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
          <PasswordToggle
            type="button"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </PasswordToggle>
        </InputGroup>

        <Button type="submit" disabled={loading}>
          {loading ? (
            <>
              <LoadingSpinner />
              Đang xử lý...
            </>
          ) : (
            <>{isLogin ? "🔐 Đăng Nhập" : "📝 Đăng Ký"}</>
          )}
        </Button>
      </Form>

      <Divider>hoặc</Divider>

      <DemoAccounts>
        <DemoTitle>Tài khoản demo (click để điền):</DemoTitle>
        <DemoAccount>
          <SwitchButton
            type="button"
            onClick={() => fillDemoAccount("demo@example.com", "123456")}
          >
            demo@example.com / 123456
          </SwitchButton>
        </DemoAccount>
        <DemoAccount>
          <SwitchButton
            type="button"
            onClick={() => fillDemoAccount("test@example.com", "123456")}
          >
            test@example.com / 123456
          </SwitchButton>
        </DemoAccount>
      </DemoAccounts>

      <SwitchText>
        {isLogin ? "Chưa có tài khoản? " : "Đã có tài khoản? "}
        <SwitchButton
          type="button"
          onClick={() => {
            setIsLogin(!isLogin);
            setError("");
            setSuccess("");
          }}
        >
          {isLogin ? "Đăng ký ngay" : "Đăng nhập"}
        </SwitchButton>
      </SwitchText>
    </LoginContainer>
  );
};

export default Login;
