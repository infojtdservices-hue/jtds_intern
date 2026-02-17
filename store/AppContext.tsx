
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Internship, Application, Attendance, Submission, UserRole, Payment } from '../types';
import { MOCK_USERS, MOCK_INTERNSHIPS, MOCK_APPLICATIONS, MOCK_PAYMENTS } from './mockData';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  internships: Internship[];
  setInternships: React.Dispatch<React.SetStateAction<Internship[]>>;
  applications: Application[];
  setApplications: React.Dispatch<React.SetStateAction<Application[]>>;
  attendances: Attendance[];
  setAttendances: React.Dispatch<React.SetStateAction<Attendance[]>>;
  submissions: Submission[];
  setSubmissions: React.Dispatch<React.SetStateAction<Submission[]>>;
  payments: Payment[];
  setPayments: React.Dispatch<React.SetStateAction<Payment[]>>;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('jtds_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('jtds_users');
    return saved ? JSON.parse(saved) : MOCK_USERS;
  });

  const [internships, setInternships] = useState<Internship[]>(() => {
    const saved = localStorage.getItem('jtds_internships');
    return saved ? JSON.parse(saved) : MOCK_INTERNSHIPS;
  });

  const [applications, setApplications] = useState<Application[]>(() => {
    const saved = localStorage.getItem('jtds_applications');
    return saved ? JSON.parse(saved) : MOCK_APPLICATIONS;
  });

  const [attendances, setAttendances] = useState<Attendance[]>(() => {
    const saved = localStorage.getItem('jtds_attendances');
    return saved ? JSON.parse(saved) : [];
  });

  const [submissions, setSubmissions] = useState<Submission[]>(() => {
    const saved = localStorage.getItem('jtds_submissions');
    return saved ? JSON.parse(saved) : [];
  });

  const [payments, setPayments] = useState<Payment[]>(() => {
    const saved = localStorage.getItem('jtds_payments');
    return saved ? JSON.parse(saved) : MOCK_PAYMENTS;
  });

  useEffect(() => {
    if (user) localStorage.setItem('jtds_user', JSON.stringify(user));
    else localStorage.removeItem('jtds_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('jtds_users', JSON.stringify(users));
    localStorage.setItem('jtds_internships', JSON.stringify(internships));
    localStorage.setItem('jtds_applications', JSON.stringify(applications));
    localStorage.setItem('jtds_attendances', JSON.stringify(attendances));
    localStorage.setItem('jtds_submissions', JSON.stringify(submissions));
    localStorage.setItem('jtds_payments', JSON.stringify(payments));
  }, [users, internships, applications, attendances, submissions, payments]);

  const logout = () => setUser(null);

  return (
    <AppContext.Provider value={{
      user, setUser,
      internships, setInternships,
      applications, setApplications,
      attendances, setAttendances,
      submissions, setSubmissions,
      payments, setPayments,
      users, setUsers,
      logout
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
