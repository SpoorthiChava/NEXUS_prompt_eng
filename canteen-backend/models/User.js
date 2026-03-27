// In-memory model for Users

let users = [];

export default {
  getAll: () => users,
  getByName: (name) => users.find(u => u.name === name),
  getByPhone: (phone) => users.find(u => u.phone === phone),
  add: (userData) => {
    const newUser = {
      ...userData,
      id: `u${Date.now()}`
    };
    users.push(newUser);
    return newUser;
  }
};
