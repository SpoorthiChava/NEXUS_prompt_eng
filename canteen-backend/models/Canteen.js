// In-memory model for Canteens

const DUMMY_CANTEENS = [
  {
    id: 'c1',
    name: 'North Canteen',
    description: 'Specializing in North Indian meals and quick snacks.',
    image: 'https://images.unsplash.com/photo-1590846406792-0adc7f92fa74?w=500&q=80',
    phone: '9876543210'
  },
  {
    id: 'c2',
    name: 'South Canteen',
    description: 'Authentic South Indian thalis, dosas, and filter coffee.',
    image: 'https://images.unsplash.com/photo-1628294895950-9805252327bc?w=500&q=80',
    phone: '9876543211'
  },
  {
    id: 'c3',
    name: 'Library Cafe',
    description: 'Beverages, sandwiches, and bakery items.',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500&q=80',
    phone: '9876543212'
  }
];

let canteens = [...DUMMY_CANTEENS];

export default {
  getAll: () => canteens,
  getById: (id) => canteens.find(c => c.id === id),
  add: (canteenData) => {
    const newCanteen = {
      ...canteenData,
      id: `c${Date.now()}`,
      image: canteenData.image || 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500&q=80'
    };
    canteens.push(newCanteen);
    return newCanteen;
  }
};
