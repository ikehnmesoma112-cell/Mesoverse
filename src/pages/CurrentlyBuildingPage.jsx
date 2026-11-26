import SectionHeading from '../components/common/SectionHeading';
import PlaceholderImage from '../components/common/PlaceholderImage';
import { useContent } from '../context/ContentContext';
import { formatDate } from '../lib/content';

export default function CurrentlyBuildingPage() {
  const { content } = useContent();
  const items = content.buildingItems.filter((item) => item.published);

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="section-label">Creative Lab</p>
          <h1 className="section-title">What I’m <em>currently building</em></h1>
          <p className="section-intro">A look at the projects, ideas, and experiments I’m actively exploring.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: '1rem' }}>
        <div className="container">
          {items.length ? (
            <div className="grid-3">
              {items.map((item) => (
                <article key={item.id} className="card card-hover">
                  <PlaceholderImage src={item.imagePath} fallback="/images/creative/creative-placeholder.svg" alt={item.title} style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover' }} />
                  <div style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
                      <span className="tag magenta">{item.status}</span>
                      {item.category ? <span className="tag">{item.category}</span> : null}
                    </div>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 500, marginBottom: '0.5rem' }}>{item.title}</h2>
                    <p className="muted" style={{ marginBottom: '0.75rem' }}>{item.description}</p>
                    <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>{formatDate(item.projectDate)}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state"><h3>Nothing in the lab right now</h3><p>New experiments and works in progress will appear here.</p></div>
          )}
        </div>
      </section>
    </>
  );
}
