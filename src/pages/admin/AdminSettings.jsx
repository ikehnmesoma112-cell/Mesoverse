import { useEffect, useState } from 'react';
import { useContent } from '../../context/ContentContext';
import AdminImageField from './AdminImageField';

export default function AdminSettings() {
  const { content, saveSiteSettings } = useContent();
  const [site, setSite] = useState(content.site);
  const [about, setAbout] = useState(content.about);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');
  useEffect(()=>{ setSite(content.site); setAbout(content.about); }, [content.site, content.about]);
  const setSocial = (k,v)=>setSite(s=>({...s, socialLinks:{...s.socialLinks,[k]:v}}));
  const setImage = (k,v)=>setSite(s=>({...s, images:{...s.images,[k]:v}}));
  const setBrand = (k,v)=>setSite(s=>({...s, brand:{...s.brand,[k]:v}}));
  const save = async ()=>{ setSaving(true); setStatus(''); try { await saveSiteSettings(site, about); setStatus('Saved.'); } catch(err){ setStatus(err.message || 'Save failed.'); } finally { setSaving(false); } };

  return (
    <>
      <div className="admin-header"><div><p className="section-label">Settings</p><h1>Site & social settings</h1><p>Manage brand text, hero/about images, and social links.</p></div></div>
      <div className="admin-panel"><h2>Brand & images</h2><div className="admin-form admin-form-grid">
        <div className="field span-2"><label>Homepage tagline</label><input value={site.brand?.tagline || ''} onChange={e=>setBrand('tagline', e.target.value)} /></div>
        <div className="field span-2"><label>Supporting statement</label><textarea value={site.brand?.supportingStatement || ''} onChange={e=>setBrand('supportingStatement', e.target.value)} /></div>
        <div className="field span-2"><AdminImageField label="Hero portrait image" value={site.images?.heroPortrait || ''} onChange={v=>setImage('heroPortrait', v)} folder="personal" previewAlt="Hero portrait" /></div>
        <div className="field span-2"><AdminImageField label="About portrait image (site setting)" value={site.images?.aboutPortrait || ''} onChange={v=>setImage('aboutPortrait', v)} folder="personal" previewAlt="About portrait" /></div>
      </div></div>
      <div className="admin-panel"><h2>Social links</h2><p>Leave blank to hide a link from the footer. WhatsApp should remain a full wa.me URL.</p><div className="admin-form admin-form-grid">
        {Object.entries(site.socialLinks || {}).map(([key, value]) => (
          <div className="field" key={key}><label>{key.charAt(0).toUpperCase()+key.slice(1)} URL / value</label><input value={value} onChange={e=>setSocial(key, e.target.value)} placeholder={key==='email' ? 'you@example.com' : 'https://...'} /></div>
        ))}
      </div><div className="admin-actions" style={{marginTop:'1rem'}}><button className="btn btn-primary btn-sm" type="button" disabled={saving} onClick={save}>{saving?'Saving...':'Save settings'}</button></div>{status ? <div className={`form-status ${status==='Saved.'?'success':'error'}`}>{status}</div> : null}</div>
      <div className="admin-panel"><h2>Image management notes</h2><p className="admin-note">Uploads go to the Supabase <code>media</code> storage bucket. You can also paste a path or full URL in any image field. For public repo assets, place files under <code>public/images/...</code>.</p></div>
    </>
  );
}
