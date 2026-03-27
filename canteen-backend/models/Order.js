// In-memory model for Orders

const DUMMY_ORDERS = [
  { id: 'ORD-001', canteenId: 'c2', userId: 'u1', items: [{ name: 'Masala Dosa', qty: 2 }, { name: 'Cold Coffee', qty: 1 }], status: 'pending', total: 190 },
  { id: 'ORD-002', canteenId: 'c1', userId: 'u2', items: [{ name: 'Paneer Butter Masala', qty: 1 }], status: 'pending', total: 120 },
];

let orders = [...DUMMY_ORDERS];

export default {
  getAll: () => [...orders].reverse(), // Newest first
  getByCanteen: (canteenId) => orders.filter(o => o.canteenId === canteenId).reverse(),
  getByUser: (userId) => orders.filter(o => o.userId === userId).reverse(),
  getById: (id) => orders.find(order => order.id === id),
  add: (orderData) => {
    const newOrder = {
      ...orderData,
      id: `ORD-${Date.now().toString().slice(-5)}`,
      status: 'pending' // default status
    };
    orders.push(newOrder);
    return newOrder;
  },
  updateStatus: (id, status) => {
    const order = orders.find(order => order.id === id);
    if (order) {
      order.status = status;
      return order;
    }
    return null;
  }
};
