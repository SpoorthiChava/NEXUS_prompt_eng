import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

const ViewOrders = () => {
  const { orders, completeOrder, goBack } = useAppContext();

  const pendingOrders = orders.filter(o => o.status === 'pending');
  const completedOrders = orders.filter(o => o.status === 'completed');

  return (
    <div className="screen">
      <div className="header">
        <button onClick={goBack}>
          <ArrowLeft size={24} color="var(--text)" />
        </button>
        <div>Live Orders</div>
        <div style={{ width: 34 }}></div>
      </div>

      <div style={{ padding: '16px' }}>
        <h3 style={{ margin: '0 0 16px 0', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          Pending ({pendingOrders.length})
          <span style={{ display: 'inline-block', width: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%', animation: 'pulse 2s infinite' }}></span>
        </h3>

        {pendingOrders.length === 0 ? (
          <div className="empty-state" style={{ padding: '20px' }}>No pending orders right now.</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
            {pendingOrders.map(order => (
              <div key={order.id} className="card" style={{ borderLeft: '4px solid var(--primary)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{order.id}</span>
                  <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>₹{order.total}</span>
                </div>
                
                <div style={{ background: 'var(--bg-color)', padding: '12px', borderRadius: '8px', marginBottom: '16px' }}>
                  {order.items.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: idx !== order.items.length - 1 ? '8px' : '0' }}>
                      <span>{item.qty}x {item.name}</span>
                    </div>
                  ))}
                </div>

                <button 
                  className="btn" 
                  style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
                  onClick={() => completeOrder(order.id)}
                >
                  <CheckCircle2 size={20} /> Mark as Done
                </button>
              </div>
            ))}
          </div>
        )}

        <h3 style={{ margin: '0 0 16px 0', fontSize: '1.2rem', color: 'var(--text-muted)' }}>
          Completed ({completedOrders.length})
        </h3>
        
        {completedOrders.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', opacity: 0.7 }}>
            {completedOrders.map(order => (
              <div key={order.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px' }}>
                <div>
                  <div style={{ fontWeight: 'bold' }}>{order.id}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {order.items.map(i => `${i.qty}x ${i.name}`).join(', ')}
                  </div>
                </div>
                <div style={{ color: '#4caf50', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <CheckCircle2 size={16} /> Done
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.4; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default ViewOrders;
