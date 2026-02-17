
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { UserRole } from '../types';
import { Icons } from '../constants';

interface AuthProps {
  mode?: 'portal' | 'admin';
  onAuthSuccess?: () => void;
}

export const Auth: React.FC<AuthProps> = ({ mode = 'portal', onAuthSuccess }) => {
  const { setUser, users, setUsers } = useApp();
  const [isLogin, setIsLogin] = useState(mode === 'admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      if (isLogin) {
        const found = users.find(u => u.email === email);
        if (found && password === 'password123') {
          if (mode === 'admin' && found.role !== UserRole.ADMIN) {
            setError('This login is only for administrators.');
            setIsLoading(false);
            return;
          }
          if (mode === 'portal' && found.role === UserRole.ADMIN) {
            setError('Admin users must use Admin Login.');
            setIsLoading(false);
            return;
          }
          setUser(found);
          if (onAuthSuccess) onAuthSuccess();
        } else {
          setError('Invalid credentials. (Hint: use password123)');
        }
      } else {
        if (mode === 'admin') {
          setError('Admin accounts can only sign in.');
          setIsLoading(false);
          return;
        }
        const exists = users.find(u => u.email === email);
        if (exists) {
          setError('Email already registered.');
        } else {
          const newUser = {
            id: `u${Date.now()}`,
            name,
            email,
            phone: '0000000000',
            profileCompleted: false,
            role: UserRole.CANDIDATE,
            isActive: true,
            createdAt: new Date().toISOString()
          };
          setUsers(prev => [...prev, newUser]);
          setUser(newUser);
          if (onAuthSuccess) onAuthSuccess();
        }
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleGoogleLogin = () => {
    if (mode === 'admin') {
      setError('Google login is disabled for Admin Login.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      // Auto-login as the mock candidate for demo
      const candidate = users.find(u => u.role === UserRole.CANDIDATE) || null;
      setUser(candidate);
      if (candidate && onAuthSuccess) onAuthSuccess();
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row items-stretch">
      {/* Decorative Side */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 relative items-center justify-center p-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600 rounded-full blur-[120px] opacity-20 translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600 rounded-full blur-[120px] opacity-20 -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="relative z-10 text-white animate-fade-in-up">
           <h2 className="text-4xl font-extrabold mb-6 leading-tight">Start your technical journey with Jharkhand's official portal.</h2>
           <p className="text-slate-400 text-lg mb-12">Connect with verified mentors, track your progress, and build a stellar portfolio for the future.</p>
           
           <div className="space-y-4">
              {[
                { t: "Verified Internships", i: Icons.Shield },
                { t: "Mentor Feedback", i: Icons.Users },
                { t: "Career Coaching", i: Icons.Trending }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 text-slate-300">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                    <item.i className="w-5 h-5" />
                  </div>
                  <span className="font-semibold">{item.t}</span>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* Form Side */}
      <div className="flex-1 flex items-center justify-center p-8 bg-slate-50 lg:bg-white">
        <div className="w-full max-w-md">
          <div className="flex flex-col items-center mb-10">
            <div className="w-14 h-14 bg-indigo-600 rounded-[1.25rem] flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-indigo-100 mb-6 transition-transform hover:scale-110">J</div>
            <h1 className="text-3xl font-extrabold text-slate-800 mb-2">
              {mode === 'admin' ? 'Admin Login' : (isLogin ? 'Welcome Back' : 'Create Account')}
            </h1>
            <p className="text-slate-500 text-sm">
              {mode === 'admin' ? 'Authorized administrators only' : (isLogin ? 'Log in to manage your internships' : 'Join thousands of students across Jharkhand')}
            </p>
          </div>

          {mode !== 'admin' && (
            <button 
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 py-3 border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all font-bold text-slate-700 mb-6 bg-white shadow-sm active:scale-[0.98] disabled:opacity-50"
            >
              <Icons.Google className="w-5 h-5" />
              Continue with Google
            </button>
          )}

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-slate-400 font-bold tracking-widest">or email</span></div>
          </div>

          {error && <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl font-medium animate-fade-in-up">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && mode !== 'admin' && (
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
                <input 
                  type="text" required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:outline-none transition-all"
                  placeholder="e.g. Rahul Kumar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
              <input 
                type="email" required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:outline-none transition-all"
                placeholder="you@jtds.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Password</label>
                {isLogin && <span className="text-xs font-bold text-slate-400">Use password123</span>}
              </div>
              <input 
                type="password" required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:outline-none transition-all"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            
            <button 
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-xl shadow-indigo-100 transition-all active:scale-[0.98] disabled:opacity-50 relative flex items-center justify-center gap-2"
            >
              {isLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : (isLogin ? 'Log In' : 'Create Account')}
            </button>
          </form>

          {mode !== 'admin' && (
            <div className="mt-8 text-center">
              <button onClick={() => setIsLogin(!isLogin)} className="text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <span className="text-indigo-600 underline">Sign up here</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
