import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        <p className="section-label">Page not found</p>
        <h1 className="section-title">This corner of MESOVERSE doesn’t exist yet.</h1>
        <p className="section-intro">The page you’re looking for may have moved, or the link may be incomplete.</p>
        <div style={{ marginTop: '2rem' }}>
          <Link className="btn btn-primary" to="/">Return home</Link>
        </div>
      </div>
    </section>
  );
}
