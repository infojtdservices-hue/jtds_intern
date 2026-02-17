
import React from 'react';
import { useApp } from '../store/AppContext';
import { UserRole, ApplicationStatus } from '../types';

export const Applications: React.FC = () => {
  const { user, applications, setApplications, internships, users } = useApp();

  const handleStatusChange = (appId: string, newStatus: ApplicationStatus) => {
    setApplications(prev => prev.map(app => 
      app.id === appId ? { ...app, status: newStatus } : app
    ));
  };

  const myApplications = user?.role === UserRole.CANDIDATE 
    ? applications.filter(a => a.candidateId === user.id)
    : applications;

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Internship</th>
              {user?.role !== UserRole.CANDIDATE && (
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Candidate</th>
              )}
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Applied On</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
              {user?.role !== UserRole.CANDIDATE && (
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {myApplications.map(app => {
              const internship = internships.find(i => i.id === app.internshipId);
              const candidate = users.find(u => u.id === app.candidateId);
              
              return (
                <tr key={app.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-slate-800">{internship?.title}</div>
                    <div className="text-xs text-slate-500">{internship?.company}</div>
                  </td>
                  {user?.role !== UserRole.CANDIDATE && (
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-slate-800">{candidate?.name}</div>
                      <div className="text-xs text-slate-500">{candidate?.email}</div>
                    </td>
                  )}
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {new Date(app.appliedAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
                      app.status === ApplicationStatus.PENDING ? 'bg-slate-100 text-slate-600' :
                      app.status === ApplicationStatus.SHORTLISTED ? 'bg-indigo-100 text-indigo-700' :
                      app.status === ApplicationStatus.ACCEPTED ? 'bg-green-100 text-green-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {app.status}
                    </span>
                  </td>
                  {user?.role !== UserRole.CANDIDATE && (
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => handleStatusChange(app.id, ApplicationStatus.SHORTLISTED)}
                          className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded hover:bg-indigo-100 text-xs font-bold"
                        >
                          Shortlist
                        </button>
                        <button 
                          onClick={() => handleStatusChange(app.id, ApplicationStatus.ACCEPTED)}
                          className="px-3 py-1 bg-green-50 text-green-600 rounded hover:bg-green-100 text-xs font-bold"
                        >
                          Accept
                        </button>
                        <button 
                          onClick={() => handleStatusChange(app.id, ApplicationStatus.REJECTED)}
                          className="px-3 py-1 bg-red-50 text-red-600 rounded hover:bg-red-100 text-xs font-bold"
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}
            {myApplications.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                  No applications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
