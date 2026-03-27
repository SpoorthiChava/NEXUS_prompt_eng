import React, { useEffect, useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { CheckCircle, Home } from 'lucide-react';

const PaymentSuccess = () => {
  const { navigate } = useAppContext();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate('CanteenSelection');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="screen" style={{ background: 'var(--primary)', color: 'white' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '32px', textAlign: 'center' }}>
        <div style={{ 
          background: 'rgba(255,255,255,0.2)', 
          borderRadius: '50%', 
          padding: '24px', 
          marginBottom: '32px',
          animation: 'pulse 2s infinite' 
        }}>
          <CheckCircle size={80} color="white" />
        </div>
        
        <h1 style={{ margin: '0 0 16px 0', fontSize: '2rem' }}>Payment Successful!</h1>
        <p style={{ fontSize: '1.2rem', margin: '0 0 40px 0', lineHeight: '1.5', opacity: 0.9 }}>
          Your order has been placed. You will be notified when your order is ready.
        </p>

        <button 
          className="btn" 
          style={{ background: 'white', color: 'var(--primary)', gap: '8px' }}
          onClick={() => navigate('CanteenSelection')}
        >
          <Home size={20} />
          Return Home ({countdown}s)
        </button>

        <style>{`
          @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
          }
        `}</style>
      </div>
    </div>
  );
};

export default PaymentSuccess;
