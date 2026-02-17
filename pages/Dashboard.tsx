
import React from 'react';
import { useApp } from '../store/AppContext';
import { UserRole, ApplicationStatus } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export const Dashboard: React.FC = () => {
  const { user, internships, applications, attendances, users } = useApp();

  const getStats = () => {
    if (user?.role === UserRole.CANDIDATE) {
      const myApps = applications.filter(a => a.candidateId === user.id);
      const myAttendance = attendances.filter(a => a.candidateId === user.id);
      return [
        { label: 'Total Applications', value: myApps.length, color: 'bg-blue-500' },
        { label: 'Shortlisted', value: myApps.filter(a => a.status === ApplicationStatus.SHORTLISTED).length, color: 'bg-emerald-500' },
        { label: 'Accepted', value: myApps.filter(a => a.status === ApplicationStatus.ACCEPTED).length, color: 'bg-indigo-500' },
        { label: 'Days Present', value: myAttendance.filter(a => a.status === 'present').length, color: 'bg-amber-500' },
      ];
    }
    return [
      { label: 'Active Internships', value: internships.length, color: 'bg-blue-500' },
      { label: 'Total Applications', value: applications.length, color: 'bg-emerald-500' },
      { label: 'Total Candidates', value: users.filter(u => u.role === UserRole.CANDIDATE).length, color: 'bg-indigo-500' },
      { label: 'Pending Reviews', value: applications.filter(a => a.status === ApplicationStatus.PENDING).length, color: 'bg-amber-500' },
    ];
  };

  const chartData = [
    { name: 'Pending', count: applications.filter(a => a.status === ApplicationStatus.PENDING).length },
    { name: 'Shortlisted', count: applications.filter(a => a.status === ApplicationStatus.SHORTLISTED).length },
    { name: 'Accepted', count: applications.filter(a => a.status === ApplicationStatus.ACCEPTED).length },
    { name: 'Rejected', count: applications.filter(a => a.status === ApplicationStatus.REJECTED).length },
  ];

  const COLORS = ['#94a3b8', '#10b981', '#6366f1', '#f43f5e'];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {getStats().map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
            <div className="flex items-end justify-between">
              <h3 className="text-3xl font-bold text-slate-800">{stat.value}</h3>
              <div className={`w-8 h-8 rounded-lg ${stat.color} opacity-20`} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">Application Overview</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {applications.slice(0, 5).map((app, i) => {
              const internship = internships.find(ins => ins.id === app.internshipId);
              const candidate = users.find(u => u.id === app.candidateId);
              return (
                <div key={i} className="flex gap-4 items-start p-3 hover:bg-slate-50 rounded-lg transition-colors">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold shrink-0">
                    {candidate?.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">
                      {candidate?.name} applied for {internship?.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{new Date(app.appliedAt).toLocaleDateString()}</p>
                  </div>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                    app.status === ApplicationStatus.PENDING ? 'bg-slate-100 text-slate-600' :
                    app.status === ApplicationStatus.ACCEPTED ? 'bg-green-100 text-green-700' :
                    'bg-indigo-100 text-indigo-700'
                  }`}>
                    {app.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
