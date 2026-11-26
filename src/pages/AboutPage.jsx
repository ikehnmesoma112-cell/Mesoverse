import SectionHeading from '../components/common/SectionHeading';
import PlaceholderImage from '../components/common/PlaceholderImage';
import { useContent } from '../context/ContentContext';

export default function AboutPage() {
  const { content } = useContent();
  const { about, site } = content;

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="section-label">About</p>
          <h1 className="section-title">The story behind <em>MESOVERSE</em></h1>
          <p className="section-intro">A closer look at the person, creativity, and curiosity behind this digital space.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '1rem' }}>
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div className="card" style={{ padding: '1rem' }}>
            <PlaceholderImage src={about.portrait || site.images.aboutPortrait} fallback="/images/personal/about-placeholder.svg" alt="Portrait placeholder for Nmesoma" style={{ width: '100%', borderRadius: '18px', aspectRatio: '4/4.5', objectFit: 'cover' }} />
          </div>
          <div>
            <SectionHeading label="Hello, I'm Nmesoma" title={<>Creative, curious, and <em>always learning</em></>} intro={about.intro} />
            <div style={{ display: 'grid', gap: '1rem', color: 'var(--text-muted)', lineHeight: 1.9 }}>
              {about.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container grid-2">
          <div className="card" style={{ padding: '2rem' }}>
            <p className="section-label">Creative interests</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {about.interests.map((item) => <span key={item} className="tag">{item}</span>)}
            </div>
          </div>
          <div className="card" style={{ padding: '2rem' }}>
            <p className="section-label">Growing skills</p>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {about.skills.map((skill) => (
                <div key={skill.label} style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', borderBottom: '1px solid rgba(196,165,242,0.1)', paddingBottom: '0.75rem' }}>
                  <span>{skill.label}</span>
                  <span className="muted">{skill.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
