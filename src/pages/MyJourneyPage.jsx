import SectionHeading from '../components/common/SectionHeading';
import { useContent } from '../context/ContentContext';

export default function MyJourneyPage() {
  const { content } = useContent();
  const milestones = [...content.journeyMilestones].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="section-label">My Journey</p>
          <h1 className="section-title">Learning, growing, and <em>finding my way</em></h1>
          <p className="section-intro">The milestones that shape my creative and technical path — with room for many more ahead.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: '1rem' }}>
        <div className="container" style={{ maxWidth: '860px' }}>
          <div style={{ display: 'grid', gap: '1.25rem' }}>
            {milestones.map((item, index) => (
              <article key={item.id} className="card" style={{ padding: '1.75rem', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '1.25rem', alignItems: 'start' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'rgba(230,90,168,0.14)', color: 'var(--lavender)', fontWeight: 700, border: '1px solid rgba(230,90,168,0.24)' }}>
                  {index + 1}
                </div>
                <div>
                  <p className="tag" style={{ marginBottom: '0.75rem' }}>{item.milestoneDate || 'Milestone'}</p>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 500, marginBottom: '0.5rem' }}>{item.title}</h2>
                  <p className="muted" style={{ lineHeight: 1.8 }}>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
