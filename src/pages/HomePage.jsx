import { Link } from 'react-router-dom';
import SectionHeading from '../components/common/SectionHeading';
import PlaceholderImage from '../components/common/PlaceholderImage';
import { useContent } from '../context/ContentContext';
import { formatDate } from '../lib/content';

export default function HomePage() {
  const { content } = useContent();
  const { site, projects, journalPosts } = content;
  const featuredProject = projects.find((p) => p.featured) || projects[0];
  const recentPosts = [...journalPosts].sort((a, b) => String(b.postDate).localeCompare(String(a.postDate))).slice(0, 3);

  return (
    <>
      <section className="page-hero" style={{ paddingBottom: '5rem' }}>
        <div className="container page-hero-inner" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', alignItems: 'center' }}>
          <div>
            <p className="section-label">Welcome to {site.brand.name}</p>
            <h1 className="section-title" style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)' }}>{site.brand.tagline}</h1>
            <p className="section-intro" style={{ fontSize: '1.08rem' }}>{site.brand.supportingStatement}</p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
              <a className="btn btn-primary" href="#home-intro">Explore MESOVERSE</a>
              <Link className="btn btn-secondary" to="/about">Get to Know Me</Link>
            </div>
          </div>
          <div className="card" style={{ padding: '1rem' }}>
            <PlaceholderImage src={site.images.heroPortrait} fallback="/images/personal/hero-placeholder.svg" alt="Portrait placeholder for Nmesoma" style={{ width: '100%', borderRadius: '18px', aspectRatio: '4/5', objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      <section id="home-intro" className="section">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <SectionHeading label="The person behind MESOVERSE" title={<>Meet <em>Nmesoma</em></>} intro={site.brand.intro} />
            <Link className="btn btn-secondary" to="/about">Read my story</Link>
          </div>
          <div className="card" style={{ padding: '2rem' }}>
            <p className="section-label">What you'll find here</p>
            <ul style={{ display: 'grid', gap: '1rem', color: 'var(--text-muted)' }}>
              <li><strong style={{ color: 'var(--blush)' }}>My Universe</strong> — AI content creation, WordPress design, and web development.</li>
              <li><strong style={{ color: 'var(--blush)' }}>Projects</strong> — real work, experiments, and things I'm building.</li>
              <li><strong style={{ color: 'var(--blush)' }}>Inside MESOVERSE</strong> — a visual journal of my creative journey.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeading label="My Universe" title={<>Three spaces, one <em>creative world</em></>} intro="Explore the areas I’m learning, creating, and growing in." center />
          <div className="grid-3">
            {[
              { title: 'AI Content Creation', text: 'Visual storytelling, animated characters, creative concepts, and AI-powered experiments.' },
              { title: 'WordPress Design', text: 'Website designs, Elementor work, layout experiments, and visual design practice.' },
              { title: 'Web Development', text: 'HTML, CSS, JavaScript, and the projects I’m building as I grow my skills.' },
            ].map((item) => (
              <article key={item.title} className="card card-hover" style={{ padding: '2rem' }}>
                <p className="tag" style={{ marginBottom: '1rem' }}>Explore</p>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 500, marginBottom: '0.75rem' }}>{item.title}</h3>
                <p className="muted">{item.text}</p>
              </article>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}><Link className="btn btn-secondary" to="/my-universe">Explore My Universe</Link></div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div className="card" style={{ padding: '1rem' }}>
            <PlaceholderImage src={featuredProject?.imagePath} fallback="/images/projects/project-placeholder.svg" alt={featuredProject?.title || 'Featured project'} style={{ width: '100%', borderRadius: '18px', aspectRatio: '16/10', objectFit: 'cover' }} />
          </div>
          <div>
            <SectionHeading label="Featured project" title={featuredProject?.title || 'Projects coming soon'} intro={featuredProject?.shortDescription || 'Projects will appear here once added.'} />
            {featuredProject ? <Link className="btn btn-primary" to={`/projects/${featuredProject.slug}`}>View project</Link> : <Link className="btn btn-primary" to="/projects">View projects</Link>}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeading label="Inside MESOVERSE" title={<>A glimpse into my <em>creative journal</em></>} intro="Picture-first moments from what I’m creating, learning, and exploring." />
          <div className="grid-3">
            {recentPosts.map((post) => (
              <article key={post.id} className="card card-hover">
                <PlaceholderImage src={post.imagePath} fallback="/images/journal/journal-placeholder.svg" alt={post.title} style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover' }} />
                <div style={{ padding: '1.5rem' }}>
                  <p className="tag" style={{ marginBottom: '0.75rem' }}>{post.category}</p>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 500, marginBottom: '0.5rem' }}>{post.title}</h3>
                  <p className="muted" style={{ marginBottom: '0.75rem' }}>{post.caption}</p>
                  <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>{formatDate(post.postDate)}</p>
                </div>
              </article>
            ))}
          </div>
          <div style={{ marginTop: '2rem' }}><Link className="btn btn-secondary" to="/inside-mesoverse">Visit the journal</Link></div>
        </div>
      </section>
    </>
  );
}
