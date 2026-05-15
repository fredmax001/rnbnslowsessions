import { useEffect, useState, useRef } from 'react';
import { api } from '../../lib/api';
import { Link } from 'react-router-dom';
import {
  CalendarDays, Images, MessageSquare, Ticket, MapPin, Clock,
  Star, ArrowUpRight, Plus, ChevronRight, Zap, TrendingUp, Eye
} from 'lucide-react';

interface Event {
  id: number;
  title: string;
  date: string;
  city: string;
  status: string;
  is_active: number;
  flyer_image: string;
  ticket_link: string;
}

interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  is_approved: number;
  created_at: string;
}

function Greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

function AnimatedCount({ target }: { target: number }) {
  const [val, setVal] = useState(0);
  const ref = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (target === 0) { setVal(0); return; }
    let current = 0;
    const step = Math.max(1, Math.floor(target / 20));
    ref.current = setInterval(() => {
      current = Math.min(current + step, target);
      setVal(current);
      if (current >= target && ref.current) clearInterval(ref.current);
    }, 40);
    return () => { if (ref.current) clearInterval(ref.current); };
  }, [target]);
  return <>{val}</>;
}

const card: React.CSSProperties = {
  background: 'rgba(255,255,255,0.025)',
  border: '1px solid rgba(255,255,255,0.05)',
  borderRadius: '20px',
  backdropFilter: 'blur(10px)',
};



