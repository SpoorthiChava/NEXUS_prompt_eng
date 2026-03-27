import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { ArrowLeft, Trash2, PlusCircle } from 'lucide-react';

const ManageMenu = () => {
  const { menuItems, addMenuItem, deleteMenuItem, toggleSpecial, goBack, user } = useAppContext();
  
  const myMenuItems = menuItems.filter(item => item.canteenId === user?.canteenId);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80',
    isSpecial: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;
    
    addMenuItem({
      name: formData.name,
      description: formData.description,
      price: parseInt(formData.price),
      image: formData.image,
      isSpecial: formData.isSpecial
    });
    
    setFormData({
      name: '', description: '', price: '', 
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80', 
      isSpecial: false
    });
    setIsAdding(false);
  };

  return (
    <div className="screen">
      <div className="header">
        <button onClick={() => navigate('Dashboard')}>
          <ArrowLeft size={24} color="var(--text)" />
        </button>
        <div>Manage Menu</div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <PlusCircle size={20} color="white" />
        </button>
      </div>

      <div style={{ padding: '16px' }}>
        {!isAdding && (
          <button 
            className="btn btn-secondary" 
            style={{ marginBottom: '20px', borderStyle: 'dashed', borderWidth: '2px' }}
            onClick={() => setIsAdding(true)}
          >
            <PlusCircle size={20} /> Add New Item
          </button>
        )}

        {isAdding && (
          <div className="card" style={{ border: '2px solid var(--primary)', marginBottom: '24px' }}>
            <h3 style={{ marginTop: 0 }}>Add New Item</h3>
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label>Item Name</label>
                <input 
                  type="text" required 
                  value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} 
                />
              </div>
              <div className="input-group">
                <label>Description</label>
                <textarea 
                  rows="2" required 
                  value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} 
                />
              </div>
              <div className="input-group">
                <label>Price (₹)</label>
                <input 
                  type="number" required min="1"
                  value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} 
                />
              </div>
              <div className="input-group">
                <label>Image URL</label>
                <input 
                  type="url" 
                  value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} 
                />
              </div>
              <div className="input-group" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input 
                  type="checkbox" id="special" 
                  style={{ width: 'auto' }}
                  checked={formData.isSpecial} onChange={e => setFormData({...formData, isSpecial: e.target.checked})} 
                />
                <label htmlFor="special" style={{ margin: 0 }}>Mark as Special</label>
              </div>
              
              <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setIsAdding(false)}>Cancel</button>
                <button type="submit" className="btn" style={{ flex: 1 }}>Save Item</button>
              </div>
            </form>
          </div>
        )}

        <h3 style={{ margin: '0 0 16px 0', fontSize: '1.2rem' }}>Current Items</h3>
        
        {myMenuItems.length === 0 ? (
          <div className="empty-state">No items in the menu. Click + to add.</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {myMenuItems.map(item => (
              <div key={item.id} className="card" style={{ display: 'flex', gap: '12px', padding: '12px', alignItems: 'center' }}>
                <img src={item.image} alt={item.name} style={{ width: 60, height: 60, borderRadius: '8px', objectFit: 'cover' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <h4 style={{ margin: 0, fontSize: '1rem' }}>{item.name}</h4>
                    {item.isSpecial && <span style={{ background: '#FFD700', color: '#8B6508', fontSize: '0.6rem', padding: '2px 4px', borderRadius: '4px', fontWeight: 'bold' }}>Special</span>}
                  </div>
                  <div style={{ color: 'var(--primary)', fontWeight: 'bold', marginTop: '4px' }}>₹{item.price}</div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button 
                    style={{ background: item.isSpecial ? '#fff9e6' : '#f5f5f5', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer' }}
                    onClick={() => toggleSpecial(item.id)}
                    title={item.isSpecial ? "Remove Special" : "Mark as Special"}
                  >
                    <span style={{ fontSize: '18px', color: item.isSpecial ? '#FFD700' : '#aaa' }}>★</span>
                  </button>
                  <button 
                    style={{ background: '#fff0f0', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer' }}
                    onClick={() => deleteMenuItem(item.id)}
                    title="Delete Item"
                  >
                    <Trash2 size={20} color="#f44336" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageMenu;
