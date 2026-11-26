import { Link, useParams } from 'react-router-dom';
import PlaceholderImage from '../components/common/PlaceholderImage';
import { useContent } from '../context/ContentContext';
import { formatDate } from '../lib/content';

function getEmbedUrl(url) {
  if (!url) return '';
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtube.com')) {
      const id = parsed.searchParams.get('v');
      return id ? `https://www.youtube.com/embed/${id}` : '';
    }
    if (parsed.hostname === 'youtu.be') {
      return `https://www.youtube.com/embed/${parsed.pathname.slice(1)}`;
    }
  } catch {
    return '';
  }
  return '';
}

export default function JournalPostPage() {
  const { slug } = useParams();
  const { content } = useContent();
  const post = content.journalPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="section-label">Journal entry not found</p>
          <h1 className="section-title">This entry isn’t available.</h1>
          <div style={{ marginTop: '2rem' }}><Link className="btn btn-primary" to="/inside-mesoverse">Back to journal</Link></div>
        </div>
      </section>
    );
  }

  const embed = post.embedUrl || getEmbedUrl(post.externalUrl);

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="section-label">{post.category}</p>
          <h1 className="section-title">{post.title}</h1>
          <p className="section-intro">{post.caption}</p>
          <p style={{ marginTop: '1rem', color: 'var(--text-dim)' }}>{formatDate(post.postDate)}</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: '1rem' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="card" style={{ padding: '1rem', marginBottom: '2rem' }}>
            <PlaceholderImage src={post.imagePath} fallback="/images/journal/journal-placeholder.svg" alt={post.title} style={{ width: '100%', borderRadius: '18px', maxHeight: '720px', objectFit: 'cover' }} />
          </div>
          {post.description ? <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, marginBottom: '1.5rem' }}>{post.description}</p> : null}
          {embed ? (
            <div style={{ marginBottom: '1.5rem', aspectRatio: '16/9', borderRadius: '18px', overflow: 'hidden', border: '1px solid var(--border)' }}>
              <iframe src={embed} title={post.title} style={{ width: '100%', height: '100%', border: 0 }} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            </div>
          ) : null}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {post.externalUrl ? <a className="btn btn-primary" href={post.externalUrl} target="_blank" rel="noreferrer noopener">Open original link</a> : null}
            <Link className="btn btn-secondary" to="/inside-mesoverse">Back to journal</Link>
          </div>
        </div>
      </section>
    </>
  );
}
