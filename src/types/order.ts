import { Address } from "./user";

export interface OrderItem {
  product_id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  user_id: string;
  items: OrderItem[];
  total: number;
  payment_status: "pending" | "paid" | "failed";
  order_status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  shipping_address: Address;
  payment_method: "razorpay" | "cod";
  transaction_id?: string;
  created_at?: any;
  updated_at?: any;
}
