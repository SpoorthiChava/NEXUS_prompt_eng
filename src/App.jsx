import React from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import RoleSelection from './components/RoleSelection';

// Import Screens (we will create these next)
import CanteenSelection from './components/Student/CanteenSelection';
import MenuScreen from './components/Student/MenuScreen';
import CartScreen from './components/Student/CartScreen';
import PaymentScreen from './components/Student/PaymentScreen';
import PaymentSuccess from './components/Student/PaymentSuccess';

import Dashboard from './components/Owner/Dashboard';
import ManageMenu from './components/Owner/ManageMenu';
import ViewOrders from './components/Owner/ViewOrders';
import SignUp from './components/SignUp';

import PastOrders from './components/Student/PastOrders';
import { CircleUser, Loader2 } from 'lucide-react';

const AppContent = () => {
  const { currentScreen, notification, user, navigate, loading } = useAppContext();

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
        <Loader2 size={48} color="var(--primary)" className="animate-spin" />
        <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>Canteen Crave is waking up...</p>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', height: '100%', flex: 1, display: 'flex', flexDirection: 'column' }}>
      {notification && (
        <div style={{
          position: 'fixed', top: '20px', left: '20px', right: '20px',
          background: 'var(--secondary)', color: 'white', padding: '16px',
          borderRadius: '12px', zIndex: 9999, boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: '600', animation: 'slideIn 0.3s ease-out'
        }}>
          {notification}
        </div>
      )}

      {user && currentScreen !== 'SignUp' && currentScreen !== 'RoleSelection' && currentScreen !== 'PastOrders' && (
        <button 
          onClick={() => navigate('PastOrders')}
          style={{
            position: 'absolute', bottom: '100px', right: '20px',
            background: 'var(--primary-gradient)', border: 'none', width: '56px', height: '56px',
            borderRadius: '50%', boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
            zIndex: 1000, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'transform 0.2s'
          }}
          className="fab"
          title="Account & History"
        >
          <CircleUser size={32} color="white" />
        </button>
      )}

      {(() => {
        switch (currentScreen) {
          case 'RoleSelection': return <RoleSelection />;
          case 'SignUp': return <SignUp />;
          case 'CanteenSelection': return <CanteenSelection />;
          case 'MenuScreen': return <MenuScreen />;
          case 'CartScreen': return <CartScreen />;
          case 'PaymentScreen': return <PaymentScreen />;
          case 'PaymentSuccess': return <PaymentSuccess />;
          case 'Dashboard': return <Dashboard />;
          case 'ManageMenu': return <ManageMenu />;
          case 'ViewOrders': return <ViewOrders />;
          case 'PastOrders': return <PastOrders />;
          default: return <RoleSelection />;
        }
      })()}
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
