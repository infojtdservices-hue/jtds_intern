import React from 'react';
import { useApp } from '../store/AppContext';
import { UserRole } from '../types';

export const Users: React.FC = () => {
  const { user, users, setUsers } = useApp();

  if (!user || user.role !== UserRole.ADMIN) {
    return (
      <div className="p-10 text-center bg-white rounded-3xl border border-slate-100 text-slate-500 font-semibold">
        Access denied. Admin account required.
      </div>
    );
  }

  const toggleStatus = (id: string) => {
    setUsers(prev => prev.map(item => item.id === id ? { ...item, isActive: !item.isActive } : item));
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100">
        <h2 className="text-lg font-bold text-slate-800">User Management</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Name</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Email</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Role</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map(item => (
              <tr key={item.id}>
                <td className="px-6 py-4 text-sm font-semibold text-slate-800">{item.name}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{item.email}</td>
                <td className="px-6 py-4 text-sm uppercase text-slate-600">{item.role}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${item.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {item.isActive ? 'active' : 'inactive'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button onClick={() => toggleStatus(item.id)} className="px-4 py-2 text-xs font-bold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700">
                    {item.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
