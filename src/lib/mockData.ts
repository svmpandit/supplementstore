import { Product } from "@/types/product";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "gainer-01",
    name: "Muscle Mass Gainer",
    price: 2390,
    salePrice: 2999,
    image: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=600&auto=format&fit=crop",
    description: "Protein Powder with L-Glutamine & Creatine Monohydrate. Formulated with high-quality imported ingredients to help athletes and bodybuilders gain mass fast.",
    category: "Protein",
    onSale: true,
    rating: 4.8,
    reviewCount: 124,
    stock: 25
  },
  {
    id: "oats-02",
    name: "Pintola Dark Chocolate Oats",
    price: 503,
    salePrice: 599,
    image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?q=80&w=600&auto=format&fit=crop",
    description: "High Protein Oats with Dark Chocolate flavor. 0% Refined Sugar, 25g Protein per serving, perfect for breakfast or pre-workout meals.",
    category: "Oats",
    onSale: true,
    rating: 4.5,
    reviewCount: 85,
    stock: 50
  },
  {
    id: "protein-03",
    name: "ATOM Whey Protein",
    price: 420,
    salePrice: 499,
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?q=80&w=600&auto=format&fit=crop",
    description: "Premium Whey Protein concentrate with digestive enzymes. 24g Protein per serving, helps in quick muscle recovery and muscle building.",
    category: "Protein",
    onSale: true,
    rating: 4.6,
    reviewCount: 92,
    stock: 40
  },
  {
    id: "creatine-04",
    name: "MuscleBlaze Creatine Monohydrate",
    price: 440,
    salePrice: 549,
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop",
    description: "Micronized Creatine Monohydrate for enhanced power and performance. Supports muscle gain, increases ATP production, and improves stamina.",
    category: "Creatine",
    onSale: true,
    rating: 4.7,
    reviewCount: 140,
    stock: 35
  },
  {
    id: "vitamins-05",
    name: "Premium Multivitamin Daily",
    price: 699,
    salePrice: 899,
    image: "https://images.unsplash.com/photo-1616671276441-2f2c277b8bf4?q=80&w=600&auto=format&fit=crop",
    description: "Daily multivitamin capsules rich in Zinc, Vitamin D3, C, and B-Complex. Supports immune system health and daily energy levels.",
    category: "Vitamins",
    onSale: true,
    rating: 4.4,
    reviewCount: 45,
    stock: 60
  },
  {
    id: "energy-06",
    name: "Pre-Workout Explosion BCAA",
    price: 1290,
    salePrice: 1599,
    image: "https://images.unsplash.com/photo-1546483875-5f01450a67bc?q=80&w=600&auto=format&fit=crop",
    description: "High energy pre-workout supplement with beta-alanine, caffeine, and citrulline malate. Intense focus and massive muscle pumps.",
    category: "Energy",
    onSale: true,
    rating: 4.9,
    reviewCount: 180,
    stock: 15
  }
];
