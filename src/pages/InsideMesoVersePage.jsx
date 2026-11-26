import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PlaceholderImage from '../components/common/PlaceholderImage';
import { useContent } from '../context/ContentContext';
import { formatDate } from '../lib/content';
import { journalCategories } from '../data/siteConfig';

const POSTS_PER_PAGE = 6;

export default function InsideMesoVersePage() {
  const { content } = useContent();
  const [filter, setFilter] = useState('All');
  const [visible, setVisible] = useState(POSTS_PER_PAGE);
  const posts = useMemo(() => (
    [...content.journalPosts]
      .filter((p) => p.published)
      .sort((a, b) => String(b.postDate).localeCompare(String(a.postDate)))
  ), [content.journalPosts]);
  const categories = ['All', ...journalCategories];
  const filtered = filter === 'All' ? posts : posts.filter((p) => p.category === filter);
  const shown = filtered.slice(0, visible);

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="section-label">Inside MESOVERSE</p>
          <h1 className="section-title">A visual journal of <em>creativity in motion</em></h1>
          <p className="section-intro">A picture-first space for AI creations, design work, learning moments, and personal experiments.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '1rem' }}>
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2rem' }}>
            {categories.map((cat) => (
              <button key={cat} type="button" className={`btn btn-sm ${filter === cat ? 'btn-primary' : 'btn-secondary'}`} onClick={() => { setFilter(cat); setVisible(POSTS_PER_PAGE); }}>
                {cat}
              </button>
            ))}
          </div>

          {shown.length ? (
            <>
              <div className="grid-3">
                {shown.map((post) => (
                  <article key={post.id} className="card card-hover">
                    <Link to={`/inside-mesoverse/${post.slug}`}>
                      <PlaceholderImage src={post.imagePath} fallback="/images/journal/journal-placeholder.svg" alt={post.title} style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover' }} />
                    </Link>
                    <div style={{ padding: '1.5rem' }}>
                      <p className="tag" style={{ marginBottom: '0.75rem' }}>{post.category}</p>
                      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 500, marginBottom: '0.5rem' }}>
                        <Link to={`/inside-mesoverse/${post.slug}`}>{post.title}</Link>
                      </h2>
                      <p className="muted" style={{ marginBottom: '0.75rem' }}>{post.caption}</p>
                      <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>{formatDate(post.postDate)}</p>
                    </div>
                  </article>
                ))}
              </div>
              {filtered.length > visible ? (
                <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
                  <button type="button" className="btn btn-secondary" onClick={() => setVisible((v) => v + POSTS_PER_PAGE)}>Load more</button>
                </div>
              ) : null}
            </>
          ) : (
            <div className="empty-state"><h3>No journal entries yet</h3><p>When new moments are published, they’ll appear here.</p></div>
          )}
        </div>
      </section>
    </>
  );
}
