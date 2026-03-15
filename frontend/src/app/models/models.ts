export interface User {
  id: number; name: string; email: string; role: 'owner'|'buyer';
}
export interface Product {
  id: number; name: string; price: number;
  description: string; image: string|null; image_url: string|null; category: string;
}
export interface CartItem { product: Product; quantity: number; }
export interface OrderItem {
  id?: number; order_id?: 
  number; product_id: number;
  product_name: string; 
  quantity: number; 
  price: number; 
  image_url?: string|null;
}
export interface Order {
  id: number; user_id?: number; 
  total_price: number;
  status: 'Pending'|'Preparing'|'Delivered'; 
  created_at: string;
  buyer_name?: string; 
  buyer_email?: string; 
  items: OrderItem[];
  special_instructions?: string;
}
export interface AuthResponse { message: string; token: string; user: User; }