export default function Dashboard() {
  const [events, setEvents] = useState<Event[]>([]);
  const [albums, setAlbums] = useState<any[]>([]);
  const [activeEvent, setActiveEvent] = useState<Event | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.getEvents(),
      api.getGalleryAlbums(),
      api.getActiveEvent(),
      api.getAllReviews(),
      api.getUsers(),
    ])
      .then(([eventsData, albumsData, activeData, reviewsData, usersData]) => {
        setEvents(eventsData || []);
        setAlbums(albumsData || []);
        setActiveEvent(activeData);
        setReviews(reviewsData || []);
        setUsers(usersData || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <div
            className="w-10 h-10 rounded-full border-[2px]"
            style={{
              borderColor: 'rgba(210,31,31,0.2)',
              borderTopColor: '#D21F1F',
              animation: 'spin 0.9s linear infinite',
            }}
          />
          <p className="text-[12px]" style={{ color: 'rgba(245,245,240,0.3)' }}>Loading dashboard...</p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  const upcomingCount = events.filter((e) => e.status === 'upcoming').length;
  const pendingReviews = reviews.filter((r) => !r.is_approved).length;

  const formatDate = (d: string) => {
    if (!d) return 'TBA';
    const date = new Date(d);
    return isNaN(date.getTime()) ? d : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const stats = [
    { icon: CalendarDays, label: 'Total Events', value: events.length, accent: '#D21F1F', link: '/admin/events' },
    { icon: Ticket, label: 'Upcoming', value: upcomingCount, accent: '#EAB308', link: '/admin/events' },
    { icon: Images, label: 'Gallery Albums', value: albums.length, accent: '#3B82F6', link: '/admin/gallery' },
    { icon: MessageSquare, label: 'Reviews', value: reviews.length, accent: '#22C55E', sub: pendingReviews > 0 ? `${pendingReviews} pending` : 'all clear', link: '/admin/reviews' },
  ];

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', fontFamily: "'Inter', sans-serif" }}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] mb-1.5" style={{ color: 'rgba(245,245,240,0.3)' }}>{Greeting()}</p>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: '#F5F5F0', fontWeight: 700, lineHeight: 1.1 }}>
            Dashboard
          </h2>
        </div>
        <Link
          to="/admin/events"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold transition-all duration-200"
          style={{ background: 'linear-gradient(135deg,#D21F1F,#a01818)', color: '#fff', boxShadow: '0 4px 20px rgba(210,31,31,0.3)' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 28px rgba(210,31,31,0.5)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(210,31,31,0.3)'; }}
        >
          <Plus size={15} /> New Event
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            to={stat.link}
            className="relative overflow-hidden p-5 transition-all duration-300 group"
            style={{ ...card }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.borderColor = `${stat.accent}30`;
              (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 40px rgba(0,0,0,0.3), 0 0 0 1px ${stat.accent}20`;
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.05)';
              (e.currentTarget as HTMLElement).style.boxShadow = 'none';
            }}
          >
            {/* Accent top bar */}
            <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-[20px]" style={{ background: `linear-gradient(90deg, ${stat.accent}, transparent)` }} />
            {/* Glow orb */}
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full opacity-10" style={{ background: stat.accent, filter: 'blur(20px)' }} />

            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${stat.accent}18` }}>
                  <stat.icon size={17} style={{ color: stat.accent }} />
                </div>
                <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-60 transition-opacity" style={{ color: stat.accent }} />
              </div>
              <p style={{ fontFamily: "'Cinzel', serif", fontSize: '2rem', color: '#F5F5F0', lineHeight: 1, fontWeight: 700 }}>
                <AnimatedCount target={stat.value} />
              </p>
              <p className="text-[11px] mt-1.5" style={{ color: 'rgba(245,245,240,0.45)' }}>{stat.label}</p>
              {stat.sub && <p className="text-[10px] mt-0.5" style={{ color: `${stat.accent}80` }}>{stat.sub}</p>}
            </div>
          </Link>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left: 2/3 */}
        <div className="xl:col-span-2 space-y-6">

          {/* Active Event Hero */}
          {activeEvent ? (
            <div className="relative overflow-hidden" style={{ ...card, padding: 0 }}>
              {/* Blurred bg image */}
              {activeEvent.flyer_image && (
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `url(${activeEvent.flyer_image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'blur(40px)',
                    opacity: 0.12,
                    transform: 'scale(1.1)',
                  }}
                />
              )}
              <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(210,31,31,0.06), transparent 60%)' }} />

              <div className="relative p-6 sm:p-8">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#D21F1F', boxShadow: '0 0 6px rgba(210,31,31,0.8)', animation: 'pulse 2s infinite' }} />
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold" style={{ color: '#D21F1F' }}>Currently Active</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="sm:w-48 h-48 rounded-2xl overflow-hidden flex-shrink-0" style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)' }}>
                    {activeEvent.flyer_image
                      ? <img src={activeEvent.flyer_image} alt={activeEvent.title} className="w-full h-full object-cover" />
                      : <div className="w-full h-full flex items-center justify-center" style={{ color: 'rgba(245,245,240,0.1)' }}><CalendarDays size={40} /></div>
                    }
                  </div>
                  <div className="flex-1">
                    <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: 'clamp(1.3rem, 2.5vw, 2rem)', color: '#F5F5F0', fontWeight: 700, lineHeight: 1.15, marginBottom: '12px' }}>
                      {activeEvent.title}
                    </h3>
                    <div className="flex flex-wrap gap-4 mb-6">
                      <span className="flex items-center gap-1.5 text-[13px]" style={{ color: 'rgba(245,245,240,0.5)' }}>
                        <Clock size={13} style={{ color: 'rgba(210,31,31,0.7)' }} />
                        {formatDate(activeEvent.date)}
                      </span>
                      <span className="flex items-center gap-1.5 text-[13px]" style={{ color: 'rgba(245,245,240,0.5)' }}>
                        <MapPin size={13} style={{ color: 'rgba(210,31,31,0.7)' }} />
                        {activeEvent.city || 'TBA'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <Link
                        to="/admin/events"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold"
                        style={{ background: 'linear-gradient(135deg,#D21F1F,#a01818)', color: '#fff', boxShadow: '0 4px 16px rgba(210,31,31,0.3)' }}
                      >
                        Edit Event <ChevronRight size={14} />
                      </Link>
                      {activeEvent.ticket_link && (
                        <a
                          href={activeEvent.ticket_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-medium transition-all"
                          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)', color: 'rgba(245,245,240,0.7)' }}
                        >
                          <Eye size={14} /> View Tickets
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center" style={card}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(234,179,8,0.08)', border: '1px solid rgba(234,179,8,0.1)' }}>
                <TrendingUp size={22} style={{ color: 'rgba(234,179,8,0.5)' }} />
              </div>
              <h3 style={{ fontFamily: "'Cinzel', serif", color: '#F5F5F0', fontSize: '1.1rem', marginBottom: '8px' }}>No Active Event</h3>
              <p className="text-[13px] mb-5 max-w-sm mx-auto" style={{ color: 'rgba(245,245,240,0.4)' }}>
                Set an event as active so the homepage countdown, hero section, and ticket links sync automatically.
              </p>
              <Link to="/admin/events" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold" style={{ background: 'linear-gradient(135deg,#D21F1F,#a01818)', color: '#fff' }}>
                <Plus size={15} /> Set Active Event
              </Link>
            </div>
          )}

          {/* Upcoming Events */}
          <div style={{ ...card, overflow: 'hidden', padding: 0 }}>
            <div className="flex items-center justify-between p-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
              <div>
                <h3 style={{ fontFamily: "'Cinzel', serif", color: '#F5F5F0', fontSize: '1rem', fontWeight: 700 }}>Upcoming Events</h3>
                <p className="text-[11px] mt-0.5" style={{ color: 'rgba(245,245,240,0.3)' }}>{upcomingCount} scheduled</p>
              </div>
              <Link to="/admin/events" className="inline-flex items-center gap-1 text-[12px] font-medium transition-colors" style={{ color: '#D21F1F' }}>
                View all <ChevronRight size={13} />
              </Link>
            </div>
            <div>
              {events
                .filter((e) => e.status === 'upcoming')
                .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                .slice(0, 5)
                .map((event, i) => (
                  <div
                    key={event.id}
                    className="flex items-center gap-4 px-5 py-4 transition-colors"
                    style={{ borderBottom: i < 4 ? '1px solid rgba(255,255,255,0.03)' : 'none' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.02)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                  >
                    <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0" style={{ border: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.03)' }}>
                      {event.flyer_image
                        ? <img src={event.flyer_image} alt="" className="w-full h-full object-cover" />
                        : <div className="w-full h-full flex items-center justify-center" style={{ color: 'rgba(245,245,240,0.1)' }}><CalendarDays size={16} /></div>
                      }
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-[13px] font-medium truncate" style={{ color: '#F5F5F0' }}>{event.title}</p>
                        {event.is_active && (
                          <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase rounded-md flex-shrink-0" style={{ background: 'rgba(210,31,31,0.15)', color: '#D21F1F' }}>Active</span>
                        )}
                      </div>
                      <p className="text-[11px] mt-0.5" style={{ color: 'rgba(245,245,240,0.35)' }}>
                        {event.date ? formatDate(event.date) : 'TBA'} · {event.city || 'TBA'}
                      </p>
                    </div>
                    <Link to="/admin/events" className="p-1.5 rounded-lg transition-all" style={{ color: 'rgba(245,245,240,0.2)' }}>
                      <ChevronRight size={15} />
                    </Link>
                  </div>
                ))}
              {upcomingCount === 0 && (
                <div className="p-10 text-center text-[13px]" style={{ color: 'rgba(245,245,240,0.2)' }}>No upcoming events</div>
              )}
            </div>
          </div>
        </div>

        {/* Right: 1/3 */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div style={{ ...card, padding: '20px' }}>
            <h3 className="text-[10px] uppercase tracking-[0.2em] mb-4" style={{ color: 'rgba(245,245,240,0.3)' }}>Quick Actions</h3>
            <div className="space-y-1">
              {[
                { to: '/admin/events', label: 'Create New Event', desc: 'Add upcoming session', icon: Plus, accent: '#D21F1F' },
                { to: '/admin/gallery', label: 'Add Gallery Album', desc: 'Upload photos or link', icon: Images, accent: '#3B82F6' },
                { to: '/admin/content', label: 'Edit Site Content', desc: 'Update text & links', icon: Zap, accent: '#EAB308' },
                { to: '/admin/reviews', label: 'Moderate Reviews', desc: `${pendingReviews} pending`, icon: MessageSquare, accent: '#22C55E' },
              ].map((action) => (
                <Link
                  key={action.to}
                  to={action.to}
                  className="flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group"
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${action.accent}15` }}>
                    <action.icon size={15} style={{ color: action.accent }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium" style={{ color: 'rgba(245,245,240,0.85)' }}>{action.label}</p>
                    <p className="text-[10px]" style={{ color: 'rgba(245,245,240,0.3)' }}>{action.desc}</p>
                  </div>
                  <ChevronRight size={13} className="opacity-20 group-hover:opacity-50 transition-opacity" style={{ color: '#F5F5F0' }} />
                </Link>
              ))}
            </div>
          </div>

          {/* Recent Reviews */}
          <div style={{ ...card, padding: '20px' }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[10px] uppercase tracking-[0.2em]" style={{ color: 'rgba(245,245,240,0.3)' }}>Recent Reviews</h3>
              {pendingReviews > 0 && (
                <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold" style={{ background: 'rgba(210,31,31,0.12)', color: '#D21F1F' }}>
                  {pendingReviews} pending
                </span>
              )}
            </div>
            <div className="space-y-4">
              {reviews.slice(0, 4).map((review) => (
                <div key={review.id} className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold" style={{ background: 'rgba(210,31,31,0.1)', border: '1px solid rgba(210,31,31,0.15)', color: '#D21F1F' }}>
                    {review.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] font-medium" style={{ color: '#F5F5F0' }}>{review.name}</span>
                      <div className="flex gap-0.5">
                        {[1,2,3,4,5].map(s => (
                          <Star key={s} size={8} style={{ color: s <= review.rating ? '#D21F1F' : 'rgba(245,245,240,0.12)', fill: s <= review.rating ? '#D21F1F' : 'none' }} />
                        ))}
                      </div>
                    </div>
                    <p className="text-[11px] mt-0.5 line-clamp-2" style={{ color: 'rgba(245,245,240,0.35)' }}>{review.comment}</p>
                  </div>
                  {!review.is_approved && <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ background: '#D21F1F', boxShadow: '0 0 6px rgba(210,31,31,0.7)' }} />}
                </div>
              ))}
              {reviews.length === 0 && <p className="text-[12px] text-center py-3" style={{ color: 'rgba(245,245,240,0.2)' }}>No reviews yet</p>}
            </div>
            <Link to="/admin/reviews" className="inline-flex items-center gap-1 text-[12px] font-medium mt-4" style={{ color: '#D21F1F' }}>
              All reviews <ArrowUpRight size={12} />
            </Link>
          </div>

          {/* Team */}
          <div style={{ ...card, padding: '20px' }}>
            <h3 className="text-[10px] uppercase tracking-[0.2em] mb-4" style={{ color: 'rgba(245,245,240,0.3)' }}>Team</h3>
            <div className="space-y-3">
              {users.map((u) => (
                <div key={u.id} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold uppercase" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(245,245,240,0.6)' }}>
                    {u.username[0]}
                  </div>
                  <div>
                    <p className="text-[12px] font-medium" style={{ color: '#F5F5F0' }}>{u.username}</p>
                    <p className="text-[10px] capitalize" style={{ color: 'rgba(245,245,240,0.3)' }}>{u.role.replace('_', ' ')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }
      `}</style>
    </div>
  );
}
