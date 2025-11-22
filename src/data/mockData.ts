import { Product } from "../types";

export const mockProducts: Product[] = [
  {
    id: "cake_001",
    name: "Bánh Tiramisu Classic",
    price: 120000,
    originalPrice: 150000,
    image:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop",
    description:
      "Bánh tiramisu Ý với lớp mascarpone mềm mịn, cà phê thơm lừng và bột cacao đắng nhẹ. Hương vị đậm đà khó quên.",
    category: "bánh",
    inStock: true,
    rating: 4.8,
    reviewCount: 156,
    tags: ["bánh Ý", "tiramisu", "mascarpone"],
  },
  {
    id: "candy_001",
    name: "Kẹo Cao Su Bạc Hà",
    price: 25000,
    originalPrice: 30000,
    image:
      "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400&h=300&fit=crop",
    description:
      "Kẹo cao su hương bạc hà the mát, thơm miệng kéo dài. Giúp hơi thở thơm mát suốt cả ngày.",
    category: "kẹo",
    inStock: true,
    rating: 4.3,
    reviewCount: 89,
    tags: ["kẹo cao su", "bạc hà", "thơm miệng"],
  },
  {
    id: "cake_002",
    name: "Bánh Donut Socola",
    price: 35000,
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=300&fit=crop",
    description:
      "Bánh donut mềm xốp phủ socola ngọt ngào, rắc hạt cốm nhiều màu sắc. Hoàn hảo cho bữa sáng.",
    category: "bánh",
    inStock: true,
    rating: 4.5,
    reviewCount: 203,
    tags: ["donut", "socola", "bánh mì ngọt"],
  },
  {
    id: "candy_002",
    name: "Kẹo Cứng Đa Vị Trái Cây",
    price: 18000,
    originalPrice: 22000,
    image:
      "https://images.unsplash.com/photo-1582058091505-87c6c0f13c73?w=400&h=300&fit=crop",
    description:
      "Bộ sưu tập kẹo cứng với 5 hương vị trái cây tự nhiên: dâu, cam, chanh, táo, nho. Mỗi viên là một trải nghiệm thú vị.",
    category: "kẹo",
    inStock: true,
    rating: 4.6,
    reviewCount: 134,
    tags: ["kẹo cứng", "đa vị", "trái cây"],
  },
  {
    id: "cake_003",
    name: "Bánh Kem Sinh Nhật Dâu Tây",
    price: 280000,
    originalPrice: 350000,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
    description:
      "Bánh kem tươi với lớp kem whipping mềm mịn, kết hợp dâu tây tươi ngọt ngào. Hoàn hảo cho các dịp sinh nhật.",
    category: "bánh",
    inStock: true,
    rating: 4.9,
    reviewCount: 278,
    tags: ["bánh kem", "sinh nhật", "dâu tây", "kem tươi"],
  },
  {
    id: "candy_003",
    name: "Socola Hạnh Nhân Đắng",
    price: 75000,
    originalPrice: 90000,
    image:
      "https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=400&h=300&fit=crop",
    description:
      "Socola đắng cao cấp kết hợp hạnh nhân rang giòn. Vị đắng nhẹ hòa quyện cùng vị béo của hạnh nhân.",
    category: "kẹo",
    inStock: false,
    rating: 4.7,
    reviewCount: 189,
    tags: ["socola", "hạnh nhân", "cao cấp"],
  },
  {
    id: "cake_004",
    name: "Bánh Quy Bơ Sữa",
    price: 42000,
    image:
      "https://images.unsplash.com/photo-1558961360-4b10e2dbe5c4?w=400&h=300&fit=crop",
    description:
      "Bánh quy bơ sữa giòn tan, thơm mùi bơ vàng đặc trưng. Vị ngọt vừa phải, thích hợp cho mọi lứa tuổi.",
    category: "bánh",
    inStock: true,
    rating: 4.4,
    reviewCount: 167,
    tags: ["bánh quy", "bơ sữa", "giòn tan"],
  },
  {
    id: "candy_004",
    name: "Kẹo Dẻo Gấu Đa Sắc",
    price: 32000,
    originalPrice: 38000,
    image:
      "https://images.unsplash.com/photo-1582058091505-87c6c0f13c73?w=400&h=300&fit=crop",
    description:
      "Kẹo dẻo hình chú gấu ngộ nghĩnh với nhiều màu sắc và hương vị trái cây khác nhau. Mềm dẻo và thơm ngon.",
    category: "kẹo",
    inStock: true,
    rating: 4.2,
    reviewCount: 98,
    tags: ["kẹo dẻo", "gấu", "đa sắc", "trái cây"],
  },
];
