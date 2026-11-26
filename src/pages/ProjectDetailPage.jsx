import { Link, useParams } from 'react-router-dom';
import PlaceholderImage from '../components/common/PlaceholderImage';
import { useContent } from '../context/ContentContext';
import { formatDate } from '../lib/content';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const { content } = useContent();
  const project = content.projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="section-label">Project not found</p>
          <h1 className="section-title">This project isn’t available.</h1>
          <div style={{ marginTop: '2rem' }}><Link className="btn btn-primary" to="/projects">Back to projects</Link></div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="section-label">{project.category}</p>
          <h1 className="section-title">{project.title}</h1>
          <p className="section-intro">{project.shortDescription}</p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            <span className="tag magenta">{project.status}</span>
            <span className="tag">{formatDate(project.createdAt)}</span>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: '1rem' }}>
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div className="card" style={{ padding: '1rem' }}>
            <PlaceholderImage src={project.imagePath} fallback="/images/projects/project-placeholder.svg" alt={project.title} style={{ width: '100%', borderRadius: '18px', aspectRatio: '16/10', objectFit: 'cover' }} />
          </div>
          <div>
            <p className="section-label">About this project</p>
            <div style={{ color: 'var(--text-muted)', lineHeight: 1.9, display: 'grid', gap: '1rem' }}>
              <p>{project.fullDescription || project.shortDescription}</p>
            </div>
            {project.technologies?.length ? (
              <div style={{ marginTop: '1.5rem' }}>
                <p className="section-label">Technologies</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  {project.technologies.map((tech) => <span key={tech} className="tag">{tech}</span>)}
                </div>
              </div>
            ) : null}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
              {project.liveUrl ? <a className="btn btn-primary" href={project.liveUrl} target="_blank" rel="noreferrer noopener">Live website</a> : <span className="btn btn-secondary" aria-disabled="true" style={{ opacity: 0.55 }}>Live link to be added</span>}
              {project.githubUrl ? <a className="btn btn-secondary" href={project.githubUrl} target="_blank" rel="noreferrer noopener">GitHub repository</a> : null}
              <Link className="btn btn-ghost" to="/projects">← All projects</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
