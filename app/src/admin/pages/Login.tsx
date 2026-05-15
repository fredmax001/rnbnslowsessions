import { useState } from 'react';
import { useAuth } from '../AuthContext';
import { api } from '../../lib/api';
import { Lock, User, ArrowRight } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await api.login(username, password);
      login(data.token, data.user);
      window.location.href = '/#/admin';
    } catch (err: any) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-[100dvh] flex items-center justify-center px-4 relative overflow-hidden"
      style={{ background: '#050505', fontFamily: "'Inter', sans-serif" }}
    >
      {/* Background orbs */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: '600px',
          height: '600px',
          top: '-100px',
          left: '-200px',
          background: 'radial-gradient(circle, rgba(210,31,31,0.08) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          width: '500px',
          height: '500px',
          bottom: '-150px',
          right: '-100px',
          background: 'radial-gradient(circle, rgba(139,0,0,0.1) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          width: '300px',
          height: '300px',
          top: '30%',
          right: '20%',
          background: 'radial-gradient(circle, rgba(210,31,31,0.04) 0%, transparent 70%)',
        }}
      />

      {/* Grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
        }}
      />

      {/* Card */}
      <div
        className="relative w-full max-w-sm"
        style={{
          background: 'rgba(255,255,255,0.025)',
          backdropFilter: 'blur(40px)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '24px',
          boxShadow: '0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04), inset 0 1px 0 rgba(255,255,255,0.06)',
          padding: '40px 36px',
        }}
      >
        {/* Logo mark */}
        <div className="flex flex-col items-center mb-10">
          <div className="relative mb-5">
            {/* Outer glow ring */}
            <div
              className="absolute inset-0 rounded-2xl"
              style={{
                boxShadow: '0 0 40px rgba(210,31,31,0.35)',
                borderRadius: '18px',
                animation: 'pulse-glow 2.5s ease-in-out infinite',
              }}
            />
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center relative z-10"
              style={{
                background: 'linear-gradient(135deg, #D21F1F 0%, #8B0000 100%)',
                boxShadow: '0 8px 32px rgba(210,31,31,0.4)',
              }}
            >
              <span
                className="text-2xl font-bold text-white"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                R
              </span>
            </div>
          </div>
          <h1
            className="text-xl font-bold mb-1.5 text-center"
            style={{ color: '#F5F5F0', fontFamily: "'Cinzel', serif", letterSpacing: '0.02em' }}
          >
            RNB & Slow Sessions
          </h1>
          <p className="text-[12px] tracking-widest uppercase" style={{ color: 'rgba(210,31,31,0.7)' }}>
            Admin Portal
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div
              className="p-3 rounded-xl text-[13px] text-center"
              style={{
                background: 'rgba(210,31,31,0.1)',
                border: '1px solid rgba(210,31,31,0.25)',
                color: '#ef4444',
              }}
            >
              {error}
            </div>
          )}

          {/* Username */}
          <div>
            <label
              className="block text-[11px] uppercase tracking-widest mb-2 font-medium"
              style={{ color: 'rgba(245,245,240,0.45)' }}
            >
              Username
            </label>
            <div className="relative">
              <User
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'rgba(245,245,240,0.3)' }}
              />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-[14px] rounded-xl outline-none transition-all duration-200"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#F5F5F0',
                }}
                placeholder="admin"
                required
                onFocus={e => {
                  e.currentTarget.style.borderColor = 'rgba(210,31,31,0.5)';
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(210,31,31,0.08)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                }}
                onBlur={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                }}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label
              className="block text-[11px] uppercase tracking-widest mb-2 font-medium"
              style={{ color: 'rgba(245,245,240,0.45)' }}
            >
              Password
            </label>
            <div className="relative">
              <Lock
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'rgba(245,245,240,0.3)' }}
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-[14px] rounded-xl outline-none transition-all duration-200"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#F5F5F0',
                }}
                placeholder="••••••••"
                required
                onFocus={e => {
                  e.currentTarget.style.borderColor = 'rgba(210,31,31,0.5)';
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(210,31,31,0.08)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                }}
                onBlur={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                }}
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl text-[14px] font-semibold transition-all duration-200 relative overflow-hidden"
            style={{
              background: loading ? 'rgba(210,31,31,0.5)' : 'linear-gradient(135deg, #D21F1F, #a01818)',
              color: '#F5F5F0',
              boxShadow: loading ? 'none' : '0 8px 32px rgba(210,31,31,0.35)',
              marginTop: '8px',
            }}
            onMouseEnter={e => {
              if (!loading) (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 40px rgba(210,31,31,0.5)';
            }}
            onMouseLeave={e => {
              if (!loading) (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(210,31,31,0.35)';
            }}
          >
            {loading ? (
              <>
                <div
                  className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white"
                  style={{ animation: 'spin 0.8s linear infinite' }}
                />
                Signing in...
              </>
            ) : (
              <>
                Sign In
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        {/* Bottom note */}
        <p
          className="text-center text-[11px] mt-6"
          style={{ color: 'rgba(245,245,240,0.2)' }}
        >
          RNB & Slow Sessions · Admin Access Only
        </p>
      </div>

      <style>{`
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(210,31,31,0.3); }
          50% { box-shadow: 0 0 40px rgba(210,31,31,0.6); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
