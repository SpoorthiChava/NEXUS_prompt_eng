export const DUMMY_CANTEENS = [
  {
    id: 'c1',
    name: 'North Canteen',
    description: 'Specializing in North Indian meals and quick snacks.',
    image: 'https://images.unsplash.com/photo-1590846406792-0adc7f92fa74?w=500&q=80',
  },
  {
    id: 'c2',
    name: 'South Canteen',
    description: 'Authentic South Indian thalis, dosas, and filter coffee.',
    image: 'https://images.unsplash.com/photo-1628294895950-9805252327bc?w=500&q=80',
  },
  {
    id: 'c3',
    name: 'Library Cafe',
    description: 'Beverages, sandwiches, and bakery items.',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500&q=80',
  }
];

export const DUMMY_MENU = [
  { id: 'm1', canteenId: 'c1', name: 'Paneer Butter Masala', description: 'Rich paneer curry with buttery tomato sauce.', price: 120, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc0?w=500&q=80', isSpecial: true },
  { id: 'm2', canteenId: 'c1', name: 'Aloo Paratha', description: 'Stuffed potato flatbread, served with curd.', price: 50, image: 'https://images.unsplash.com/photo-1506802913710-11f2f09a54f6?w=500&q=80', isSpecial: false },
  { id: 'm3', canteenId: 'c2', name: 'Masala Dosa', description: 'Crispy crepe with spiced potato filling.', price: 60, image: 'https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?w=500&q=80', isSpecial: true },
  { id: 'm4', canteenId: 'c2', name: 'Idli Sambar', description: 'Steamed rice cakes with lentil soup.', price: 40, image: 'https://images.unsplash.com/photo-1589301773012-07611abed2cd?w=500&q=80', isSpecial: false },
  { id: 'm5', canteenId: 'c3', name: 'Cold Coffee', description: 'Chilled sweet coffee with milk.', price: 70, image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&q=80', isSpecial: false },
  { id: 'm6', canteenId: 'c3', name: 'Veg Sandwich', description: 'Grilled sandwich with fresh veggies.', price: 50, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80', isSpecial: false },
];

export const DUMMY_ORDERS = [
  { id: 'ORD-001', items: [{ name: 'Masala Dosa', qty: 2 }, { name: 'Cold Coffee', qty: 1 }], status: 'pending', total: 190 },
  { id: 'ORD-002', items: [{ name: 'Paneer Butter Masala', qty: 1 }], status: 'pending', total: 120 },
];
