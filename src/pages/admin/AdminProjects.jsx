import { useState } from 'react';
import { useContent } from '../../context/ContentContext';
import { slugify } from '../../lib/content';
import { projectStatuses } from '../../data/siteConfig';
import AdminImageField from './AdminImageField';

const empty = () => ({ title:'', slug:'', category:'Web Development', shortDescription:'', fullDescription:'', technologies:'', status:'In progress', liveUrl:'', githubUrl:'', featured:false, published:true, imagePath:'', galleryPaths:'' });

function toForm(p) { return { ...empty(), ...p, technologies: Array.isArray(p.technologies) ? p.technologies.join(', ') : (p.technologies || ''), galleryPaths: Array.isArray(p.galleryPaths) ? p.galleryPaths.join('\n') : (p.galleryPaths || '') }; }
function fromForm(f, editingId) { return { ...f, id: editingId || f.id, slug: f.slug || slugify(f.title), technologies: f.technologies.split(',').map(s=>s.trim()).filter(Boolean), galleryPaths: f.galleryPaths.split('\n').map(s=>s.trim()).filter(Boolean) }; }

export default function AdminProjects() {
  const { content, upsertProject, deleteProject } = useContent();
  const [form, setForm] = useState(empty());
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const projects = [...content.projects].sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));
  const set = (k,v)=>setForm(f=>({...f,[k]:v}));
  const edit = (p)=>{ setEditingId(p.id); setForm(toForm(p)); setError(''); window.scrollTo({top:0,behavior:'smooth'}); };
  const reset = ()=>{ setEditingId(null); setForm(empty()); setError(''); };

  const save = async () => {
    setError('');
    if (!form.title.trim()) return setError('Title is required.');
    if (!form.shortDescription.trim()) return setError('Short description is required.');
    setSaving(true);
    try { await upsertProject(fromForm(form, editingId)); reset(); }
    catch (err) { setError(err.message || 'Failed to save project.'); }
    finally { setSaving(false); }
  };
  const remove = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try { await deleteProject(id); if (editingId===id) reset(); } catch (err) { setError(err.message || 'Failed to delete project.'); }
  };

  return (
    <>
      <div className="admin-header"><div><p className="section-label">Projects</p><h1>Project portfolio</h1><p>Add, edit, publish, and manage projects.</p></div></div>
      <div className="admin-panel">
        <h2>{editingId ? 'Edit project' : 'New project'}</h2>
        <p>Include real details and links. Leave URLs empty if not available.</p>
        <div className="admin-form admin-form-grid">
          <div className="field"><label>Title</label><input value={form.title} onChange={e=>set('title',e.target.value)} /></div>
          <div className="field"><label>Slug</label><input value={form.slug} onChange={e=>set('slug',e.target.value)} placeholder="auto-from-title" /></div>
          <div className="field"><label>Category</label><input value={form.category} onChange={e=>set('category',e.target.value)} placeholder="Web Development" /></div>
          <div className="field"><label>Status</label><select value={form.status} onChange={e=>set('status',e.target.value)}>{projectStatuses.map(s=><option key={s} value={s}>{s}</option>)}</select></div>
          <div className="field span-2"><label>Short description</label><textarea value={form.shortDescription} onChange={e=>set('shortDescription',e.target.value)} /></div>
          <div className="field span-2"><label>Full description</label><textarea value={form.fullDescription} onChange={e=>set('fullDescription',e.target.value)} /></div>
          <div className="field span-2"><label>Technologies (comma separated)</label><input value={form.technologies} onChange={e=>set('technologies',e.target.value)} placeholder="HTML, CSS, JavaScript" /></div>
          <div className="field"><label>Live URL</label><input type="url" value={form.liveUrl} onChange={e=>set('liveUrl',e.target.value)} placeholder="https://..." /></div>
          <div className="field"><label>GitHub URL</label><input type="url" value={form.githubUrl} onChange={e=>set('githubUrl',e.target.value)} placeholder="https://github.com/..." /></div>
          <div className="field span-2"><AdminImageField label="Main image" value={form.imagePath} onChange={v=>set('imagePath',v)} folder="projects" previewAlt={form.title || 'Project preview'} /></div>
          <div className="field span-2"><label>Gallery image paths/URLs (one per line)</label><textarea value={form.galleryPaths} onChange={e=>set('galleryPaths',e.target.value)} placeholder="/images/projects/..." /></div>
          <label className="admin-check"><input type="checkbox" checked={form.featured} onChange={e=>set('featured',e.target.checked)} /> Featured</label>
          <label className="admin-check"><input type="checkbox" checked={form.published} onChange={e=>set('published',e.target.checked)} /> Published</label>
        </div>
        <div className="admin-actions" style={{marginTop:'1rem'}}>
          <button className="btn btn-primary btn-sm" type="button" disabled={saving} onClick={save}>{saving ? 'Saving...' : 'Save project'}</button>
          {editingId ? <button className="btn btn-ghost btn-sm" type="button" onClick={reset}>Cancel edit</button> : null}
        </div>
        {error ? <div className="form-status error">{error}</div> : null}
      </div>
      <div className="admin-panel">
        <h2>All projects</h2>
        <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Title</th><th>Category</th><th>Status</th><th>Published</th><th>Actions</th></tr></thead><tbody>
          {projects.map(p => (<tr key={p.id}><td>{p.title}</td><td>{p.category}</td><td>{p.status}</td><td><span className={`admin-badge ${p.published?'':'draft'}`}>{p.published?'Published':'Draft'}</span></td><td><div className="admin-actions"><button className="btn btn-secondary btn-sm" type="button" onClick={()=>edit(p)}>Edit</button><button className="btn btn-ghost btn-sm" type="button" onClick={()=>remove(p.id)}>Delete</button></div></td></tr>))}
        </tbody></table></div>
      </div>
    </>
  );
}
