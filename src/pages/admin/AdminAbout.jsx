import { useEffect, useState } from 'react';
import { useContent } from '../../context/ContentContext';
import AdminImageField from './AdminImageField';

export default function AdminAbout() {
  const { content, saveSiteSettings } = useContent();
  const [about, setAbout] = useState(content.about);
  const [site, setSite] = useState(content.site);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => { setAbout(content.about); setSite(content.site); }, [content.about, content.site]);
  const setAboutField = (k,v)=>setAbout(a=>({...a,[k]:v}));
  const setBrand = (k,v)=>setSite(s=>({...s, brand:{...s.brand,[k]:v}}));

  const save = async () => {
    setSaving(true); setStatus('');
    try {
      await saveSiteSettings(site, { ...about, interests: Array.isArray(about.interests) ? about.interests : String(about.interests).split(',').map(s=>s.trim()).filter(Boolean), bio: Array.isArray(about.bio) ? about.bio : String(about.bio).split('\n').map(s=>s.trim()).filter(Boolean) });
      setStatus('Saved.');
    } catch (err) { setStatus(err.message || 'Save failed.'); }
    finally { setSaving(false); }
  };

  const bioText = Array.isArray(about.bio) ? about.bio.join('\n\n') : (about.bio || '');
  const interestsText = Array.isArray(about.interests) ? about.interests.join(', ') : (about.interests || '');
  const skillsText = Array.isArray(about.skills) ? about.skills.map(s=>`${s.label}: ${s.level}`).join('\n') : '';

  return (
    <>
      <div className="admin-header"><div><p className="section-label">About & Profile</p><h1>Personal information</h1><p>Update your bio, portrait, skills, and brand intro.</p></div></div>
      <div className="admin-panel">
        <h2>Profile content</h2>
        <div className="admin-form admin-form-grid">
          <div className="field span-2"><label>Brand intro (homepage/about)</label><textarea value={site.brand?.intro || ''} onChange={e=>setBrand('intro', e.target.value)} /></div>
          <div className="field span-2"><label>About intro</label><textarea value={about.intro || ''} onChange={e=>setAboutField('intro', e.target.value)} /></div>
          <div className="field span-2"><label>Biography paragraphs (separate with a blank line)</label><textarea style={{minHeight:'180px'}} value={bioText} onChange={e=>setAboutField('bio', e.target.value.split(/\n\s*\n/).map(s=>s.trim()).filter(Boolean))} /></div>
          <div className="field span-2"><label>Interests (comma separated)</label><input value={interestsText} onChange={e=>setAboutField('interests', e.target.value.split(',').map(s=>s.trim()).filter(Boolean))} /></div>
          <div className="field span-2"><label>Skills (one per line: Label: Level)</label><textarea value={skillsText} onChange={e=>setAboutField('skills', e.target.value.split('\n').map(line=>{ const [label,...rest]=line.split(':'); return { label:(label||'').trim(), level:rest.join(':').trim() || 'In progress' }; }).filter(s=>s.label))} /></div>
          <div className="field span-2"><AdminImageField label="About portrait" value={about.portrait} onChange={v=>setAboutField('portrait', v)} folder="personal" previewAlt="About portrait" /></div>
        </div>
        <div className="admin-actions" style={{marginTop:'1rem'}}><button className="btn btn-primary btn-sm" type="button" disabled={saving} onClick={save}>{saving?'Saving...':'Save profile'}</button></div>
        {status ? <div className={`form-status ${status==='Saved.'?'success':'error'}`}>{status}</div> : null}
      </div>
    </>
  );
}
