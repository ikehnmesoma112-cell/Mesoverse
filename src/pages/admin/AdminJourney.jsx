import { useState } from 'react';
import { useContent } from '../../context/ContentContext';
const empty = () => ({ title:'', description:'', milestoneDate:'', sortOrder:0, published:true });

export default function AdminJourney() {
  const { content, upsertJourneyMilestone, deleteJourneyMilestone } = useContent();
  const [form, setForm] = useState(empty());
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const items = [...content.journeyMilestones].sort((a,b)=>(a.sortOrder||0)-(b.sortOrder||0));
  const set = (k,v)=>setForm(f=>({...f,[k]:v}));
  const edit = (item)=>{ setEditingId(item.id); setForm({...empty(), ...item}); setError(''); };
  const reset = ()=>{ setEditingId(null); setForm(empty()); setError(''); };
  const save = async ()=>{ setError(''); if(!form.title.trim()) return setError('Title is required.'); setSaving(true); try { await upsertJourneyMilestone({ ...form, id: editingId||form.id, sortOrder:Number(form.sortOrder||0) }); reset(); } catch(err){ setError(err.message||'Failed to save milestone.'); } finally { setSaving(false); } };
  const remove = async (id)=>{ if(!window.confirm('Delete this milestone?')) return; try { await deleteJourneyMilestone(id); if(editingId===id) reset(); } catch(err){ setError(err.message||'Failed to delete milestone.'); } };
  return (
    <>
      <div className="admin-header"><div><p className="section-label">Journey</p><h1>My Journey milestones</h1><p>Add and manage timeline milestones.</p></div></div>
      <div className="admin-panel"><h2>{editingId?'Edit milestone':'New milestone'}</h2><div className="admin-form admin-form-grid">
        <div className="field span-2"><label>Title</label><input value={form.title} onChange={e=>set('title',e.target.value)} /></div>
        <div className="field span-2"><label>Description</label><textarea value={form.description} onChange={e=>set('description',e.target.value)} /></div>
        <div className="field"><label>Date / label (optional)</label><input value={form.milestoneDate} onChange={e=>set('milestoneDate',e.target.value)} placeholder="2024 or Leave blank" /></div>
        <div className="field"><label>Sort order</label><input type="number" value={form.sortOrder} onChange={e=>set('sortOrder',e.target.value)} /></div>
        <label className="admin-check span-2"><input type="checkbox" checked={form.published} onChange={e=>set('published',e.target.checked)} /> Published</label>
      </div><div className="admin-actions" style={{marginTop:'1rem'}}><button className="btn btn-primary btn-sm" type="button" disabled={saving} onClick={save}>{saving?'Saving...':'Save milestone'}</button>{editingId?<button className="btn btn-ghost btn-sm" type="button" onClick={reset}>Cancel</button>:null}</div>{error?<div className="form-status error">{error}</div>:null}</div>
      <div className="admin-panel"><h2>All milestones</h2><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Order</th><th>Title</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead><tbody>
        {items.map(item=>(<tr key={item.id}><td>{item.sortOrder}</td><td>{item.title}</td><td>{item.milestoneDate||'?'}</td><td><span className={`admin-badge ${item.published?'':'draft'}`}>{item.published?'Published':'Hidden'}</span></td><td><div className="admin-actions"><button className="btn btn-secondary btn-sm" type="button" onClick={()=>edit(item)}>Edit</button><button className="btn btn-ghost btn-sm" type="button" onClick={()=>remove(item.id)}>Delete</button></div></td></tr>))}
      </tbody></table></div></div>
    </>
  );
}
