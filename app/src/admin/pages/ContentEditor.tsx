import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { Save, Home, Type, Link2, Music, Mail, Phone, FileText } from 'lucide-react';

interface ContentItem {
  key: string; label: string; type: 'text' | 'textarea' | 'url';
  icon: React.ElementType; section: string; placeholder?: string; help?: string;
}

const contentSchema: ContentItem[] = [
  { key: 'hero_title', label: 'Hero Title', type: 'text', icon: Type, section: 'home', placeholder: 'RNB & Slow Sessions' },
  { key: 'hero_subtitle', label: 'Hero Subtitle', type: 'textarea', icon: FileText, section: 'home', placeholder: 'A premium R&B nightlife experience...', help: 'Shown below the main title on the homepage' },
  { key: 'announcement_banner', label: 'Scrolling Ticker / Announcement', type: 'text', icon: Home, section: 'home', placeholder: 'Leave empty to hide', help: 'Non-stop scrolling text. Use for updates, events, news. Leave blank to hide.' },
  { key: 'ticket_url', label: 'Ticket URL', type: 'url', icon: Link2, section: 'global', placeholder: 'https://www.sounditent.com' },
  { key: 'ticket_button_text', label: 'Ticket Button Text', type: 'text', icon: Type, section: 'global', placeholder: 'Get Tickets' },
  { key: 'social_instagram', label: 'Instagram Handle', type: 'text', icon: Music, section: 'social', placeholder: '@rnbn_slowsessions' },
  { key: 'social_youtube', label: 'YouTube Handle', type: 'text', icon: Music, section: 'social', placeholder: '@rnbn_slowsessions' },
  { key: 'social_tiktok', label: 'TikTok Handle', type: 'text', icon: Music, section: 'social', placeholder: '@rnbn_slowsessions' },
  { key: 'contact_email', label: 'Contact Email', type: 'text', icon: Mail, section: 'contact', placeholder: 'rnbnslowsessions@gmail.com' },
  { key: 'contact_phone', label: 'Contact Phone', type: 'text', icon: Phone, section: 'contact', placeholder: '+86 191 2131 7942' },
];

const sectionAccents: Record<string, string> = {
  home: '#D21F1F', global: '#3B82F6', social: '#A855F7', contact: '#22C55E',
};

const tabs = [
  { id: 'all', label: 'All Settings' },
  { id: 'home', label: 'Homepage', accent: '#D21F1F' },
  { id: 'global', label: 'Global', accent: '#3B82F6' },
  { id: 'social', label: 'Social', accent: '#A855F7' },
  { id: 'contact', label: 'Contact', accent: '#22C55E' },
];

