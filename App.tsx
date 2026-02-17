
import React, { useState } from 'react';
import { AppProvider, useApp } from './store/AppContext';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Internships } from './pages/Internships';
import { Applications } from './pages/Applications';
import { Attendance } from './pages/Attendance';
import { Submissions } from './pages/Submissions';
import { Auth } from './pages/Auth';
import { LandingPage } from './pages/LandingPage';
import { InterviewPrep } from './pages/InterviewPrep';
import { Payments } from './pages/Payments';
import { PaymentsAdmin } from './pages/PaymentsAdmin';
import { Profile } from './pages/Profile';
import { Users } from './pages/Users';
import { UserRole } from './types';


const AppContent: React.FC = () => {
  const { user, setUser } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [authMode, setAuthMode] = useState<'portal' | 'admin' | null>(null);
  const [showLanding, setShowLanding] = useState(true);

  // Always show landing page first, even if user is saved
  if (showLanding) {
    if (authMode) {
      // Pass a callback to Auth to hide landing after successful login
      return (
        <div className="relative">
          <Auth 
            mode={authMode} 
            onAuthSuccess={() => setShowLanding(false)}
          />
          <button 
            onClick={() => setAuthMode(null)}
            className="fixed top-6 left-6 p-4 bg-white rounded-2xl shadow-2xl hover:bg-slate-50 transition-all z-50 text-slate-400 hover:text-indigo-600 border border-slate-100 active:scale-90"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
        </div>
      );
    }
    return <LandingPage onLoginClick={(mode) => setAuthMode(mode)} />;
  }

  // After landing, proceed to app if user is set
  if (!user) {
    // If user is not set after landing, show landing again
    setShowLanding(true);
    return null;
  }

  const resolvedActiveTab = user.role === UserRole.CANDIDATE && !user.profileCompleted ? 'profile' : activeTab;

  const renderContent = () => {
    switch (resolvedActiveTab) {
      case 'dashboard': return <Dashboard />;
      case 'internships': return <Internships />;
      case 'applications': return <Applications />;
      case 'interview-prep': return <InterviewPrep />;
      case 'attendance': return <Attendance />;
      case 'submissions': return <Submissions />;
      case 'payments': return <Payments />;
      case 'payments-admin': return <PaymentsAdmin />;
      case 'profile': return <Profile />;
      case 'users': return <Users />;
      default: return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={resolvedActiveTab} setActiveTab={setActiveTab}>
      <div className="animate-fade-in-up">
        {renderContent()}
      </div>
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
