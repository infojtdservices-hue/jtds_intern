
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { UserRole } from '../types';
import { Icons, APP_NAME } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const { user, logout } = useApp();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  if (!user) return <>{children}</>;

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Icons.Dashboard, roles: [UserRole.CANDIDATE, UserRole.MENTOR, UserRole.ADMIN] },
    { id: 'internships', label: 'Internships', icon: Icons.Internships, roles: [UserRole.CANDIDATE, UserRole.MENTOR, UserRole.ADMIN] },
    { id: 'applications', label: 'Applications', icon: Icons.Applications, roles: [UserRole.CANDIDATE, UserRole.MENTOR, UserRole.ADMIN] },
    { id: 'interview-prep', label: 'Interview Prep', icon: Icons.Trending, roles: [UserRole.CANDIDATE] },
    { id: 'attendance', label: 'Attendance', icon: Icons.Attendance, roles: [UserRole.CANDIDATE, UserRole.MENTOR, UserRole.ADMIN] },
    { id: 'submissions', label: 'Submissions', icon: Icons.Submissions, roles: [UserRole.CANDIDATE, UserRole.MENTOR, UserRole.ADMIN] },
    { id: 'payments', label: 'Payments', icon: Icons.Dashboard, roles: [UserRole.CANDIDATE] },
    { id: 'payments-admin', label: 'Payments', icon: Icons.Dashboard, roles: [UserRole.ADMIN] },
    { id: 'users', label: 'User Management', icon: Icons.Users, roles: [UserRole.ADMIN] },
    { id: 'profile', label: 'My Profile', icon: Icons.Profile, roles: [UserRole.CANDIDATE, UserRole.MENTOR, UserRole.ADMIN] },
  ];

  const filteredMenuItems = menuItems.filter(item => item.roles.includes(user.role));

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar */}
      <aside className={`bg-white border-r border-slate-200 transition-all duration-300 flex flex-col ${isSidebarOpen ? 'w-72' : 'w-24'}`}>
        <div className="p-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-[1.25rem] flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-100">J</div>
          {isSidebarOpen && <span className="font-extrabold text-xl tracking-tight text-slate-800 truncate">{APP_NAME}</span>}
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2">
          {filteredMenuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-200 ${
                activeTab === item.id 
                  ? 'bg-indigo-600 text-white font-bold shadow-xl shadow-indigo-100 scale-[1.02]' 
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
              }`}
            >
              <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-white' : ''}`} />
              {isSidebarOpen && <span className="text-sm">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-100">
          <button
            onClick={logout}
            className="w-full flex items-center gap-4 px-4 py-3 text-slate-400 hover:bg-red-50 hover:text-red-600 rounded-2xl transition-all group"
          >
            <Icons.Logout className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            {isSidebarOpen && <span className="text-sm font-bold">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-20 bg-white/70 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-10 sticky top-0 z-40">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-3 hover:bg-slate-100 rounded-2xl text-slate-400 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
            </button>
            <h1 className="text-xl font-black text-slate-800 tracking-tight capitalize">{activeTab.replace(/-/g, ' ')}</h1>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-black text-slate-800">{user.name}</p>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{user.role}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 border-4 border-white shadow-lg flex items-center justify-center text-white font-black">
              {user.name.charAt(0)}
            </div>
          </div>
        </header>

        {/* Page Container */}
        <div className="flex-1 overflow-y-auto p-10 bg-slate-50/50">
          {children}
        </div>
      </main>
    </div>
  );
};
