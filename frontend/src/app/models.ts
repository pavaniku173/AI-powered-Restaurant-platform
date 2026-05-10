export interface MenuItem {
  id?: string;
  name: string;
  description: string;
  price: number;
  category: string;
  available: boolean;
}

export interface CartItem extends MenuItem {
  cartId: string;
  quantity: number;
  toppings: string[];
  preferences: string;
}

export interface OrderLine {
  menuItemId: string;
  name: string;
  quantity: number;
  price: number;
  toppings: string[];
  preferences: string;
}

export interface RestaurantOrder {
  id?: string;
  customerName: string;
  phone: string;
  items: OrderLine[];
  total?: number;
  status?: 'NEW' | 'CONFIRMED' | 'PREPARING' | 'READY' | 'COMPLETED' | 'CANCELLED';
  createdAt?: string;
}