export default function ContentEditor() {
  const [content, setContent] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    api.getSiteContent().then(data => { setContent(data || {}); }).catch(() => {});
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const items = Object.entries(content).map(([key, value]) => ({
        key, value, section: contentSchema.find(s => s.key === key)?.section || 'general',
      }));
      await api.updateSiteContentBatch(items);
      setSaved(true); setDirty(false);
      setTimeout(() => setSaved(false), 2500);
    } catch (err: any) { alert(err.message); } finally { setSaving(false); }
  };

  const update = (key: string, value: string) => { setContent(prev => ({ ...prev, [key]: value })); setDirty(true); };

  const filteredSchema = activeTab === 'all' ? contentSchema : contentSchema.filter(i => i.section === activeTab);

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', fontFamily: "'Inter', sans-serif" }}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: '#F5F5F0', fontWeight: 700 }}>Site Content</h2>
          <p className="text-[13px] mt-1" style={{ color: 'rgba(245,245,240,0.4)' }}>Edit text, links, and contact details across your site</p>
        </div>
      </div>

      {/* Pill Tab Switcher */}
      <div className="flex flex-wrap gap-2 mb-6 p-1 rounded-2xl" style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.05)', display: 'inline-flex' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="px-4 py-2 rounded-xl text-[12px] font-semibold transition-all duration-200"
            style={{
              background: activeTab === tab.id ? (tab.accent ? `${tab.accent}18` : 'rgba(245,245,240,0.08)') : 'transparent',
              color: activeTab === tab.id ? (tab.accent || '#F5F5F0') : 'rgba(245,245,240,0.45)',
              border: activeTab === tab.id ? `1px solid ${tab.accent ? `${tab.accent}30` : 'rgba(255,255,255,0.12)'}` : '1px solid transparent',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-28">
        {filteredSchema.map(item => {
          const Icon = item.icon;
          const accent = sectionAccents[item.section] || '#D21F1F';
          const charLimit = item.type === 'textarea' ? 300 : undefined;
          const charCount = (content[item.key] || '').length;
          return (
            <div
              key={item.key}
              className="p-5 transition-all duration-200"
              style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '18px' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${accent}25`; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.05)'; }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${accent}15` }}>
                  <Icon size={13} style={{ color: accent }} />
                </div>
                <label className="text-[11px] uppercase tracking-[0.12em] font-semibold" style={{ color: 'rgba(245,245,240,0.55)' }}>
                  {item.label}
                </label>
              </div>

              {item.type === 'textarea' ? (
                <>
                  <textarea
                    value={content[item.key] || ''}
                    onChange={e => update(item.key, e.target.value)}
                    rows={3}
                    className="w-full resize-none outline-none transition-all duration-200"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '9px 12px', fontSize: '13px', color: '#F5F5F0' }}
                    placeholder={item.placeholder}
                    onFocus={e => { e.currentTarget.style.borderColor = `${accent}50`; e.currentTarget.style.boxShadow = `0 0 0 3px ${accent}12`; }}
                    onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = 'none'; }}
                  />
                  {charLimit && (
                    <p className="text-[10px] text-right mt-1" style={{ color: charCount > charLimit * 0.8 ? 'rgba(234,179,8,0.7)' : 'rgba(245,245,240,0.2)' }}>
                      {charCount} chars
                    </p>
                  )}
                </>
              ) : (
                <input
                  type={item.type === 'url' ? 'url' : 'text'}
                  value={content[item.key] || ''}
                  onChange={e => update(item.key, e.target.value)}
                  className="w-full outline-none transition-all duration-200"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '9px 12px', fontSize: '13px', color: '#F5F5F0' }}
                  placeholder={item.placeholder}
                  onFocus={e => { e.currentTarget.style.borderColor = `${accent}50`; e.currentTarget.style.boxShadow = `0 0 0 3px ${accent}12`; }}
                  onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = 'none'; }}
                />
              )}

              {item.help && (
                <p className="text-[10px] mt-2" style={{ color: 'rgba(245,245,240,0.28)' }}>{item.help}</p>
              )}
            </div>
          );
        })}
      </div>

      {/* Sticky Save Bar */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
        style={{
          background: 'rgba(5,5,5,0.95)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          boxShadow: '0 -4px 40px rgba(0,0,0,0.5)',
        }}
      >
        <div className="flex items-center gap-2">
          {dirty && (
            <>
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#EAB308', boxShadow: '0 0 6px rgba(234,179,8,0.6)' }} />
              <span className="text-[12px]" style={{ color: 'rgba(234,179,8,0.8)' }}>Unsaved changes</span>
            </>
          )}
          {saved && <span className="text-[12px]" style={{ color: '#22C55E' }}>✓ All changes saved</span>}
          {!dirty && !saved && <span className="text-[12px]" style={{ color: 'rgba(245,245,240,0.25)' }}>All changes saved</span>}
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-[13px] font-semibold transition-all"
          style={{
            background: dirty ? 'linear-gradient(135deg,#D21F1F,#a01818)' : 'rgba(255,255,255,0.06)',
            color: dirty ? '#fff' : 'rgba(245,245,240,0.4)',
            boxShadow: dirty ? '0 4px 20px rgba(210,31,31,0.35)' : 'none',
            opacity: saving ? 0.7 : 1,
          }}
        >
          <Save size={14} />
          {saving ? 'Saving...' : saved ? 'Saved!' : 'Save All Changes'}
        </button>
      </div>
    </div>
  );
}
