import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { ArrowLeft, Clock, CheckCircle2, LogOut, User as UserIcon } from 'lucide-react';

const PastOrders = () => {
  const { orders, user, role, goBack, logout } = useAppContext();

  return (
    <div className="screen">
      <div className="header">
        <button onClick={goBack}>
          <ArrowLeft size={24} color="var(--text)" />
        </button>
        <div>Account & Orders</div>
        <div style={{ width: 34 }}></div>
      </div>

      <div style={{ padding: '16px' }}>
        {/* Profile Card */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px', backgroundColor: 'var(--primary)', color: 'white', marginBottom: '24px' }}>
          <div style={{ background: 'rgba(255,255,255,0.2)', padding: '12px', borderRadius: '50%' }}>
            <UserIcon size={32} />
          </div>
          <div>
            <h3 style={{ margin: 0 }}>{user?.name}</h3>
            <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>{user?.phone} • {role}</p>
          </div>
        </div>

        <h3>Order History</h3>
        {orders.length === 0 ? (
          <div className="empty-state">
            <Clock size={48} color="var(--text-muted)" style={{ marginBottom: '16px' }} />
            <p>No orders found.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {orders.map(order => (
              <div key={order.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ fontWeight: 'bold' }}>{order.id}</span>
                  <span style={{ 
                    color: order.status === 'completed' ? 'var(--secondary)' : 'var(--primary)',
                    fontWeight: 'bold',
                    fontSize: '0.9rem',
                    textTransform: 'capitalize',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    {order.status === 'completed' && <CheckCircle2 size={16} />}
                    {order.status}
                  </span>
                </div>
                
                <div style={{ background: '#f8f9fa', padding: '12px', borderRadius: '8px' }}>
                  {order.items.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: idx !== order.items.length - 1 ? '4px' : '0' }}>
                      <span>{item.qty}x {item.name}</span>
                    </div>
                  ))}
                  <div style={{ borderTop: '1px solid #eee', marginTop: '10px', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                    <span>Total</span>
                    <span>₹{order.total}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <button 
          className="btn btn-danger" 
          onClick={logout}
          style={{ marginTop: '32px' }}
        >
          <LogOut size={20} /> Logout
        </button>
      </div>
    </div>
  );
};

export default PastOrders;
