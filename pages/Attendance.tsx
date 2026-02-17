
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { UserRole, AttendanceStatus } from '../types';

export const Attendance: React.FC = () => {
  const { user, attendances, setAttendances, users } = useApp();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedUser, setSelectedUser] = useState('');

  const candidates = users.filter(u => u.role === UserRole.CANDIDATE);

  const markAttendance = (status: AttendanceStatus) => {
    if (!selectedUser && user?.role !== UserRole.CANDIDATE) return;
    
    const targetUserId = user?.role === UserRole.CANDIDATE ? user.id : selectedUser;
    
    const newEntry = {
      id: `att_${Date.now()}`,
      candidateId: targetUserId,
      date: selectedDate,
      status,
      remarks: 'Manual entry'
    };

    setAttendances(prev => {
      const filtered = prev.filter(a => a.candidateId === targetUserId && a.date === selectedDate);
      if (filtered.length > 0) {
        return prev.map(a => (a.candidateId === targetUserId && a.date === selectedDate) ? newEntry : a);
      }
      return [...prev, newEntry];
    });
  };

  const displayAttendances = user?.role === UserRole.CANDIDATE 
    ? attendances.filter(a => a.candidateId === user.id)
    : attendances;

  return (
    <div className="space-y-8">
      {(user?.role === UserRole.ADMIN || user?.role === UserRole.MENTOR) && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Mark Attendance</h3>
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-slate-700 mb-2">Select Intern</label>
              <select 
                className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50"
                value={selectedUser}
                onChange={(e) => setSelectedUser(e.target.value)}
              >
                <option value="">Choose an intern...</option>
                {candidates.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Date</label>
              <input 
                type="date" 
                className="px-4 py-2 border border-slate-200 rounded-lg bg-slate-50"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <button onClick={() => markAttendance(AttendanceStatus.PRESENT)} className="px-4 py-2 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition-colors">Present</button>
              <button onClick={() => markAttendance(AttendanceStatus.ABSENT)} className="px-4 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition-colors">Absent</button>
              <button onClick={() => markAttendance(AttendanceStatus.LEAVE)} className="px-4 py-2 bg-amber-600 text-white rounded-lg font-bold hover:bg-amber-700 transition-colors">Leave</button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="font-bold text-slate-800">Attendance Log</h3>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase">Date</th>
              {user?.role !== UserRole.CANDIDATE && <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase">Intern</th>}
              <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase">Status</th>
              <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase">Remarks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {displayAttendances.sort((a,b) => b.date.localeCompare(a.date)).map(att => {
              const intern = users.find(u => u.id === att.candidateId);
              return (
                <tr key={att.id}>
                  <td className="px-6 py-4 text-sm font-medium text-slate-700">{new Date(att.date).toLocaleDateString()}</td>
                  {user?.role !== UserRole.CANDIDATE && <td className="px-6 py-4 text-sm text-slate-600">{intern?.name}</td>}
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      att.status === AttendanceStatus.PRESENT ? 'bg-green-100 text-green-700' :
                      att.status === AttendanceStatus.ABSENT ? 'bg-red-100 text-red-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {att.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 italic">{att.remarks || '-'}</td>
                </tr>
              );
            })}
            {displayAttendances.length === 0 && (
              <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-400">No attendance records found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
