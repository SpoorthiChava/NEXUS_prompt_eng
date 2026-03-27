import React from 'react';
import { useAppContext } from '../context/AppContext';
import { ChefHat, GraduationCap } from 'lucide-react';

const RoleSelection = () => {
  const { setRole, navigate } = useAppContext();

  const handleSelectRole = (selectedRole) => {
    setRole(selectedRole);
    navigate('SignUp');
  };

  return (
    <div className="screen">
      <div className="header">
        <div>Canteen UoH</div>
      </div>
      <div className="content-padding" style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center', gap: '32px' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ margin: 0, fontSize: '2.5rem', fontWeight: 800, background: 'var(--primary-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Canteen Crave
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginTop: '8px' }}>Deliciousness delivered to your campus</p>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <button 
            className="btn" 
            style={{ padding: '32px', fontSize: '1.2rem', display: 'flex', flexDirection: 'row', gap: '24px', background: 'white', color: 'var(--text)', border: '1px solid var(--border)', textAlign: 'left', justifyContent: 'flex-start' }}
            onClick={() => handleSelectRole('student')}
          >
            <div style={{ background: 'rgba(25, 118, 210, 0.1)', padding: '16px', borderRadius: '16px' }}>
              <GraduationCap size={40} color="var(--primary)" />
            </div>
            <div>
              <span style={{ display: 'block', fontWeight: 700 }}>Student</span>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 400 }}>Order food instantly</span>
            </div>
          </button>

          <button 
            className="btn" 
            style={{ padding: '32px', fontSize: '1.2rem', display: 'flex', flexDirection: 'row', gap: '24px', background: 'white', color: 'var(--text)', border: '1px solid var(--border)', textAlign: 'left', justifyContent: 'flex-start' }}
            onClick={() => handleSelectRole('owner')}
          >
            <div style={{ background: 'rgba(46, 125, 50, 0.1)', padding: '16px', borderRadius: '16px' }}>
              <ChefHat size={40} color="var(--secondary)" />
            </div>
            <div>
              <span style={{ display: 'block', fontWeight: 700 }}>Canteen Owner</span>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 400 }}>Manage your kitchen</span>
            </div>
          </button>
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button 
            style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '0.8rem', cursor: 'pointer', textDecoration: 'underline' }}
            onClick={() => { localStorage.clear(); window.location.reload(); }}
          >
            Reset Application Data
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
