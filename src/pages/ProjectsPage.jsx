import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/common/SectionHeading';
import PlaceholderImage from '../components/common/PlaceholderImage';
import { useContent } from '../context/ContentContext';

export default function ProjectsPage() {
  const { content } = useContent();
  const [filter, setFilter] = useState('All');
  const projects = content.projects.filter((p) => p.published);
  const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], [projects]);
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="section-label">Projects</p>
          <h1 className="section-title">Work, experiments, and <em>things I’m building</em></h1>
          <p className="section-intro">A growing collection of projects that reflect my learning, creativity, and development journey.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '1rem' }}>
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2rem' }}>
            {categories.map((cat) => (
              <button key={cat} type="button" className={`btn btn-sm ${filter === cat ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFilter(cat)}>
                {cat}
              </button>
            ))}
          </div>

          {filtered.length ? (
            <div className="grid-3">
              {filtered.map((project) => (
                <article key={project.id} className="card card-hover">
                  <PlaceholderImage src={project.imagePath} fallback="/images/projects/project-placeholder.svg" alt={project.title} style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover' }} />
                  <div style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
                      <span className="tag">{project.category}</span>
                      <span className="tag magenta">{project.status}</span>
                    </div>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', fontWeight: 500, marginBottom: '0.6rem' }}>{project.title}</h2>
                    <p className="muted" style={{ marginBottom: '1.25rem' }}>{project.shortDescription}</p>
                    <Link className="btn btn-ghost" to={`/projects/${project.slug}`}>View details →</Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state"><h3>No projects here yet</h3><p>New projects will appear here as they’re added.</p></div>
          )}
        </div>
      </section>
    </>
  );
}
