// In-memory model for Menu initialized with Dummy Data

const DUMMY_MENU = [
  { id: 'm1', canteenId: 'c1', name: 'Paneer Butter Masala', description: 'Rich paneer curry with buttery tomato sauce.', price: 120, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc0?w=500&q=80', isSpecial: true },
  { id: 'm2', canteenId: 'c1', name: 'Aloo Paratha', description: 'Stuffed potato flatbread, served with curd.', price: 50, image: 'https://images.unsplash.com/photo-1506802913710-11f2f09a54f6?w=500&q=80', isSpecial: false },
  { id: 'm3', canteenId: 'c2', name: 'Masala Dosa', description: 'Crispy crepe with spiced potato filling.', price: 60, image: 'https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?w=500&q=80', isSpecial: true },
  { id: 'm4', canteenId: 'c2', name: 'Idli Sambar', description: 'Steamed rice cakes with lentil soup.', price: 40, image: 'https://images.unsplash.com/photo-1589301773012-07611abed2cd?w=500&q=80', isSpecial: false },
  { id: 'm5', canteenId: 'c3', name: 'Cold Coffee', description: 'Chilled sweet coffee with milk.', price: 70, image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&q=80', isSpecial: false },
  { id: 'm6', canteenId: 'c3', name: 'Veg Sandwich', description: 'Grilled sandwich with fresh veggies.', price: 50, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80', isSpecial: false },
];

let menu = [...DUMMY_MENU];

export default {
  getAll: () => menu,
  getById: (id) => menu.find(item => item.id === id),
  add: (item) => {
    const newItem = {
      ...item,
      id: `m${Date.now()}`,
    };
    menu.push(newItem);
    return newItem;
  },
  delete: (id) => {
    const initialLength = menu.length;
    menu = menu.filter(item => item.id !== id);
    return menu.length !== initialLength;
  },
  toggleSpecial: (id) => {
    const item = menu.find(item => item.id === id);
    if (item) {
      item.isSpecial = !item.isSpecial;
      return item;
    }
    return null;
  }
};
