export interface ProductReview {
  id: string;
  user_id: string;
  user_name?: string;
  product_id: string;
  rating: number; // 1-5
  comment: string;
  created_at?: any;
}
