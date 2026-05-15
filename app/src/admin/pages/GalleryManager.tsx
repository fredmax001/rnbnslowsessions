import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { Plus, Pencil, Trash2, ExternalLink, EyeOff, ArrowUp, ArrowDown, Save, X } from 'lucide-react';

interface Album {
  id: number; title: string; subtitle: string; cover_image: string;
  external_url: string; category: string; is_visible: number; sort_order: number;
}
const emptyForm = { id: 0, title: '', subtitle: '', cover_image: '', external_url: '', category: '', sort_order: 0, is_visible: true };
const card: React.CSSProperties = { background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '20px' };
const inputStyle: React.CSSProperties = { width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '9px 12px', fontSize: '13px', color: '#F5F5F0', outline: 'none' };
const labelStyle: React.CSSProperties = { display: 'block', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'rgba(245,245,240,0.4)', marginBottom: '6px', fontWeight: 600 };

function ImagesIcon({ size }: { size: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </svg>
  );
}

export default function GalleryManager() {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [reordering, setReordering] = useState(false);
  const [orderChanged, setOrderChanged] = useState(false);

  const load = () => { api.getAllGalleryAlbums().then(data => { setAlbums(data); setOrderChanged(false); }).catch(() => {}); };
  useEffect(() => { load(); }, []);

  const openNew = () => { setForm(emptyForm); setCoverFile(null); setModalOpen(true); };
  const openEdit = (a: Album) => { setForm({ ...a, is_visible: !!a.is_visible } as any); setCoverFile(null); setModalOpen(true); };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (k !== 'id' && v !== null && v !== undefined) data.append(k, String(v)); });
      if (coverFile) data.append('cover', coverFile);
      if (form.id) { await api.updateGalleryAlbum(form.id, data); } else { await api.createGalleryAlbum(data); }
      setModalOpen(false); load();
    } catch (err: any) { alert(err.message); } finally { setSaving(false); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this album?')) return;
    try { await api.deleteGalleryAlbum(id); load(); } catch (err: any) { alert(err.message); }
  };

  const moveAlbum = (index: number, dir: 'up' | 'down') => {
    const ni = dir === 'up' ? index - 1 : index + 1;
    if (ni < 0 || ni >= albums.length) return;
    const arr = [...albums]; const [moved] = arr.splice(index, 1); arr.splice(ni, 0, moved);
    setAlbums(arr.map((a, i) => ({ ...a, sort_order: i }))); setOrderChanged(true);
  };

  const saveOrder = async () => {
    setReordering(true);
    try { await api.reorderGalleryAlbums(albums.map((a, i) => ({ id: a.id, sort_order: i }))); setOrderChanged(false); load(); }
    catch (err: any) { alert(err.message); } finally { setReordering(false); }
  };

  const fi = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => { e.currentTarget.style.borderColor = 'rgba(210,31,31,0.5)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(210,31,31,0.08)'; };
  const bi = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = 'none'; };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', fontFamily: "'Inter', sans-serif" }}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: '#F5F5F0', fontWeight: 700 }}>Gallery Albums</h2>
          <p className="text-[13px] mt-1" style={{ color: 'rgba(245,245,240,0.4)' }}>Manage photo album folders · use arrows to reorder</p>
        </div>
        <button onClick={openNew} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold"
          style={{ background: 'linear-gradient(135deg,#D21F1F,#a01818)', color: '#fff', boxShadow: '0 4px 20px rgba(210,31,31,0.3)' }}>
          <Plus size={15} /> New Album
        </button>
      </div>

      <div className="flex items-center justify-between px-5 py-3.5 mb-5 rounded-2xl" style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.05)' }}>
        <p className="text-[13px]" style={{ color: 'rgba(245,245,240,0.5)' }}>
          {albums.length} album{albums.length !== 1 ? 's' : ''}{orderChanged && <span style={{ color: 'rgba(234,179,8,0.8)', marginLeft: '8px' }}>· Unsaved order changes</span>}
        </p>
        <button onClick={saveOrder} disabled={reordering || !orderChanged}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[12px] font-semibold"
          style={{ background: orderChanged ? 'rgba(210,31,31,0.12)' : 'rgba(255,255,255,0.04)', border: `1px solid ${orderChanged ? 'rgba(210,31,31,0.25)' : 'rgba(255,255,255,0.07)'}`, color: orderChanged ? '#D21F1F' : 'rgba(245,245,240,0.3)', opacity: reordering ? 0.6 : 1 }}>
          <Save size={13} />{reordering ? 'Saving...' : 'Save Order'}
        </button>
      </div>

      <div className="space-y-2.5">
        {albums.map((album, index) => (
          <div key={album.id} className="flex items-center gap-4 p-4 transition-all duration-200" style={{ ...card, opacity: album.is_visible ? 1 : 0.6 }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.05)'; }}>
            <div className="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold flex-shrink-0" style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(245,245,240,0.3)' }}>{index + 1}</div>
            <div className="flex flex-col gap-0.5 flex-shrink-0">
              <button onClick={() => moveAlbum(index, 'up')} disabled={index === 0} className="p-1 rounded" style={{ color: 'rgba(245,245,240,0.25)', cursor: index === 0 ? 'default' : 'pointer' }}
                onMouseEnter={e => { if (index > 0) (e.currentTarget as HTMLElement).style.color = '#D21F1F'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(245,245,240,0.25)'; }}>
                <ArrowUp size={13} />
              </button>
              <button onClick={() => moveAlbum(index, 'down')} disabled={index === albums.length - 1} className="p-1 rounded" style={{ color: 'rgba(245,245,240,0.25)', cursor: index === albums.length - 1 ? 'default' : 'pointer' }}
                onMouseEnter={e => { if (index < albums.length - 1) (e.currentTarget as HTMLElement).style.color = '#D21F1F'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(245,245,240,0.25)'; }}>
                <ArrowDown size={13} />
              </button>
            </div>
            <div className="w-20 h-14 rounded-xl overflow-hidden flex-shrink-0 relative" style={{ border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.03)' }}>
              {album.cover_image ? <img src={album.cover_image} alt={album.title} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center" style={{ color: 'rgba(245,245,240,0.15)' }}><ImagesIcon size={18} /></div>}
              {!album.is_visible && <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.5)' }}><EyeOff size={14} style={{ color: 'rgba(245,245,240,0.5)' }} /></div>}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="text-[14px] font-semibold truncate" style={{ color: '#F5F5F0' }}>{album.title}</h4>
                {!album.is_visible && <span className="text-[10px] px-1.5 py-0.5 rounded-md flex-shrink-0" style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(245,245,240,0.4)' }}>Hidden</span>}
              </div>
              <p className="text-[11px] mt-0.5 truncate" style={{ color: 'rgba(245,245,240,0.35)' }}>{album.subtitle || album.category}{album.external_url ? ' · Google Photos' : ''}</p>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              {album.external_url && (
                <a href={album.external_url} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg transition-all" style={{ color: 'rgba(245,245,240,0.3)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#D21F1F'; (e.currentTarget as HTMLElement).style.background = 'rgba(210,31,31,0.08)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(245,245,240,0.3)'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}>
                  <ExternalLink size={14} />
                </a>
              )}
              <button onClick={() => openEdit(album)} className="p-2 rounded-lg transition-all" style={{ color: 'rgba(245,245,240,0.3)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#F5F5F0'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(245,245,240,0.3)'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}>
                <Pencil size={14} />
              </button>
              <button onClick={() => handleDelete(album.id)} className="p-2 rounded-lg transition-all" style={{ color: 'rgba(245,245,240,0.3)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#D21F1F'; (e.currentTarget as HTMLElement).style.background = 'rgba(210,31,31,0.08)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(245,245,240,0.3)'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}>
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
        {albums.length === 0 && <div className="text-center py-16" style={card}><p className="text-[13px]" style={{ color: 'rgba(245,245,240,0.25)' }}>No albums yet.</p></div>}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)' }}>
          <div className="w-full max-w-md max-h-[90vh] overflow-y-auto" style={{ background: 'rgba(18,8,8,0.97)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '24px', boxShadow: '0 40px 80px rgba(0,0,0,0.7)' }}>
            <div className="flex items-center justify-between p-6" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <h3 style={{ fontFamily: "'Cinzel', serif", color: '#F5F5F0', fontSize: '1.1rem', fontWeight: 700 }}>{form.id ? 'Edit Album' : 'New Album'}</h3>
              <button onClick={() => setModalOpen(false)} className="p-2 rounded-xl" style={{ color: 'rgba(245,245,240,0.4)', background: 'rgba(255,255,255,0.04)' }}><X size={16} /></button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div><label style={labelStyle}>Title *</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} style={inputStyle} required onFocus={fi} onBlur={bi} /></div>
              <div><label style={labelStyle}>Subtitle</label><input value={form.subtitle} onChange={e => setForm({ ...form, subtitle: e.target.value })} style={inputStyle} onFocus={fi} onBlur={bi} /></div>
              <div><label style={labelStyle}>Google Photos URL</label><input type="url" value={form.external_url} onChange={e => setForm({ ...form, external_url: e.target.value })} style={inputStyle} placeholder="https://photos.app.goo.gl/..." onFocus={fi} onBlur={bi} /></div>
              <div>
                <label style={labelStyle}>Cover Image</label>
                {form.cover_image && !coverFile && (
                  <div className="mb-2 flex items-center gap-2">
                    <img src={form.cover_image} alt="" className="w-12 h-12 object-cover rounded-xl" style={{ border: '1px solid rgba(255,255,255,0.08)' }} />
                    <span className="text-[11px]" style={{ color: 'rgba(245,245,240,0.4)' }}>{form.cover_image}</span>
                  </div>
                )}
                <input type="file" accept="image/*" onChange={e => setCoverFile(e.target.files?.[0] || null)} className="w-full text-[13px]" style={{ color: 'rgba(245,245,240,0.6)' }} />
              </div>
              <div><label style={labelStyle}>Cover Image Path (optional)</label><input value={form.cover_image || ''} onChange={e => setForm({ ...form, cover_image: e.target.value })} style={inputStyle} placeholder="e.g. google-photos/edition-01.jpg" onFocus={fi} onBlur={bi} /></div>
              <div><label style={labelStyle}>Sort Order</label><input type="number" value={form.sort_order} onChange={e => setForm({ ...form, sort_order: Number(e.target.value) })} style={inputStyle} onFocus={fi} onBlur={bi} /></div>
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" checked={form.is_visible} onChange={e => setForm({ ...form, is_visible: e.target.checked })} className="w-4 h-4 accent-red-600" />
                <span className="text-[13px]" style={{ color: 'rgba(245,245,240,0.8)' }}>Visible on site</span>
              </label>
              <div className="flex justify-end gap-3 pt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2.5 rounded-xl text-[13px]" style={{ color: 'rgba(245,245,240,0.5)', background: 'rgba(255,255,255,0.04)' }}>Cancel</button>
                <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-xl text-[13px] font-semibold" style={{ background: 'linear-gradient(135deg,#D21F1F,#a01818)', color: '#fff', opacity: saving ? 0.7 : 1 }}>{saving ? 'Saving...' : 'Save Album'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
