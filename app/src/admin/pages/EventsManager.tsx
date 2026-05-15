import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { Plus, Pencil, Trash2, Star, ExternalLink, ImageOff, X } from 'lucide-react';

interface Event {
  id: number;
  title: string;
  theme: string;
  date: string;
  venue: string;
  city: string;
  status: string;
  is_active: number;
  ticket_link: string;
  flyer_image: string;
}

const emptyForm = {
  id: 0, title: '', theme: '', date: '', time: '', venue: '', city: '',
  country: '', description: '', ticket_link: '', dress_code: '',
  status: 'upcoming', is_active: false, sort_order: 0, flyer_image: '',
};

const card: React.CSSProperties = {
  background: 'rgba(255,255,255,0.025)',
  border: '1px solid rgba(255,255,255,0.05)',
  borderRadius: '20px',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '10px',
  padding: '9px 12px',
  fontSize: '13px',
  color: '#F5F5F0',
  outline: 'none',
  transition: 'border-color 0.2s',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '10px',
  textTransform: 'uppercase',
  letterSpacing: '0.15em',
  color: 'rgba(245,245,240,0.4)',
  marginBottom: '6px',
  fontWeight: 600,
};

const statusConfig: Record<string, { bg: string; color: string; dot: string }> = {
  upcoming: { bg: 'rgba(234,179,8,0.12)', color: '#EAB308', dot: '#EAB308' },
  live:     { bg: 'rgba(34,197,94,0.12)',  color: '#22C55E', dot: '#22C55E' },
  past:     { bg: 'rgba(255,255,255,0.06)', color: 'rgba(245,245,240,0.4)', dot: 'rgba(245,245,240,0.3)' },
};

