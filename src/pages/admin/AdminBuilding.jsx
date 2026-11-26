import { useState } from 'react';
import { useContent } from '../../context/ContentContext';
import { buildingStatuses } from '../../data/siteConfig';
import AdminImageField from './AdminImageField';
const empty = () => ({ title:'', description:'', imagePath:'', status:'In Progress', category:'', projectDate:new Date().toISOString().slice(0,10), published:true });

export default function AdminBuilding() {
  const { content, upsertBuildingItem, deleteBuildingItem } = useContent();
  const [form, setForm] = useState(empty());
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const items = [...content.buildingItems].sort((a,b)=>String(b.projectDate).localeCompare(String(a.projectDate)));
  const set = (k,v)=>setForm(f=>({...f,[k]:v}));
  const edit = (item)=>{ setEditingId(item.id); setForm({...empty(), ...item}); setError(''); };
  const reset = ()=>{ setEditingId(null); setForm(empty()); setError(''); };
  const save = async ()=>{ setError(''); if(!form.title.trim()) return setError('Title is required.'); setSaving(true); try { await upsertBuildingItem({ ...form, id: editingId||form.id }); reset(); } catch(err){ setError(err.message||'Failed to save item.'); } finally { setSaving(false); } };
  const remove = async (id)=>{ if(!window.confirm('Delete this item?')) return; try { await deleteBuildingItem(id); if(editingId===id) reset(); } catch(err){ setError(err.message||'Failed to delete item.'); } };
  return (
    <>
      <div className="admin-header"><div><p className="section-label">Creative Lab</p><h1>Currently Building</h1><p>Manage what you?re currently building, learning, or experimenting with.</p></div></div>
      <div className="admin-panel"><h2>{editingId?'Edit item':'New item'}</h2><div className="admin-form admin-form-grid">
        <div className="field"><label>Title</label><input value={form.title} onChange={e=>set('title',e.target.value)} /></div>
        <div className="field"><label>Status</label><select value={form.status} onChange={e=>set('status',e.target.value)}>{buildingStatuses.map(s=><option key={s} value={s}>{s}</option>)}</select></div>
        <div className="field"><label>Category</label><input value={form.category} onChange={e=>set('category',e.target.value)} /></div>
        <div className="field"><label>Date</label><input type="date" value={form.projectDate||''} onChange={e=>set('projectDate',e.target.value)} /></div>
        <div className="field span-2"><label>Description</label><textarea value={form.description} onChange={e=>set('description',e.target.value)} /></div>
        <div className="field span-2"><AdminImageField label="Image" value={form.imagePath} onChange={v=>set('imagePath',v)} folder="creative" previewAlt={form.title || 'Building preview'} /></div>
        <label className="admin-check span-2"><input type="checkbox" checked={form.published} onChange={e=>set('published',e.target.checked)} /> Published</label>
      </div><div className="admin-actions" style={{marginTop:'1rem'}}><button className="btn btn-primary btn-sm" type="button" disabled={saving} onClick={save}>{saving?'Saving...':'Save item'}</button>{editingId?<button className="btn btn-ghost btn-sm" type="button" onClick={reset}>Cancel</button>:null}</div>{error?<div className="form-status error">{error}</div>:null}</div>
      <div className="admin-panel"><h2>All items</h2><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Title</th><th>Status</th><th>Date</th><th>Published</th><th>Actions</th></tr></thead><tbody>
        {items.map(item=>(<tr key={item.id}><td>{item.title}</td><td>{item.status}</td><td>{item.projectDate||'?'}</td><td><span className={`admin-badge ${item.published?'':'draft'}`}>{item.published?'Published':'Hidden'}</span></td><td><div className="admin-actions"><button className="btn btn-secondary btn-sm" type="button" onClick={()=>edit(item)}>Edit</button><button className="btn btn-ghost btn-sm" type="button" onClick={()=>remove(item.id)}>Delete</button></div></td></tr>))}
      </tbody></table></div></div>
    </>
  );
}
