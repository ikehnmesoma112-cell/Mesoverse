import { useState } from 'react';
import { useContent } from '../../context/ContentContext';
import { getMediaUrl } from '../../lib/cms';

export default function AdminImageField({ label, value, onChange, folder = 'uploads', previewAlt = 'Preview', disabled = false, onUploadingChange }) {
  const { uploadMedia } = useContent();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const previewSrc = value ? getMediaUrl(value) : '';

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);
    onUploadingChange?.(true);
    try {
      const path = await uploadMedia(file, folder);
      onChange(path);
    } catch (err) {
      setError(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
      onUploadingChange?.(false);
      e.target.value = '';
    }
  };

  return (
    <div className="field">
      <label>{label}</label>
      {previewSrc ? <img className="admin-preview" src={previewSrc} alt={previewAlt} style={{ marginBottom: '0.75rem' }} /> : null}
      <input type="text" value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder="Image path or URL" />
      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <label className="btn btn-secondary btn-sm" style={{ width: 'auto', cursor: 'pointer' }}>
          {uploading ? 'Uploading...' : 'Upload image'}
          <input type="file" accept="image/*" onChange={onFile} style={{ display: 'none' }} disabled={uploading || disabled} />
        </label>
        {value ? <button type="button" className="btn btn-ghost btn-sm" onClick={() => onChange('')}>Remove</button> : null}
      </div>
      {error ? <p className="field-error">{error}</p> : null}
    </div>
  );
}
