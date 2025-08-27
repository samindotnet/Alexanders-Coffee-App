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
      { id: 'sav1', name: 'Smoked Brisket Panini', description: 'slices of halal smoked brisket, paired with gouda or Swiss', price: 11, image: 'https://spicedblog.com/wp-content/uploads/2016/01/Smoked-Brisket-Grilled-Cheese4-600x400.jpg', dataAiHint: 'panini brisket' },
      { id: 'sav2', name: 'Grilled Chicken Caprese Panini', description: 'ciabatta bread, grilled chicken, fresh mozzarella, basil pesto or leaves, tomato slices, balsamic drizzle', price: 9.00, image: 'https://littlefamilyadventure.com/wp-content/uploads/2014/01/chicken-caprese-panini-sandwich.jpg', dataAiHint: 'panini chicken' },
      { id: 'sav3', name:'Classic Chicken Caesar Salad', description:'Romaine lettuce, grilled chicken breast, parmesan, croutons, creamy caesar dressing', price: 10.50, image:'https://www.wyseguide.com/wp-content/uploads/2024/03/Chicken-Caesar-Salad-031-600x400.jpg',dataAiHint:'chicken caesar'},
      { id: 'sav4', name:'Mediterranean Salmon Salad', description:'Grilled or smoked salmon, mixed greens, cucumber, cherry tomatoes, red onion, feta, olive oil–lemon dressing.', price:12.50, image:'https://www.eatingbirdfood.com/wp-content/uploads/2022/02/mediterranean-salmon-salad-hero.jpg',dataAiHint:'salmon mediterranean'},
      { id: 'sav5', name:'Egg and Cheese with Chicken Sausage Sandwich', description:'Fluffy scrambled egg, melted cheddar, and savory chicken sausage patty on your choice of bagel, croissant, or brioche bun.', price: 7.50, image:'https://www.brakebush.com/wp-content/uploads/Chicken-Sausage-Bagel-Sandwich-500x500.jpg', dataAiHint:'egg sausage chicken'},
      { id: 'sav6', name:'Egg and Cheese with Beef Bacon Sandwich', description:'Fluffy scrambled egg, melted cheddar, and savory beef bacon strips on your choice of bagel, croissant, or brioche bun.', price: 7.50, image:'https://www.oliviascuisine.com/wp-content/uploads/2016/07/ny-bec.jpg', dataAiHint:'egg bacon beef'},
      { id: 'sav7', name:'Spinach and Feta Quiche', description:'savory custard with spinach, feta, and onions', price:7.50, image:'https://i1.wp.com/cdn.momsdish.com/wp-content/uploads/2022/08/Spinach-Quiche-Recipe-05-600x400.jpg?ssl=1&resize=1365%2C1365', dataAiHint:'quiche spinach feta'},
      {id: 'sav8',  name:'Chicken Mushroom Quiche', description:'savory custard with chicken, mushrooms, and onions', price:7.50, image:'https://www.tastyden.com/wp-content/uploads/2020/05/chicken-mushroom-quiche-baked-pakistani-e1589326580583.jpeg', dataAiHint:'quiche chicken mushroom'},
      {id: 'sav9',  name:'Smoked Salmon and Dill Quiche', description:'Smoked salmon, cream cheese swirls, and fresh dill — light but flavorful.', price: 9.5, image:'https://img.taste.com.au/indZWe6P/taste/2016/11/salmon-and-dill-quiche-67347-1.jpeg', dataAiHint:'quiche salmon dill'},
      {id: 'sav10', name:'Duck and Caramelized Onion Quiche', description:'Duck breast slices with caramelized onions, thyme, and Gruyère cheese in a flaky crust.', price: 10.50, image:'https://sdmntprwestus.oaiusercontent.com/files/00000000-8450-6230-9475-3d5d9918a28d/raw?se=2025-08-27T14%3A52%3A09Z&sp=r&sv=2024-08-04&sr=b&scid=a8a23cf9-743c-59f7-905e-e5cd6f49d3af&skoid=f28c0102-4d9d-4950-baf0-4a8e5f6cf9d4&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-08-26T21%3A19%3A09Z&ske=2025-08-27T21%3A19%3A09Z&sks=b&skv=2024-08-04&sig=eDy6zofMT0pxzHngd7w5ETH9IFo1E0c91qvtOePuN%2Bw%3D', dataAiHint:'quiche duck onion'}

    ],
  },
  desserts: {
    title: 'Traditional Desserts',
    description: 'Sweet endings inspired by centuries of tradition.',
    icon: Cookie,
    items: [
      {id:'des1',name:'Fudgy Brownies', description:'Our brownies are baked fresh in-house, rich and gooey with layers of real melted chocolate and chunks for the perfect fudgy bite', price: 5.50, image: 'https://img.buzzfeed.com/video-api-prod/assets/fafe8090b4f3434f80c33b6e4ce40e24/BFV21539_BestFudgyBrownies-ThumbB1080.jpg', dataAiHint:'brownies'},
      {id:'des2',name:'Lemon Bars', description:'Our lemon bars are baked on a buttery shortbread crust and topped with a zesty, tangy-sweet lemon filling, finished with a dusting of powdered sugar.', price:5.50,image:'https://cdn.apartmenttherapy.info/image/upload/f_jpg,q_auto:eco,c_fill,g_auto,w_1500,ar_1:1/k%2FPhoto%2FRecipes%2F2024-02-lemon-bars%2Flemon-bars-500',dataAiHint:'Lemon'},
      {id:'des3',name:'Blueberry Muffins', description:'Our blueberry muffins are baked fresh daily, bursting with juicy blueberries and topped with a light golden crust for the perfect sweet start to your day.', price:5.50, image:'https://sallysbakingaddiction.com/wp-content/uploads/2019/05/blueberry-muffin.jpg', dataAiHint:'Blueberry'},
      {id:'des4',name:'Banana Bread with Caramel', description:'Our caramel banana bread is moist and comforting, swirled with rich caramel for a sweet, buttery finish in every slice.',price:5.50,image:'https://www.tastesoflizzyt.com/wp-content/uploads/2023/01/salted-caramel-banana-bread_-28.jpg',dataAiHint:'Banana'}
    ],
  },
  hot_beverages: {
    title: 'Hot Beverages',
    description: 'Warm and comforting drinks to soothe the soul.',
    icon: Coffee,
    items: [
      { id: 'hot1', name: 'Turkish Coffee', description: 'Strong, unfiltered coffee brewed in a traditional cezve.', price: 4.50, image: 'https://livingthegourmet.com/wp-content/uploads/2022/08/Traditional-Turkish-Coffee-11.jpg', dataAiHint: 'turkish coffee' },
      { id: 'hot2', name: 'Spiced Chai Latte', description: 'Black tea infused with aromatic spices and steamed milk.', price: 5.50, image: 'https://www.brighteyedbaker.com/wp-content/uploads/2020/12/Chai-Latte-2.jpg', dataAiHint: 'chai latte' },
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
