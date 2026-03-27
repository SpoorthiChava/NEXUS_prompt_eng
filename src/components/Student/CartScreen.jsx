import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { ArrowLeft, Trash2, Plus, Minus, Receipt, ShoppingCart } from 'lucide-react';

const CartScreen = () => {
  const { cart, menuItems, updateCart, clearCart, navigate, goBack } = useAppContext();

  const cartItems = Object.keys(cart).map(itemId => {
    const item = menuItems.find(m => m.id === itemId);
    const qty = cart[itemId];
    return { ...item, qty };
  }).filter(item => item !== undefined);

  const total = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);

  const handlePay = () => {
    // In a real app, integrate payment gateway here
    navigate('PaymentScreen');
  };

  if (cartItems.length === 0) {
    return (
      <div className="screen">
        <div className="header">
          <button onClick={goBack}>
            <ArrowLeft size={24} color="var(--text)" />
          </button>
          <div>Your Cart</div>
          <div style={{ width: 34 }}></div>
        </div>
        <div className="empty-state">
          <div style={{ background: '#eee', padding: '24px', borderRadius: '50%', marginBottom: '16px' }}>
            <ShoppingCart size={48} color="var(--text-muted)" />
          </div>
          <h3 style={{ margin: '0 0 8px 0' }}>Your cart is empty</h3>
          <p>Looks like you haven't added anything to your cart yet.</p>
          <button className="btn" style={{ marginTop: '20px', width: 'auto' }} onClick={goBack}>
            Browse Menu
          </button>
        </div>
      </div>
    );
  }


  return (
    <div className="screen">
      <div className="header">
        <button onClick={goBack}>
          <ArrowLeft size={24} color="var(--text)" />
        </button>
        <div>Your Cart</div>
        <button onClick={clearCart} title="Clear Cart">
          <Trash2 size={24} color="#f44336" />
        </button>
      </div>

      <div style={{ padding: '16px' }}>
        <div className="card" style={{ padding: '0 16px' }}>
          {cartItems.map((item, index) => (
            <div key={item.id} style={{ 
              display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
              padding: '16px 0', borderBottom: index !== cartItems.length - 1 ? '1px solid var(--border)' : 'none' 
            }}>
              <div style={{ flex: 1 }}>
                <h4 style={{ margin: '0 0 4px 0', fontSize: '1rem' }}>{item.name}</h4>
                <div style={{ color: 'var(--primary)', fontWeight: 'bold' }}>₹{item.price}</div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', background: 'var(--bg-color)', borderRadius: '8px', padding: '4px' }}>
                <button style={{ border: 'none', background: 'white', borderRadius: '4px', padding: '6px', display: 'flex' }} onClick={() => updateCart(item.id, -1)}>
                  {item.qty === 1 ? <Trash2 size={16} color="var(--text-muted)" /> : <Minus size={16} color="var(--text)" />}
                </button>
                <span style={{ fontWeight: 'bold', minWidth: '16px', textAlign: 'center' }}>{item.qty}</span>
                <button style={{ border: 'none', background: 'white', borderRadius: '4px', padding: '6px', display: 'flex' }} onClick={() => updateCart(item.id, 1)}>
                  <Plus size={16} color="var(--text)" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="card" style={{ marginTop: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--text-muted)' }}>
            <Receipt size={20} />
            <h3 style={{ margin: 0, fontSize: '1rem' }}>Bill Details</h3>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span>Item Total</span>
            <span>₹{total}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', color: 'var(--text-muted)' }}>
            <span>Taxes & Charges</span>
            <span>₹0</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px dashed var(--border)', paddingTop: '16px', fontWeight: 'bold', fontSize: '1.2rem' }}>
            <span>To Pay</span>
            <span style={{ color: 'var(--primary)' }}>₹{total}</span>
          </div>
        </div>
      </div>

      <div style={{ padding: '16px', background: 'white', borderTop: '1px solid var(--border)', marginTop: 'auto' }}>
        <button className="btn" onClick={handlePay}>
          Pay Now • ₹{total}
        </button>
      </div>
    </div>
  );
};

export default CartScreen;
