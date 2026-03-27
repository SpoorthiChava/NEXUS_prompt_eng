import React, { useEffect, useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { ArrowLeft, Loader2 } from 'lucide-react';

const PaymentScreen = () => {
  const { cart, menuItems, navigate, goBack, clearCart, placeOrder } = useAppContext();
  const [hasProcessed, setHasProcessed] = useState(false);

  useEffect(() => {
    if (hasProcessed) return;
    
    // Create order data BEFORE the timeout to capture current cart state
    const cartItemsKeys = Object.keys(cart);
    if (cartItemsKeys.length === 0) {
      navigate('CanteenSelection');
      return;
    }

    const orderItems = cartItemsKeys.map(itemId => {
      const item = menuItems.find(m => m.id === itemId);
      return { name: item ? item.name : 'Unknown Item', qty: cart[itemId] };
    });
    
    const total = cartItemsKeys.reduce((acc, itemId) => {
      const item = menuItems.find(m => m.id === itemId);
      return acc + ((item ? item.price : 0) * cart[itemId]);
    }, 0);

    const timer = setTimeout(async () => {
      await placeOrder({
        items: orderItems,
        total: total
      });

      setHasProcessed(true);
      clearCart();
      navigate('PaymentSuccess');
    }, 2000);
    
    return () => clearTimeout(timer);
  }, [hasProcessed, navigate, clearCart, placeOrder]); // Removed cart and menuItems to avoid re-triggering during polling

  return (
    <div className="screen" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="header">
        <button onClick={goBack}>
          <ArrowLeft size={24} color="var(--text)" />
        </button>
        <div>Payment Processing</div>
        <div style={{ width: 34 }}></div>
      </div>
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <Loader2 size={64} color="var(--primary)" style={{ animation: 'spin 1.5s linear infinite' }} />
        <h2 style={{ marginTop: '24px', marginBottom: '8px' }}>Processing Payment...</h2>
        <p style={{ color: 'var(--text-muted)' }}>Please do not close this screen.</p>
        
        <style>{`
          @keyframes spin {
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  );
};

export default PaymentScreen;
