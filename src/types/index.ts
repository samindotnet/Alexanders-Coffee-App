import type { LucideIcon } from "lucide-react";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  dataAiHint: string;
}

export interface MenuCategory {
  title: string;
  description: string;
  icon: LucideIcon;
  items: MenuItem[];
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: Date;
}

export interface Cart {
    items: CartItem[];
}
