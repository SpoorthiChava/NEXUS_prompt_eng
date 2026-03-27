import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { ChevronDown, ChevronUp, Store, ArrowLeft } from 'lucide-react';

const CanteenSelection = () => {
  const { canteens, navigate, goBack, updateCanteens } = useAppContext();
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="screen">
      <div className="header">
        <button onClick={goBack}>
          <ArrowLeft size={24} color="var(--text)" />
        </button>
        <div>Select Canteen</div>
        <div style={{ width: 34 }}></div> {/* Balance header */}
      </div>

      <div className="content-padding">
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700 }}>Choose a Canteen</h2>
          <p style={{ color: 'var(--text-muted)', margin: '4px 0 0 0' }}>{canteens.length} canteens available today</p>
        </div>

        {canteens.length === 0 ? (
          <div className="empty-state">
             <div style={{ background: '#f1f5f9', padding: '24px', borderRadius: '50%', marginBottom: '16px' }}>
               <Store size={48} color="var(--primary)" />
             </div>
             <p>Searching for canteens...</p>
             <button className="btn btn-secondary" style={{ marginTop: '20px' }} onClick={updateCanteens}>Refresh List</button>
          </div>
        ) : (
          canteens.map(canteen => (
            <div 
              key={canteen.id} 
              className="card" 
              style={{ padding: 0, overflow: 'hidden', cursor: 'pointer', marginBottom: '20px', transition: 'transform 0.2s', border: '1px solid var(--border)' }}
              onClick={() => navigate('MenuScreen', { canteenId: canteen.id })}
            >
              <div style={{ position: 'relative' }}>
                <img 
                  src={canteen.image} 
                  alt={canteen.name} 
                  style={{ width: '100%', height: '180px', objectFit: 'cover' }} 
                />
                <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(255,255,255,0.9)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                  Open
                </div>
              </div>
              <div style={{ padding: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <Store size={20} color="var(--primary)" />
                  <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700 }}>{canteen.name}</h3>
                </div>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.4' }}>{canteen.description}</p>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Popular: Coffee, Dosa</span>
                  <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.9rem' }}>View Menu →</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CanteenSelection;
