export type Banner = {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  link: string;
  type: "vegetable" | "fruit" | "ocean" | "underwater";
  priority?: number;
  isActive?: boolean;
};

export const banners: Banner[] = [
{

    id: 1,

    title: "Vườn rau sạch mỗi ngày",

    subtitle: "Tươi ngon từ nông trại hữu cơ",

    image: "https://images.unsplash.com/photo-1461354464878-ad92f492a5a0?auto=format&fit=crop&w=1600&q=80",

    link: "/products?category=vegetable",

    type: "vegetable",

    priority: 1,

    isActive: true

  },

  {

    id: 2,

    title: "Trái cây tươi ngon tự nhiên",

    subtitle: "Ngọt lành từ vườn cây ăn quả",

    image: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&w=1600&q=80",

    link: "/products?category=fruit",

    type: "fruit",

    priority: 2,

    isActive: true

  },

  {

    id: 3,

    title: "Hương vị từ biển cả",

    subtitle: "Nguồn thực phẩm sạch từ đại dương",

    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",

    link: "/products?category=seafood",

    type: "ocean",

    priority: 3,

    isActive: true

  },

  {

    id: 4,

    title: "Khám phá thế giới đại dương",

    subtitle: "Tươi mát - tự nhiên - bổ dưỡng",

    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1600&q=80",

    link: "/products?category=seafood",

    type: "underwater",

    priority: 4,

    isActive: true

  }
];