import { Link } from 'react-router-dom';
import { useContent } from '../../context/ContentContext';
import { siteConfig } from '../../data/siteConfig';

const socialLabels = {
  whatsapp: 'WhatsApp',
  facebook: 'Facebook',
  youtube: 'YouTube',
  tiktok: 'TikTok',
  github: 'GitHub',
  linkedin: 'LinkedIn',
  email: 'Email',
};

export default function Footer() {
  const { content } = useContent();
  const socialLinks = content?.site?.socialLinks || siteConfig.socialLinks;
  const links = Object.entries(socialLinks).filter(([, value]) => value);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand" to="/">MESO<span>VERSE</span></Link>
            <p>{content?.site?.brand?.supportingStatement || siteConfig.brand.supportingStatement}</p>
          </div>

          <div>
            <p className="footer-title">Explore</p>
            <div className="footer-links">
              {siteConfig.navigation.map((item) => (
                <Link key={item.path} to={item.path}>{item.label}</Link>
              ))}
            </div>
          </div>

          <div>
            <p className="footer-title">Connect</p>
            <div className="footer-socials">
              {links.length ? links.map(([key, value]) => {
                const href = key === 'email' ? `mailto:${value}` : value;
                const external = key !== 'email';
                return (
                  <a
                    key={key}
                    className="social-chip"
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer noopener' : undefined}
                  >
                    {socialLabels[key] || key}
                  </a>
                );
              }) : <span className="muted">Social links can be added from site settings.</span>}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>? {new Date().getFullYear()} MESOVERSE. Created by Nmesoma.</p>
          <p>Built with care, curiosity, and creativity.</p>
        </div>
      </div>
    </footer>
  );
}
