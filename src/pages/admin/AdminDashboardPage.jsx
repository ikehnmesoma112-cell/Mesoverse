import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useContent } from '../../context/ContentContext';
import AdminOverview from './AdminOverview';
import AdminJournal from './AdminJournal';
import AdminProjects from './AdminProjects';
import AdminAbout from './AdminAbout';
import AdminJourney from './AdminJourney';
import AdminBuilding from './AdminBuilding';
import AdminSettings from './AdminSettings';
import './admin.css';

function AdminLayout({ children, user, onSignOut }) {
  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="admin-topbar-inner">
          <div>
            <div className="admin-brand">MESO<span>VERSE</span> Admin</div>
            <div className="admin-note">{user?.email}</div>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a className="btn btn-secondary btn-sm" href="/" target="_blank" rel="noreferrer noopener">View site</a>
            <button className="btn btn-primary btn-sm" type="button" onClick={onSignOut}>Sign out</button>
          </div>
        </div>
      </header>
      <div className="admin-layout">
        <aside className="admin-sidebar">
          <nav className="admin-nav" aria-label="Admin navigation">
            <NavLink end to="/admin">Overview</NavLink>
            <NavLink to="/admin/journal">Journal</NavLink>
            <NavLink to="/admin/projects">Projects</NavLink>
            <NavLink to="/admin/about">About &amp; Profile</NavLink>
            <NavLink to="/admin/journey">Journey</NavLink>
            <NavLink to="/admin/building">Currently Building</NavLink>
            <NavLink to="/admin/settings">Settings &amp; Social</NavLink>
          </nav>
        </aside>
        <main className="admin-main">{children}</main>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const { isAuthenticated, loading, isConfigured, user, signOut } = useAuth();
  const { refreshAdmin, isReady } = useContent();

  useEffect(() => {
    if (isAuthenticated && isConfigured) {
      refreshAdmin().catch((err) => console.warn('Admin content load failed', err));
    }
  }, [isAuthenticated, isConfigured, refreshAdmin]);

  if (loading) {
    return <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}><p className="muted">Loading dashboard...</p></div>;
  }
  if (!isConfigured) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '2rem 1rem' }}>
        <div className="card" style={{ width: 'min(720px,100%)', padding: '2rem' }}>
          <p className="section-label">Admin dashboard</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', fontWeight: 500, marginBottom: '1rem' }}>Awaiting Supabase configuration</h1>
          <p className="muted" style={{ lineHeight: 1.8, marginBottom: '1rem' }}>
            Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env, run the SQL schema, create a public media bucket, and create an admin profile.
          </p>
          <a className="btn btn-secondary" href="/">Back to website</a>
        </div>
      </div>
    );
  }
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;

  return (
    <AdminLayout user={user} onSignOut={signOut}>
      {!isReady ? <p className="muted">Loading content...</p> : (
        <Routes>
          <Route index element={<AdminOverview />} />
          <Route path="journal" element={<AdminJournal />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="about" element={<AdminAbout />} />
          <Route path="journey" element={<AdminJourney />} />
          <Route path="building" element={<AdminBuilding />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      )}
    </AdminLayout>
  );
}
