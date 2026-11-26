import { useContent } from '../../context/ContentContext';

export default function AdminOverview() {
  const { content } = useContent();
  const totalProjects = content.projects.length;
  const totalPosts = content.journalPosts.length;
  const drafts = content.journalPosts.filter((p) => !p.published).length;
  const published = content.journalPosts.filter((p) => p.published).length;
  const recent = [...content.journalPosts].sort((a,b) => String(b.postDate).localeCompare(String(a.postDate))).slice(0,5);

  return (
    <>
      <div className="admin-header">
        <div>
          <p className="section-label">Overview</p>
          <h1>Dashboard</h1>
          <p>Manage your MESOVERSE content, images, and settings.</p>
        </div>
      </div>
      <div className="admin-stats">
        {[['Total projects', totalProjects], ['Total journal posts', totalPosts], ['Draft posts', drafts], ['Published posts', published]].map(([label, value]) => (
          <div key={label} className="admin-stat"><div className="label">{label}</div><div className="value">{value}</div></div>
        ))}
      </div>
      <div className="admin-panel">
        <h2>Recent journal updates</h2>
        <p>Latest entries across drafts and published posts.</p>
        {recent.length ? (
          <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Title</th><th>Category</th><th>Date</th><th>Status</th></tr></thead><tbody>
            {recent.map((post) => (
              <tr key={post.id}><td>{post.title}</td><td>{post.category}</td><td>{post.postDate || '?'}</td><td><span className={`admin-badge ${post.published ? '' : 'draft'}`}>{post.published ? 'Published' : 'Draft'}</span></td></tr>
            ))}
          </tbody></table></div>
        ) : <p className="admin-note">No journal posts yet.</p>}
      </div>
    </>
  );
}
