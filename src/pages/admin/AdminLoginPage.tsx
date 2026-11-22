import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, ShieldCheck, ArrowRight, AlertCircle, ArrowLeft } from 'lucide-react';
import { adminLoginApi, fetchAdminMeApi } from '../../services/api';
import { BackgroundOrbs } from '../../components/layout/BackgroundOrbs';
import { LiquidGlassCard } from '../../components/ui/LiquidGlassCard';
import { LiquidBadge } from '../../components/ui/LiquidBadge';
import { LiquidButton } from '../../components/ui/LiquidButton';
import { BRAND } from '../../data/portfolioData';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('badgujartushar190@gmail.com');
  const [password, setPassword] = useState('Tusha@FX2026!Secure');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // If already logged in, redirect to /admin
  useEffect(() => {
    const token = localStorage.getItem('tusha_admin_token');
    if (token) {
      fetchAdminMeApi(token)
        .then(res => {
          if (res.success) navigate('/admin', { replace: true });
        })
        .catch(() => {
          localStorage.removeItem('tusha_admin_token');
        });
    }
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await adminLoginApi(email, password);
      if (res.success && res.token) {
        localStorage.setItem('tusha_admin_token', res.token);
        navigate('/admin', { replace: true });
      } else {
        throw new Error(res.message || 'Login failed');
      }
    } catch (err: any) {
      setError(err.message || 'Invalid email or password. Please verify credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-studio-alabaster text-obsidian flex flex-col justify-between p-4 sm:p-6 overflow-hidden">
      <BackgroundOrbs />

      {/* Top Header */}
      <header className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-obsidian flex items-center justify-center text-white font-extrabold text-sm shadow-sm group-hover:scale-105 transition-transform">
            T
          </div>
          <span className="font-extrabold text-base tracking-tight text-obsidian">
            {BRAND.tag}
          </span>
        </Link>

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-obsidian/70 hover:text-obsidian px-3.5 py-1.5 rounded-full liquid-glass transition-all"
        >
          <ArrowLeft size={13} />
          <span>Back to Portfolio</span>
        </Link>
      </header>

      {/* Center Liquid Glass Login Card */}
      <div className="relative z-10 max-w-md w-full mx-auto my-auto py-8">
        <LiquidGlassCard variant="elevated" className="p-8 border border-white shadow-liquid-lg">
          
          {/* Header */}
          <div className="text-center mb-6 space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-obsidian text-white flex items-center justify-center mx-auto shadow-md">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <div className="flex justify-center">
              <LiquidBadge size="xs" variant="violet">
                STUDIO CONTROL CENTER
              </LiquidBadge>
            </div>
            <h1 className="text-2xl font-black text-obsidian tracking-tight">
              Sign In to TUSHA.FX
            </h1>
            <p className="text-xs text-obsidian-subtle">
              Secure administrative access for portfolio edits, category sorting, and client enquiries.
            </p>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="mb-5 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-600 text-xs flex items-center gap-2">
              <AlertCircle size={16} className="flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="badgujartushar190@gmail.com"
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/90 border border-black/10 focus:ring-2 focus:ring-royalViolet/30 focus:border-royalViolet outline-none transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/90 border border-black/10 focus:ring-2 focus:ring-royalViolet/30 focus:border-royalViolet outline-none transition-all"
                required
              />
            </div>

            <div className="pt-2">
              <LiquidButton
                type="submit"
                variant="primary"
                size="md"
                disabled={isLoading}
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
                className="w-full shadow-md"
              >
                {isLoading ? 'Verifying Credentials...' : 'Authenticate & Open Dashboard'}
              </LiquidButton>
            </div>
          </form>

          {/* Seed Credentials Helper Box */}
          <div className="mt-6 pt-5 border-t border-black/[0.05] text-center space-y-1">
            <p className="text-[11px] font-semibold text-obsidian-subtle">
              Default Seeded Administrator:
            </p>
            <p className="text-xs font-mono font-bold text-obsidian">
              badgujartushar190@gmail.com
            </p>
            <p className="text-[10px] font-mono text-obsidian-subtle">
              Password: Tusha@FX2026!Secure
            </p>
          </div>
        </LiquidGlassCard>
      </div>

      {/* Footer Note */}
      <footer className="relative z-10 text-center py-4 text-xs text-obsidian-subtle">
        Protected with JWT Authentication & Spatial Liquid Glass Engine
      </footer>
    </div>
  );
};
