export interface Address {
  type: "home" | "work";
  street: string;
  city: string; // e.g. City name
  state: string; // e.g. "Maharashtra"
  pincode: string; // e.g. "422001"
  landmark?: string;
}

export interface User {
  id: string; // Firebase Auth UID
  email: string;
  name: string;
  phone: string;
  addresses: Address[];
  role: "customer" | "admin";
  created_at?: any;
  updated_at?: any;
}
