import React, { useState } from 'react';
import { FileText, CheckCircle2, ShieldCheck, Mail, Lock, User } from 'lucide-react';

interface Props {
  initialMode?: 'login' | 'signup' | 'forgot';
  onNavigate: (page: string) => void;
  onContinueAsGuest: () => void;
}

export const AuthPages: React.FC<Props> = ({
  initialMode = 'login',
  onNavigate,
  onContinueAsGuest,
}) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }

    if (mode !== 'forgot' && (!password || password.length < 6)) {
      setError('Password must contain at least 6 characters.');
      return;
    }

    setSubmitted(true);
    setTimeout(() => {
      onNavigate('dashboard');
    }, 600);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#09090B] flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-[#111114] rounded-2xl border border-[#26262C] p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-1">
          <button
            type="button"
            className="inline-flex items-center gap-2 cursor-pointer mb-2"
            onClick={() => onNavigate('landing')}
          >
            <div className="w-8 h-8 rounded-lg bg-[#DC2626] text-white flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <span className="font-display text-lg font-bold text-white tracking-tight">
              Resume<span className="text-[#EF4444]">Craft</span>
            </span>
          </button>

          <h2 className="font-display text-xl font-bold text-white">
            {mode === 'login' && 'Sign in to ResumeCraft'}
            {mode === 'signup' && 'Create your account'}
            {mode === 'forgot' && 'Reset your password'}
          </h2>
          <p className="text-xs text-[#A1A1AA]">
            {mode === 'login' && 'Manage your resumes and tracked applications.'}
            {mode === 'signup' && 'Start crafting sharp, ATS-ready resumes.'}
            {mode === 'forgot' && 'Enter your email for recovery instructions.'}
          </p>
        </div>

        {error && (
          <div className="p-3 bg-[#DC2626]/10 border border-[#DC2626]/30 rounded-xl text-xs text-[#FCA5A5]">
            {error}
          </div>
        )}

        {submitted ? (
          <div className="p-6 text-center bg-[#4ADE80]/10 rounded-xl border border-[#4ADE80]/25 space-y-2">
            <CheckCircle2 className="w-8 h-8 text-[#4ADE80] mx-auto" />
            <h3 className="text-sm font-bold text-white">
              {mode === 'forgot' ? 'Instructions Sent' : 'Welcome to ResumeCraft'}
            </h3>
            <p className="text-xs text-[#A1A1AA]">Redirecting to your workspace...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="text-xs font-semibold text-[#A1A1AA] block mb-1">Your Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-[#09090B] border border-[#26262C] rounded-xl text-white placeholder-[#71717A] focus:outline-none focus:border-[#DC2626]"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="text-xs font-semibold text-[#A1A1AA] block mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex.morgan@example.com"
                  className="w-full pl-9 pr-3 py-2 text-xs bg-[#09090B] border border-[#26262C] rounded-xl text-white placeholder-[#71717A] focus:outline-none focus:border-[#DC2626]"
                />
              </div>
            </div>

            {mode !== 'forgot' && (
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-semibold text-[#A1A1AA]">Password</label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => setMode('forgot')}
                      className="text-[11px] font-medium text-[#F87171] hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-[#09090B] border border-[#26262C] rounded-xl text-white placeholder-[#71717A] focus:outline-none focus:border-[#DC2626]"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-xl transition-colors cursor-pointer"
            >
              {mode === 'login' && 'Sign In'}
              {mode === 'signup' && 'Create Account'}
              {mode === 'forgot' && 'Send Recovery Link'}
            </button>
          </form>
        )}

        <div className="pt-4 border-t border-[#26262C] text-center space-y-3">
          <div className="p-3.5 bg-[#16161A] border border-[#26262C] rounded-xl text-left">
            <span className="text-xs font-bold text-white flex items-center gap-1.5 mb-1">
              <ShieldCheck className="w-4 h-4 text-[#EF4444]" />
              Local Guest Mode
            </span>
            <p className="text-[11px] text-[#A1A1AA] leading-relaxed mb-2.5">
              Build, edit, and export without an account. All drafts autosave locally in your browser.
            </p>
            <button
              type="button"
              onClick={onContinueAsGuest}
              className="w-full py-2 text-xs font-bold text-[#F87171] bg-[#DC2626]/10 hover:bg-[#DC2626]/20 border border-[#DC2626]/30 rounded-lg transition-colors cursor-pointer"
            >
              Continue as Guest →
            </button>
          </div>

          <div className="text-xs text-[#71717A]">
            {mode === 'login' ? (
              <p>
                No account?{' '}
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className="font-bold text-[#F87171] hover:underline cursor-pointer"
                >
                  Sign up
                </button>
              </p>
            ) : (
              <p>
                Already registered?{' '}
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="font-bold text-[#F87171] hover:underline cursor-pointer"
                >
                  Sign in
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
