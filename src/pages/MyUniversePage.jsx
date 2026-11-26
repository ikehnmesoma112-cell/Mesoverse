import SectionHeading from '../components/common/SectionHeading';
import PlaceholderImage from '../components/common/PlaceholderImage';

const categories = [
  {
    title: 'AI Content Creation',
    description: 'A space for AI-generated visuals, animated characters, storytelling concepts, and creative experiments.',
    items: ['AI-generated content', 'Animated characters', 'Visual storytelling', 'Creative concepts', 'AI-generated images', 'Video projects'],
    image: '/images/creative/creative-placeholder.svg',
  },
  {
    title: 'WordPress Design',
    description: 'Design explorations, Elementor work, website screenshots, and layout experiments built through WordPress.',
    items: ['WordPress website designs', 'Elementor work', 'Website screenshots', 'Design experiments', 'Project descriptions'],
    image: '/images/projects/project-placeholder.svg',
  },
  {
    title: 'Web Development',
    description: 'My growing development practice — from foundational web technologies to real projects and future builds.',
    items: ['HTML, CSS, and JavaScript', 'School portfolio project', 'Future coding projects', 'New technologies I learn'],
    image: '/images/projects/project-placeholder.svg',
  },
];

export default function MyUniversePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="section-label">My Universe</p>
          <h1 className="section-title">Three worlds, one <em>creative journey</em></h1>
          <p className="section-intro">The spaces where I create, design, and learn — each one part of how MESOVERSE grows.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: '1rem' }}>
        <div className="container" style={{ display: 'grid', gap: '2rem' }}>
          {categories.map((category, index) => (
            <article key={category.title} className="card" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', overflow: 'hidden' }}>
              <div style={{ padding: '1rem', order: index % 2 === 1 ? 2 : 1 }}>
                <PlaceholderImage src={category.image} fallback="/images/creative/creative-placeholder.svg" alt={category.title} style={{ width: '100%', height: '100%', minHeight: '280px', objectFit: 'cover', borderRadius: '18px' }} />
              </div>
              <div style={{ padding: '2.5rem', order: index % 2 === 1 ? 1 : 2 }}>
                <p className="section-label">{category.title}</p>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 500, marginBottom: '1rem' }}>{category.title}</h2>
                <p className="muted" style={{ marginBottom: '1.5rem', lineHeight: 1.8 }}>{category.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                  {category.items.map((item) => <span key={item} className="tag">{item}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
