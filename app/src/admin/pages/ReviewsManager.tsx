import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { Trash2, Check, X, Star, MessageSquare } from 'lucide-react';

interface Review {
  id: number; event_id: number | null; name: string; rating: number;
  comment: string; is_approved: number; created_at: string;
}

const card: React.CSSProperties = { background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '18px' };

export default function ReviewsManager() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api.getAllReviews().then(data => { setReviews(data || []); setLoading(false); }).catch(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const toggleApproval = async (r: Review) => {
    try { await api.approveReview(r.id, !r.is_approved); load(); } catch (err: any) { alert(err.message); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this review?')) return;
    try { await api.deleteReview(id); load(); } catch (err: any) { alert(err.message); }
  };

  const pending = reviews.filter(r => !r.is_approved);
  const approved = reviews.filter(r => r.is_approved);

  const ReviewCard = ({ review }: { review: Review }) => (
    <div className="p-4 transition-all duration-200" style={{
      ...card,
      borderColor: !review.is_approved ? 'rgba(210,31,31,0.2)' : 'rgba(255,255,255,0.05)',
    }}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center text-[12px] font-bold" style={{ background: 'rgba(210,31,31,0.1)', border: '1px solid rgba(210,31,31,0.15)', color: '#D21F1F' }}>
            {review.name[0]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-[13px] font-semibold" style={{ color: '#F5F5F0' }}>{review.name}</span>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={10} style={{ color: i < review.rating ? '#D21F1F' : 'rgba(245,245,240,0.15)', fill: i < review.rating ? '#D21F1F' : 'none' }} />
                ))}
              </div>
              <span className="text-[10px]" style={{ color: 'rgba(245,245,240,0.3)' }}>
                {new Date(review.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
            <p className="text-[12px] leading-relaxed" style={{ color: 'rgba(245,245,240,0.65)' }}>{review.comment}</p>
            {!review.is_approved && (
              <div className="flex items-center gap-1.5 mt-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#D21F1F', boxShadow: '0 0 5px rgba(210,31,31,0.7)' }} />
                <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'rgba(210,31,31,0.8)' }}>Pending Approval</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={() => toggleApproval(review)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all"
            style={review.is_approved
              ? { background: 'rgba(34,197,94,0.1)', color: '#22C55E', border: '1px solid rgba(34,197,94,0.2)' }
              : { background: 'rgba(210,31,31,0.1)', color: '#D21F1F', border: '1px solid rgba(210,31,31,0.2)' }
            }
          >
            {review.is_approved ? <><Check size={12} /> Approved</> : <><X size={12} /> Approve</>}
          </button>
          <button
            onClick={() => handleDelete(review.id)}
            className="p-2 rounded-lg transition-all" style={{ color: 'rgba(245,245,240,0.3)' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#D21F1F'; (e.currentTarget as HTMLElement).style.background = 'rgba(210,31,31,0.08)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(245,245,240,0.3)'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-40">
        <div className="w-8 h-8 rounded-full border-2" style={{ borderColor: 'rgba(210,31,31,0.2)', borderTopColor: '#D21F1F', animation: 'spin 0.9s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', fontFamily: "'Inter', sans-serif" }}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: '#F5F5F0', fontWeight: 700 }}>Reviews</h2>
          <p className="text-[13px] mt-1" style={{ color: pending.length > 0 ? '#D21F1F' : 'rgba(245,245,240,0.4)' }}>
            {pending.length > 0 ? `${pending.length} pending approval` : 'All reviews moderated'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl text-[12px] font-semibold" style={{ background: 'rgba(210,31,31,0.1)', border: '1px solid rgba(210,31,31,0.15)', color: '#D21F1F' }}>
            {pending.length} Pending
          </div>
          <div className="px-4 py-2 rounded-xl text-[12px] font-semibold" style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.15)', color: '#22C55E' }}>
            {approved.length} Approved
          </div>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#D21F1F', boxShadow: '0 0 6px rgba(210,31,31,0.7)', animation: pending.length > 0 ? 'pulse 2s infinite' : 'none' }} />
            <h3 className="text-[11px] uppercase tracking-[0.15em] font-semibold" style={{ color: 'rgba(245,245,240,0.4)' }}>Pending ({pending.length})</h3>
          </div>
          <div className="space-y-3">
            {pending.map(r => <ReviewCard key={r.id} review={r} />)}
            {pending.length === 0 && (
              <div className="text-center py-12" style={card}>
                <MessageSquare size={28} className="mx-auto mb-3" style={{ color: 'rgba(245,245,240,0.1)' }} />
                <p className="text-[13px]" style={{ color: 'rgba(245,245,240,0.25)' }}>No pending reviews</p>
              </div>
            )}
          </div>
        </div>

        {/* Approved */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#22C55E' }} />
            <h3 className="text-[11px] uppercase tracking-[0.15em] font-semibold" style={{ color: 'rgba(245,245,240,0.4)' }}>Approved ({approved.length})</h3>
          </div>
          <div className="space-y-3">
            {approved.map(r => <ReviewCard key={r.id} review={r} />)}
            {approved.length === 0 && (
              <div className="text-center py-12" style={card}>
                <p className="text-[13px]" style={{ color: 'rgba(245,245,240,0.25)' }}>No approved reviews yet</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`@keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }`}</style>
    </div>
  );
}
