export type Category = "Protein" | "Vitamins" | "Creatine" | "Energy" | "BCAA" | "Accessories" | "Oats";

export interface Product {
  id: string;
  name: string;
  price: number;
  salePrice?: number;
  image: string;
  description: string;
  category: Category;
  onSale: boolean;
  rating?: number;
  reviewCount?: number;
  stock?: number;
  createdAt?: any;
  updatedAt?: any;
}
