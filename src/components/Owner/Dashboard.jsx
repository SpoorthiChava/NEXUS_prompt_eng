import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { List, ClipboardList, LogOut } from 'lucide-react';

const Dashboard = () => {
  const { navigate, logout, user, canteens } = useAppContext();
  const myCanteen = canteens.find(c => c.id === user?.canteenId);

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="screen">
      <div className="header">
        <div style={{ width: 34 }}></div>
        <div>{myCanteen ? myCanteen.name : 'Owner Dashboard'}</div>
        <div style={{ width: 34 }}></div>
      </div>

      <div className="content-padding" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <button 
          className="btn" 
          style={{ padding: '32px 20px', fontSize: '1.2rem', justifyContent: 'flex-start', background: 'white', color: 'var(--text)', border: '2px solid var(--border)' }}
          onClick={() => navigate('ManageMenu')}
        >
          <div style={{ background: 'rgba(25, 118, 210, 0.1)', padding: '16px', borderRadius: '12px', marginRight: '16px' }}>
            <List size={32} color="var(--primary)" />
          </div>
          <div style={{ textAlign: 'left' }}>
            <h3 style={{ margin: '0 0 4px 0', fontSize: '1.2rem' }}>Manage Menu</h3>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>Add, edit, or remove menu items</p>
          </div>
        </button>

        <button 
          className="btn" 
          style={{ padding: '32px 20px', fontSize: '1.2rem', justifyContent: 'flex-start', background: 'white', color: 'var(--text)', border: '2px solid var(--border)' }}
          onClick={() => navigate('ViewOrders')}
        >
          <div style={{ background: 'rgba(25, 118, 210, 0.1)', padding: '16px', borderRadius: '12px', marginRight: '16px' }}>
            <ClipboardList size={32} color="var(--primary)" />
          </div>
          <div style={{ textAlign: 'left' }}>
            <h3 style={{ margin: '0 0 4px 0', fontSize: '1.2rem' }}>View Orders</h3>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>Review and manage student orders</p>
          </div>
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
