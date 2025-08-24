import type { MenuCategory, MenuItem } from '@/types';
import { Coffee, Cookie, GlassWater, Grape, IceCream, Soup } from 'lucide-react';

interface MenuData {
  savory: MenuCategory;
  desserts: MenuCategory;
  hot_beverages: MenuCategory;
  cold_beverages: MenuCategory;
  frappes: MenuCategory;
  smoothies: MenuCategory;
}

export const menu: MenuData = {
  savory: {
    title: 'Savory & Halal',
    description: 'Hearty and flavorful dishes, prepared with the finest halal ingredients.',
    icon: Soup,
    items: [
      { id: 'sav1', name: 'Spiced Lamb Pastry', description: 'Flaky pastry filled with spiced ground lamb and herbs.', price: 8.50, image: 'https://placehold.co/600x400.png', dataAiHint: 'lamb pastry' },
      { id: 'sav2', name: 'Chicken & Olive Tagine', description: 'Slow-cooked chicken with preserved lemons and olives.', price: 15.00, image: 'https://placehold.co/600x400.png', dataAiHint: 'chicken tagine' },
      { id: 'sav3', name: 'Halloumi & Fig Salad', description: 'Grilled halloumi cheese with fresh figs and a pomegranate vinaigrette.', price: 12.00, image: 'https://placehold.co/600x400.png', dataAiHint: 'halloumi salad' },
    ],
  },
  desserts: {
    title: 'Traditional Desserts',
    description: 'Sweet endings inspired by centuries of tradition.',
    icon: Cookie,
    items: [
      { id: 'des1', name: 'Baklava', description: 'Layers of filo pastry with chopped nuts, sweetened with honey syrup.', price: 6.00, image: 'https://placehold.co/600x400.png', dataAiHint: 'baklava' },
      { id: 'des2', name: 'Knafeh', description: 'Spun pastry soaked in syrup, layered with cheese, and topped with pistachios.', price: 7.50, image: 'https://placehold.co/600x400.png', dataAiHint: 'knafeh' },
      { id: 'des3', name: 'Umm Ali', description: 'A rich bread pudding with milk, cream, nuts, and raisins.', price: 7.00, image: 'https://placehold.co/600x400.png', dataAiHint: 'bread pudding' },
    ],
  },
  hot_beverages: {
    title: 'Hot Beverages',
    description: 'Warm and comforting drinks to soothe the soul.',
    icon: Coffee,
    items: [
      { id: 'hot1', name: 'Turkish Coffee', description: 'Strong, unfiltered coffee brewed in a traditional cezve.', price: 4.50, image: 'https://placehold.co/600x400.png', dataAiHint: 'turkish coffee' },
      { id: 'hot2', name: 'Spiced Chai Latte', description: 'Black tea infused with aromatic spices and steamed milk.', price: 5.50, image: 'https://placehold.co/600x400.png', dataAiHint: 'chai latte' },
      { id: 'hot3', name: 'Mint Tea', description: 'Fresh mint leaves steeped in hot water, a refreshing classic.', price: 3.50, image: 'https://placehold.co/600x400.png', dataAiHint: 'mint tea' },
    ],
  },
  cold_beverages: {
    title: 'Cold Beverages',
    description: 'Crisp and refreshing drinks to quench your thirst.',
    icon: GlassWater,
    items: [
      { id: 'cld1', name: 'Iced Hibiscus Tea', description: 'A vibrant, tart tea made from hibiscus flowers, served over ice.', price: 4.00, image: 'https://placehold.co/600x400.png', dataAiHint: 'hibiscus tea' },
      { id: 'cld2', name: 'Lemonade with Rosewater', description: 'Classic lemonade with a fragrant hint of rosewater.', price: 4.50, image: 'https://placehold.co/600x400.png', dataAiHint: 'lemonade' },
      { id: 'cld3', name: 'Almond Milk Iced Latte', description: 'Espresso and chilled almond milk served over ice.', price: 5.50, image: 'https://placehold.co/600x400.png', dataAiHint: 'iced latte' },
    ],
  },
  frappes: {
    title: 'Frappes',
    description: 'Icy, blended coffee creations for a cool indulgence.',
    icon: IceCream,
    items: [
      { id: 'frp1', name: 'Classic Greek Frappe', description: 'Foamy iced coffee made from instant coffee, water, sugar, and milk.', price: 5.00, image: 'https://placehold.co/600x400.png', dataAiHint: 'greek frappe' },
      { id: 'frp2', name: 'Caramel Frappe', description: 'A sweet blend of coffee, milk, ice, and caramel syrup.', price: 6.00, image: 'https://placehold.co/600x400.png', dataAiHint: 'caramel frappe' },
      { id: 'frp3', name: 'Mocha Frappe', description: 'An icy mix of coffee and chocolate, topped with whipped cream.', price: 6.00, image: 'https://placehold.co/600x400.png', dataAiHint: 'mocha frappe' },
    ],
  },
  smoothies: {
    title: 'Smoothies',
    description: 'Healthy and delicious fruit blends, packed with flavor.',
    icon: Grape,
    items: [
      { id: 'smt1', name: 'Date & Banana Smoothie', description: 'A creamy blend of dates, banana, yogurt, and a touch of cinnamon.', price: 7.00, image: 'https://placehold.co/600x400.png', dataAiHint: 'date smoothie' },
      { id: 'smt2', name: 'Mango & Cardamom Lassi', description: 'A yogurt-based smoothie with sweet mango and a hint of cardamom.', price: 6.50, image: 'https://placehold.co/600x400.png', dataAiHint: 'mango lassi' },
      { id: 'smt3', name: 'Pomegranate & Berry Blast', description: 'A vibrant mix of pomegranate juice, mixed berries, and a splash of orange.', price: 7.50, image: 'https://placehold.co/600x400.png', dataAiHint: 'berry smoothie' },
    ],
  },
};
