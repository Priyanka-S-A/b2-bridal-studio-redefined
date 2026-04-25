import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Lock, User } from 'lucide-react';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        username,
        password
      });

      // ✅ FIXED PART (IMPORTANT)
      localStorage.setItem('adminToken', res.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify({
          username: username,
          role: res.data.role
        })
      );

      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '3rem 1.5rem' }}>
      <div style={{ maxWidth: '448px', margin: '0 auto', width: '100%' }}>
        <h2 style={{ textAlign: 'center', fontSize: '1.75rem', fontWeight: '800', color: '#000', fontFamily: 'Cinzel, serif', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
          Admin Portal
        </h2>
        <p style={{ textAlign: 'center', fontSize: '0.85rem', color: '#555', marginBottom: '2rem', fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: '1rem' }}>
          Sign in to manage services and bookings
        </p>

        <div style={{ background: '#fff', padding: '2.5rem', borderRadius: '2px', border: '1px solid #ddd', borderTop: '4px solid #000', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }}>

          {error && (
            <div style={{ background: '#fee2e2', color: '#dc2626', padding: '0.75rem 1rem', borderRadius: '4px', fontSize: '0.875rem', marginBottom: '1.5rem', textAlign: 'center', border: '1px solid #fca5a5' }}>
              {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '600', color: '#111', marginBottom: '0.5rem', letterSpacing: '0.05em', textTransform: 'uppercase', fontFamily: 'Cinzel, serif' }}>
                Username
              </label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', inset: '0 auto 0 0', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center', pointerEvents: 'none' }}>
                  <User style={{ width: '1.25rem', height: '1.25rem', color: '#888' }} />
                </div>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  style={{ width: '100%', paddingLeft: '2.5rem', paddingRight: '1rem', paddingTop: '0.75rem', paddingBottom: '0.75rem', border: '1.5px solid #ccc', borderRadius: '4px', outline: 'none', fontSize: '0.9375rem', color: '#111', background: '#fafafa', fontFamily: 'Inter, sans-serif', transition: 'border-color 0.2s ease' }}
                  onFocus={e => { e.target.style.borderColor = '#000'; e.target.style.boxShadow = '0 0 0 2px rgba(0,0,0,0.08)'; }}
                  onBlur={e => { e.target.style.borderColor = '#ccc'; e.target.style.boxShadow = 'none'; }}
                  placeholder="Enter admin username"
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '600', color: '#111', marginBottom: '0.5rem', letterSpacing: '0.05em', textTransform: 'uppercase', fontFamily: 'Cinzel, serif' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', inset: '0 auto 0 0', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center', pointerEvents: 'none' }}>
                  <Lock style={{ width: '1.25rem', height: '1.25rem', color: '#888' }} />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ width: '100%', paddingLeft: '2.5rem', paddingRight: '1rem', paddingTop: '0.75rem', paddingBottom: '0.75rem', border: '1.5px solid #ccc', borderRadius: '4px', outline: 'none', fontSize: '0.9375rem', color: '#111', background: '#fafafa', fontFamily: 'Inter, sans-serif', transition: 'border-color 0.2s ease' }}
                  onFocus={e => { e.target.style.borderColor = '#000'; e.target.style.boxShadow = '0 0 0 2px rgba(0,0,0,0.08)'; }}
                  onBlur={e => { e.target.style.borderColor = '#ccc'; e.target.style.boxShadow = 'none'; }}
                  placeholder="Enter admin password"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%', padding: '0.875rem 1rem', border: '2px solid #000',
                  borderRadius: '4px', fontSize: '0.8125rem', fontWeight: '700',
                  fontFamily: 'Cinzel, serif', letterSpacing: '0.15em', textTransform: 'uppercase',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  background: loading ? '#666' : '#000', color: '#fff',
                  transition: 'all 0.2s ease', boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                }}
                onMouseEnter={e => { if (!loading) { e.target.style.background = '#fff'; e.target.style.color = '#000'; e.target.style.boxShadow = '0 4px 16px rgba(0,0,0,0.3)'; } }}
                onMouseLeave={e => { if (!loading) { e.target.style.background = '#000'; e.target.style.color = '#fff'; e.target.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)'; } }}
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;