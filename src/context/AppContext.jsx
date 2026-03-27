import React, { createContext, useState, useContext, useEffect, useCallback, useRef } from 'react';
import { DUMMY_CANTEENS } from '../data';

const AppContext = createContext();



export const AppProvider = ({ children }) => {
  const [role, setRole] = useState(() => {
    try { return localStorage.getItem('role'); } catch { return null; }
  });
  const [user, setUser] = useState(() => {
    try { 
      const stored = localStorage.getItem('user');
      return stored ? JSON.parse(stored) : null;
    } catch { return null; }
  });
  const [currentScreen, setCurrentScreen] = useState(() => {
    try { return localStorage.getItem('currentScreen') || 'RoleSelection'; } catch { return 'RoleSelection'; }
  });
  const [canteens, setCanteens] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const ordersRef = useRef([]); // To avoid dependency loop in fetchData
  const [cart, setCart] = useState({}); // { itemId: quantity }
  const [selectedCanteenId, setSelectedCanteenId] = useState(null);
  const [notification, setNotification] = useState(null);
  const [seenNotificationIds, setSeenNotificationIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('seenNotificationIds')) || [];
    } catch { return []; }
  });

  // Sync seen IDs with localStorage
  useEffect(() => {
    localStorage.setItem('seenNotificationIds', JSON.stringify(seenNotificationIds));
  }, [seenNotificationIds]);

  // Sync ref with state
  useEffect(() => { ordersRef.current = orders; }, [orders]);

  // Persistence
  useEffect(() => {
    if (role) localStorage.setItem('role', role);
    else localStorage.removeItem('role');
  }, [role]);

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('currentScreen', currentScreen);
  }, [currentScreen]);

  const checkNotifications = (newOrders) => {
    if (role !== 'student' || !user) return;
    
    newOrders.forEach(newOrder => {
      // Notify if it's the student's order, it's completed, and they haven't seen it yet
      if (newOrder.userId === user.id && newOrder.status === 'completed' && !seenNotificationIds.includes(newOrder.id)) {
        setNotification(`Your order ${newOrder.id} is ready! 🥣`);
        setSeenNotificationIds(prev => [...prev, newOrder.id]);
        setTimeout(() => setNotification(null), 8000);
      }
    });
  };

  // Fetch initial data
  const fetchData = async () => {
    try {
      const menuRes = await fetch('http://localhost:5000/api/menu');
      const canteenRes = await fetch('http://localhost:5000/api/canteens');
      
      let orderUrl = 'http://localhost:5000/api/orders';
      if (role === 'owner' && user?.canteenId) {
        orderUrl += `?canteenId=${user.canteenId}`;
      } else if (role === 'student' && user?.id) {
        orderUrl += `?userId=${user.id}`;
      }
      const orderRes = await fetch(orderUrl);
      
      if (menuRes.ok) setMenuItems(await menuRes.json());
      if (canteenRes.ok) {
        const data = await canteenRes.json();
        setCanteens(data.length > 0 ? data : DUMMY_CANTEENS);
      }
      
      if (orderRes.ok) {
        const nextOrders = await orderRes.json();
        checkNotifications(nextOrders);
        setOrders(nextOrders);
      }
    } catch (err) {
      console.error('Failed to fetch data', err);
      if (canteens.length === 0) setCanteens(DUMMY_CANTEENS);
    } finally {
      setLoading(false);
    }
  };

  const updateCanteens = async () => {
    const res = await fetch('http://localhost:5000/api/canteens');
    if (res.ok) setCanteens(await res.json());
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, [role, user]); // Removed orders from here!

  // Navigation functions
  const navigate = useCallback((screen, params = {}) => {
    if (params.canteenId) setSelectedCanteenId(params.canteenId);
    setCurrentScreen(screen);
  }, []);

  const goBack = useCallback(() => {
    if (currentScreen === 'SignUp') {
      setRole(null);
      navigate('RoleSelection');
    }
    else if (currentScreen === 'MenuScreen') navigate('CanteenSelection');
    else if (currentScreen === 'CartScreen') navigate('MenuScreen');
    else if (currentScreen === 'PaymentSuccess') navigate('CanteenSelection');
    else if (currentScreen === 'ManageMenu' || currentScreen === 'ViewOrders' || currentScreen === 'PastOrders') navigate('Dashboard');
    else navigate('RoleSelection');
  }, [currentScreen, navigate]);

  const logout = useCallback(() => {
    setRole(null);
    setUser(null);
    setCart({});
    setSeenNotificationIds([]);
    navigate('RoleSelection');
  }, [navigate]);

  // Auth operations
  const register = useCallback(async (userData) => {
    const res = await fetch('http://localhost:5000/api/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...userData, role })
    });
    if (res.ok) {
      const newUser = await res.json();
      setUser(newUser);
      return newUser;
    }
    const data = await res.json();
    throw new Error(data.message || 'Registration failed');
  }, [role]);

  const login = useCallback(async (userData) => {
    const res = await fetch('http://localhost:5000/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...userData, role })
    });
    if (res.ok) {
      const user = await res.json();
      setUser(user);
      return user;
    }
    const data = await res.json();
    throw new Error(data.message || 'Login failed');
  }, [role]);

  // Cart operations
  const updateCart = useCallback((itemId, change) => {
    setCart(prev => {
      const currentQty = prev[itemId] || 0;
      const newQty = currentQty + change;
      if (newQty <= 0) {
        const newCart = { ...prev };
        delete newCart[itemId];
        return newCart;
      }
      return { ...prev, [itemId]: newQty };
    });
  }, []);

  const clearCart = useCallback(() => setCart({}), []);

  // CRUD operations
  const addMenuItem = useCallback(async (item) => {
    const canteenToUse = user?.canteenId || canteens[0]?.id;
    try {
      const res = await fetch('http://localhost:5000/api/menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...item, canteenId: canteenToUse })
      });
      if (res.ok) {
        const newItem = await res.json();
        setMenuItems(prev => [...prev, newItem]);
      }
    } catch (err) { console.error(err); }
  }, [user, canteens]);

  const deleteMenuItem = useCallback(async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/menu/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setMenuItems(prev => prev.filter(item => item.id !== id));
      }
    } catch (err) { console.error(err); }
  }, []);

  const toggleSpecial = useCallback(async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/menu/${id}/special`, { method: 'PATCH' });
      if (res.ok) {
        const updated = await res.json();
        setMenuItems(prev => prev.map(item => item.id === id ? updated : item));
      }
    } catch (err) { console.error(err); }
  }, []);

  const placeOrder = useCallback(async (orderData) => {
    try {
      const res = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...orderData, student: user?.name, userId: user?.id, canteenId: selectedCanteenId })
      });
      if (res.ok) {
        const newOrder = await res.json();
        setOrders(prev => [newOrder, ...prev]);
      }
    } catch (err) { console.error(err); }
  }, [user, selectedCanteenId]);

  const completeOrder = useCallback(async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/orders/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'completed' })
      });
      if (res.ok) {
        const updated = await res.json();
        setOrders(prev => prev.map(o => o.id === id ? updated : o));
      }
    } catch (err) { console.error(err); }
  }, []);

  const value = {
    role, setRole,
    user, setUser,
    currentScreen, navigate, goBack, logout,
    register, login,
    canteens, updateCanteens, menuItems, orders,
    cart, updateCart, clearCart,
    selectedCanteenId,
    addMenuItem, deleteMenuItem, toggleSpecial, placeOrder, completeOrder,
    notification, loading
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within an AppProvider');
  return context;
};
