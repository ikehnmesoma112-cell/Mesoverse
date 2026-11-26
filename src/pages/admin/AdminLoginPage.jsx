import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminLoginPage() {
  const { signIn, isConfigured, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!loading && isAuthenticated) return <Navigate to="/admin" replace />;

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!isConfigured) {
      setError('Supabase is not configured yet. Add your VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env, then restart the dev server.');
      return;
    }
    setSubmitting(true);
    try {
      await signIn(email, password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to sign in. Check your credentials and Supabase configuration.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '2rem 1rem', background: 'linear-gradient(180deg, #1a0f22 0%, #160D1D 100%)' }}>
      <div className="card" style={{ width: 'min(520px, 100%)', padding: '2rem' }}>
        <p className="section-label">Private access</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', fontWeight: 500, marginBottom: '0.75rem' }}>MESOVERSE Admin</h1>
        <p className="muted" style={{ marginBottom: '1.5rem', lineHeight: 1.8 }}>
          This dashboard is private. Sign in with the admin account configured in Supabase.
        </p>
        {!isConfigured ? (
          <div className="form-status error" style={{ marginBottom: '1rem' }}>
            Awaiting configuration: add Supabase environment variables to enable real authentication.
          </div>
        ) : null}
        <form onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="admin-email">Email</label>
            <input id="admin-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
          </div>
          <div className="field">
            <label htmlFor="admin-password">Password</label>
            <input id="admin-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
          </div>
          <button className="btn btn-primary" type="submit" disabled={submitting} style={{ width: '100%' }}>
            {submitting ? 'Signing in...' : 'Sign in'}
          </button>
          {error ? <div className="form-status error">{error}</div> : null}
        </form>
      </div>
    </div>
  );
}
