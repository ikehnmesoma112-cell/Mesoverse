import { useState } from 'react';
import { useContent } from '../../context/ContentContext';
import { slugify } from '../../lib/content';
import { journalCategories } from '../../data/siteConfig';
import AdminImageField from './AdminImageField';

const empty = () => ({ title: '', slug: '', caption: '', description: '', category: 'New Experiments', imagePath: '', externalUrl: '', embedUrl: '', postDate: new Date().toISOString().slice(0,10), published: false });

export default function AdminJournal() {
  const { content, upsertJournalPost, deleteJournalPost } = useContent();
  const [form, setForm] = useState(empty());
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);
  const [error, setError] = useState('');
  const posts = [...content.journalPosts].sort((a,b)=>String(b.postDate).localeCompare(String(a.postDate)));

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const edit = (p) => { setEditingId(p.id); setForm({ ...empty(), ...p }); setError(''); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const reset = () => { setEditingId(null); setForm(empty()); setError(''); };

  const save = async (publishState = form.published) => {
    setError('');
    if (imageUploading) return setError('Please wait for the image upload to finish.');
    if (!form.title.trim()) return setError('Title is required.');
    if (!form.caption.trim()) return setError('Caption is required.');
    setSaving(true);
    try {
      await upsertJournalPost({ ...form, id: editingId || form.id, published: publishState, slug: form.slug || slugify(form.title) });
      reset();
    } catch (err) { setError(err.message || 'Failed to save journal post.'); }
    finally { setSaving(false); }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this journal post? This cannot be undone.')) return;
    setError('');
    try { await deleteJournalPost(id); if (editingId === id) reset(); }
    catch (err) { setError(err.message || 'Failed to delete journal post.'); }
  };

  return (
    <>
      <div className="admin-header"><div><p className="section-label">Journal</p><h1>Inside MESOVERSE</h1><p>Create, edit, publish, and manage visual journal entries.</p></div></div>
      <div className="admin-panel">
        <h2>{editingId ? 'Edit journal post' : 'New journal post'}</h2>
        <p>Upload an image, add details, save as draft, or publish.</p>
        <div className="admin-form admin-form-grid">
          <div className="field"><label>Title</label><input value={form.title} onChange={(e)=>set('title', e.target.value)} /></div>
          <div className="field"><label>Slug</label><input value={form.slug} onChange={(e)=>set('slug', e.target.value)} placeholder="auto-from-title" /></div>
          <div className="field"><label>Category</label><select value={form.category} onChange={(e)=>set('category', e.target.value)}>{journalCategories.map((c)=><option key={c} value={c}>{c}</option>)}</select></div>
          <div className="field"><label>Date</label><input type="date" value={form.postDate || ''} onChange={(e)=>set('postDate', e.target.value)} /></div>
          <div className="field span-2"><label>Caption</label><input value={form.caption} onChange={(e)=>set('caption', e.target.value)} /></div>
          <div className="field span-2"><label>Longer description (optional)</label><textarea value={form.description} onChange={(e)=>set('description', e.target.value)} /></div>
          <div className="field span-2"><AdminImageField label="Journal image" value={form.imagePath} onChange={(v)=>set('imagePath', v)} folder="journal" previewAlt={form.title || 'Journal preview'} disabled={saving} onUploadingChange={setImageUploading} /></div>
          <div className="field"><label>External link (optional)</label><input type="url" value={form.externalUrl} onChange={(e)=>set('externalUrl', e.target.value)} placeholder="https://..." /></div>
          <div className="field"><label>YouTube embed URL (optional)</label><input type="url" value={form.embedUrl} onChange={(e)=>set('embedUrl', e.target.value)} placeholder="https://www.youtube.com/embed/..." /></div>
          <label className="admin-check span-2"><input type="checkbox" checked={form.published} onChange={(e)=>set('published', e.target.checked)} /> Published</label>
        </div>
        <div className="admin-actions" style={{ marginTop: '1rem' }}>
          <button className="btn btn-secondary btn-sm" type="button" disabled={saving || imageUploading} onClick={()=>save(false)}>Save draft</button>
          <button className="btn btn-primary btn-sm" type="button" disabled={saving || imageUploading} onClick={()=>save(true)}>{saving ? 'Saving...' : 'Publish / Save'}</button>
          {editingId ? <button className="btn btn-ghost btn-sm" type="button" disabled={saving || imageUploading} onClick={reset}>Cancel edit</button> : null}
        </div>
        {error ? <div className="form-status error">{error}</div> : null}
      </div>

      <div className="admin-panel">
        <h2>All journal posts</h2>
        <p>Drafts and published entries.</p>
        <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Title</th><th>Category</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead><tbody>
          {posts.map((p) => (
            <tr key={p.id}><td>{p.title}</td><td>{p.category}</td><td>{p.postDate || '?'}</td><td><span className={`admin-badge ${p.published ? '' : 'draft'}`}>{p.published ? 'Published' : 'Draft'}</span></td><td><div className="admin-actions"><button className="btn btn-secondary btn-sm" type="button" onClick={()=>edit(p)}>Edit</button><button className="btn btn-ghost btn-sm" type="button" onClick={()=>remove(p.id)}>Delete</button></div></td></tr>
          ))}
        </tbody></table></div>
      </div>
    </>
  );
}
