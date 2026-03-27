import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { ArrowLeft, User, Phone, Store, Lock } from 'lucide-react';

const SignUp = () => {
  const { role, register, login, navigate, goBack, updateCanteens } = useAppContext();
  const [isSignIn, setIsSignIn] = useState(false);
  const [error, setError] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    password: '',
    canteenName: '',
    description: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      if (isSignIn) {
        await login({ name: formData.name, password: formData.password });
        if (role === 'student') navigate('CanteenSelection');
        else navigate('Dashboard');
      } else {
        if (role === 'student') {
          await register({ name: formData.name, phone: formData.phone, password: formData.password });
          navigate('CanteenSelection');
        } else {
          const newCanteen = {
            name: formData.canteenName,
            description: formData.description,
            phone: formData.phone,
            image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500&q=80'
          };
          
          const canteenRes = await fetch('http://localhost:5000/api/canteens', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newCanteen)
          });
          const canteenData = await canteenRes.json();
          
          await register({ 
            name: formData.name, 
            phone: formData.phone, 
            password: formData.password,
            canteenId: canteenData.id,
            role: 'owner'
          });
          updateCanteens();
          navigate('Dashboard');
        }
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="screen">
      <div className="header">
        <button onClick={goBack}>
          <ArrowLeft size={24} color="var(--text)" />
        </button>
        <div>{isSignIn ? 'Sign In' : 'Sign Up'}</div>
        <div style={{ width: 34 }}></div>
      </div>

      <div className="content-padding">
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2 style={{ color: 'var(--primary)' }}>{isSignIn ? 'Welcome Back!' : 'Almost there!'}</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            {isSignIn ? `Enter details to continue as ${role}` : `Create account as ${role}`}
          </p>
        </div>

        {error && (
          <div style={{ background: '#ffebee', color: '#c62828', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '0.9rem', textAlign: 'center' }}>
            {error}
          </div>
        )}

        <div style={{ display: 'flex', background: '#e0f2f1', borderRadius: '12px', padding: '4px', marginBottom: '24px' }}>
          <button 
            style={{ 
              flex: 1, padding: '12px', borderRadius: '10px', border: 'none', 
              background: !isSignIn ? 'white' : 'transparent',
              color: !isSignIn ? 'var(--primary)' : 'var(--text-muted)',
              fontWeight: 'bold', cursor: 'pointer', boxShadow: !isSignIn ? '0 2px 8px rgba(0,0,0,0.05)' : 'none'
            }}
            onClick={() => { setIsSignIn(false); setError(null); }}
          >
            Sign Up
          </button>
          <button 
            style={{ 
              flex: 1, padding: '12px', borderRadius: '10px', border: 'none', 
              background: isSignIn ? 'white' : 'transparent',
              color: isSignIn ? 'var(--primary)' : 'var(--text-muted)',
              fontWeight: 'bold', cursor: 'pointer', boxShadow: isSignIn ? '0 2px 8px rgba(0,0,0,0.05)' : 'none'
            }}
            onClick={() => { setIsSignIn(true); setError(null); }}
          >
            Sign In
          </button>
        </div>

        <form onSubmit={handleSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="input-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <User size={18} color="var(--primary)" /> Username
            </label>
            <input 
              type="text" required placeholder="john_doe" 
              value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} 
            />
          </div>

          {!isSignIn && role === 'owner' && (
            <>
              <div className="input-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Store size={18} color="var(--primary)" /> Canteen Name
                </label>
                <input 
                  type="text" required placeholder="My Awesome Canteen" 
                  value={formData.canteenName} onChange={e => setFormData({...formData, canteenName: e.target.value})} 
                />
              </div>
              <div className="input-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                   Short Description
                </label>
                <textarea 
                  rows="2" required placeholder="Best food on campus..." 
                  value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} 
                />
              </div>
            </>
          )}

          {!isSignIn && (
            <div className="input-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={18} color="var(--primary)" /> Phone Number
              </label>
              <input 
                type="tel" required placeholder="9876543210" 
                value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} 
              />
            </div>
          )}

          <div className="input-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Lock size={18} color="var(--primary)" /> Password
            </label>
            <input 
              type="password" required placeholder="••••••••" 
              value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} 
            />
          </div>

          <button className="btn" type="submit" style={{ marginTop: '12px' }}>
            {isSignIn ? 'Sign In' : 'Complete Sign Up'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