export default function EventsManager() {
  const [events, setEvents] = useState<Event[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [flyerFile, setFlyerFile] = useState<File | null>(null);
  const [removeFlyer, setRemoveFlyer] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<number | null>(null);

  const load = () => { api.getEvents().then(setEvents).catch(() => {}); };
  useEffect(() => { load(); }, []);

  const openNew = () => { setForm(emptyForm); setFlyerFile(null); setRemoveFlyer(false); setModalOpen(true); };
  const openEdit = (evt: Event) => { setForm({ ...evt, is_active: !!evt.is_active, flyer_image: evt.flyer_image || '' } as any); setFlyerFile(null); setRemoveFlyer(false); setModalOpen(true); };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => { if (key !== 'id' && value !== null && value !== undefined) data.append(key, String(value)); });
      if (flyerFile) data.append('flyer', flyerFile);
      if (removeFlyer) data.append('flyer_image', '');
      if (form.id) { await api.updateEvent(form.id, data); } else { await api.createEvent(data); }
      setModalOpen(false); load();
    } catch (err: any) { alert(err.message); } finally { setSaving(false); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this event?')) return;
    setDeleting(id);
    try { await api.deleteEvent(id); load(); } catch (err: any) { alert(err.message); } finally { setDeleting(null); }
  };

  const focusInput = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = 'rgba(210,31,31,0.5)';
    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(210,31,31,0.08)';
  };
  const blurInput = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
    e.currentTarget.style.boxShadow = 'none';
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', fontFamily: "'Inter', sans-serif" }}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: '#F5F5F0', fontWeight: 700 }}>Events</h2>
          <p className="text-[13px] mt-1" style={{ color: 'rgba(245,245,240,0.4)' }}>Manage your sessions and set the active one</p>
        </div>
        <button
          onClick={openNew}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold transition-all"
          style={{ background: 'linear-gradient(135deg,#D21F1F,#a01818)', color: '#fff', boxShadow: '0 4px 20px rgba(210,31,31,0.3)' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 28px rgba(210,31,31,0.5)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(210,31,31,0.3)'; }}
        >
          <Plus size={15} /> New Event
        </button>
      </div>

      {/* Event Cards */}
      <div className="space-y-3">
        {events.map((evt) => {
          const sc = statusConfig[evt.status] || statusConfig.past;
          return (
            <div
              key={evt.id}
              className="flex items-center gap-4 p-4 transition-all duration-200"
              style={{
                ...card,
                borderColor: evt.is_active ? 'rgba(210,31,31,0.25)' : 'rgba(255,255,255,0.05)',
                boxShadow: evt.is_active ? '0 0 0 1px rgba(210,31,31,0.1), 0 4px 20px rgba(0,0,0,0.2)' : 'none',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = evt.is_active ? 'rgba(210,31,31,0.4)' : 'rgba(255,255,255,0.1)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = evt.is_active ? 'rgba(210,31,31,0.25)' : 'rgba(255,255,255,0.05)'; }}
            >
              {/* Flyer */}
              <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0" style={{ border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.03)' }}>
                {evt.flyer_image
                  ? <img src={evt.flyer_image} alt="" className="w-full h-full object-cover" />
                  : <div className="w-full h-full flex items-center justify-center" style={{ color: 'rgba(245,245,240,0.1)' }}><ImageOff size={16} /></div>
                }
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  {evt.is_active && <Star size={12} style={{ color: '#D21F1F', fill: '#D21F1F', flexShrink: 0 }} />}
                  <p className="text-[14px] font-semibold truncate" style={{ color: '#F5F5F0' }}>{evt.title}</p>
                  {evt.theme && <p className="text-[11px] truncate hidden sm:block" style={{ color: 'rgba(245,245,240,0.35)' }}>— {evt.theme}</p>}
                </div>
                <p className="text-[12px] mt-0.5" style={{ color: 'rgba(245,245,240,0.4)' }}>
                  {evt.date || '—'}{evt.city ? ` · ${evt.city}` : ''}{evt.venue ? ` · ${evt.venue}` : ''}
                </p>
              </div>

              {/* Status */}
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full flex-shrink-0" style={{ background: sc.bg }}>
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: sc.dot }} />
                <span className="text-[11px] font-semibold capitalize" style={{ color: sc.color }}>{evt.status}</span>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1 flex-shrink-0">
                {evt.ticket_link && (
                  <a href={evt.ticket_link} target="_blank" rel="noopener noreferrer"
                    className="p-2 rounded-lg transition-all" style={{ color: 'rgba(245,245,240,0.3)' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#D21F1F'; (e.currentTarget as HTMLElement).style.background = 'rgba(210,31,31,0.08)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(245,245,240,0.3)'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                  >
                    <ExternalLink size={14} />
                  </a>
                )}
                <button onClick={() => openEdit(evt)}
                  className="p-2 rounded-lg transition-all" style={{ color: 'rgba(245,245,240,0.3)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#F5F5F0'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(245,245,240,0.3)'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                >
                  <Pencil size={14} />
                </button>
                <button onClick={() => handleDelete(evt.id)} disabled={deleting === evt.id}
                  className="p-2 rounded-lg transition-all" style={{ color: 'rgba(245,245,240,0.3)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#D21F1F'; (e.currentTarget as HTMLElement).style.background = 'rgba(210,31,31,0.08)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(245,245,240,0.3)'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          );
        })}
        {events.length === 0 && (
          <div className="text-center py-16" style={card}>
            <p className="text-[13px]" style={{ color: 'rgba(245,245,240,0.25)' }}>No events yet. Create your first event.</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)' }}>
          <div
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto"
            style={{ background: 'rgba(18,8,8,0.97)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '24px', boxShadow: '0 40px 80px rgba(0,0,0,0.7)' }}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div>
                <h3 style={{ fontFamily: "'Cinzel', serif", color: '#F5F5F0', fontSize: '1.1rem', fontWeight: 700 }}>{form.id ? 'Edit Event' : 'New Event'}</h3>
                <p className="text-[11px] mt-0.5" style={{ color: 'rgba(245,245,240,0.35)' }}>Flyer + ticket link is all you need</p>
              </div>
              <button onClick={() => setModalOpen(false)} className="p-2 rounded-xl transition-all" style={{ color: 'rgba(245,245,240,0.4)', background: 'rgba(255,255,255,0.04)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#F5F5F0'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(245,245,240,0.4)'; }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSave} className="p-6 space-y-5">
              {/* Essentials */}
              <div className="p-4 space-y-4 rounded-xl" style={{ background: 'rgba(210,31,31,0.05)', border: '1px solid rgba(210,31,31,0.1)' }}>
                <p className="text-[10px] uppercase tracking-widest font-bold" style={{ color: 'rgba(210,31,31,0.8)' }}>Essentials</p>
                <div>
                  <label style={labelStyle}>Event Title *</label>
                  <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} style={inputStyle} placeholder="e.g. 2nd Anniversary" required onFocus={focusInput} onBlur={blurInput} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label style={labelStyle}>Date</label>
                    <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} style={inputStyle} onFocus={focusInput} onBlur={blurInput} />
                  </div>
                  <div>
                    <label style={labelStyle}>City</label>
                    <input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} style={inputStyle} placeholder="Shanghai" onFocus={focusInput} onBlur={blurInput} />
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>Ticket Link *</label>
                  <input type="url" value={form.ticket_link} onChange={e => setForm({ ...form, ticket_link: e.target.value })} style={inputStyle} placeholder="https://..." required onFocus={focusInput} onBlur={blurInput} />
                </div>
                <div>
                  <label style={labelStyle}>Event Flyer</label>
                  {form.flyer_image && !removeFlyer && !flyerFile && (
                    <div className="mb-3 flex items-center gap-3">
                      <img src={form.flyer_image} alt="" className="w-16 h-16 object-cover rounded-xl" style={{ border: '1px solid rgba(255,255,255,0.08)' }} />
                      <p className="text-[11px]" style={{ color: 'rgba(245,245,240,0.4)' }}>{form.flyer_image.split('/').pop()}</p>
                    </div>
                  )}
                  <input type="file" accept="image/*" onChange={e => { setFlyerFile(e.target.files?.[0] || null); setRemoveFlyer(false); }}
                    className="w-full text-[13px]" style={{ color: 'rgba(245,245,240,0.6)' }} />
                  {form.flyer_image && (
                    <label className="flex items-center gap-2 mt-2 cursor-pointer">
                      <input type="checkbox" checked={removeFlyer} onChange={e => { setRemoveFlyer(e.target.checked); if (e.target.checked) setFlyerFile(null); }} className="w-4 h-4 accent-red-600" />
                      <span className="text-[11px]" style={{ color: 'rgba(245,245,240,0.5)' }}>Remove flyer</span>
                    </label>
                  )}
                </div>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input type="checkbox" checked={form.is_active} onChange={e => setForm({ ...form, is_active: e.target.checked })} className="w-4 h-4 accent-red-600" />
                  <span className="text-[13px]" style={{ color: 'rgba(245,245,240,0.8)' }}>
                    Set as Active Event <span style={{ color: 'rgba(245,245,240,0.35)' }}>(homepage hero syncs to this)</span>
                  </span>
                </label>
              </div>

              {/* Optional Details */}
              <details className="group">
                <summary className="flex items-center gap-2 text-[11px] uppercase tracking-widest cursor-pointer py-2 font-semibold" style={{ color: 'rgba(245,245,240,0.4)', listStyle: 'none' }}>
                  <span style={{ color: '#D21F1F', transition: 'transform 0.2s' }} className="group-open:rotate-90 inline-block">▶</span>
                  More Details (Optional)
                </summary>
                <div className="grid grid-cols-2 gap-3 pt-4">
                  <div className="col-span-2">
                    <label style={labelStyle}>Theme</label>
                    <input value={form.theme} onChange={e => setForm({ ...form, theme: e.target.value })} style={inputStyle} onFocus={focusInput} onBlur={blurInput} />
                  </div>
                  <div>
                    <label style={labelStyle}>Time</label>
                    <input type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} style={inputStyle} onFocus={focusInput} onBlur={blurInput} />
                  </div>
                  <div>
                    <label style={labelStyle}>Venue</label>
                    <input value={form.venue} onChange={e => setForm({ ...form, venue: e.target.value })} style={inputStyle} onFocus={focusInput} onBlur={blurInput} />
                  </div>
                  <div>
                    <label style={labelStyle}>Country</label>
                    <input value={form.country} onChange={e => setForm({ ...form, country: e.target.value })} style={inputStyle} onFocus={focusInput} onBlur={blurInput} />
                  </div>
                  <div>
                    <label style={labelStyle}>Dress Code</label>
                    <input value={form.dress_code} onChange={e => setForm({ ...form, dress_code: e.target.value })} style={inputStyle} onFocus={focusInput} onBlur={blurInput} />
                  </div>
                  <div>
                    <label style={labelStyle}>Status</label>
                    <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} style={{ ...inputStyle, appearance: 'none' as any }} onFocus={focusInput} onBlur={blurInput}>
                      <option value="upcoming">Upcoming</option>
                      <option value="live">Live</option>
                      <option value="past">Past</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label style={labelStyle}>Description</label>
                    <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} style={{ ...inputStyle, resize: 'none' }} onFocus={focusInput} onBlur={blurInput} />
                  </div>
                </div>
              </details>

              {/* Footer */}
              <div className="flex justify-end gap-3 pt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2.5 rounded-xl text-[13px] font-medium transition-all" style={{ color: 'rgba(245,245,240,0.5)', background: 'rgba(255,255,255,0.04)' }}>
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-xl text-[13px] font-semibold transition-all" style={{ background: 'linear-gradient(135deg,#D21F1F,#a01818)', color: '#fff', opacity: saving ? 0.7 : 1 }}>
                  {saving ? 'Saving...' : form.id ? 'Update Event' : 'Create Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
