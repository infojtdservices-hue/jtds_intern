import React, { useMemo, useState } from 'react';
import { useApp } from '../store/AppContext';

export const Profile: React.FC = () => {
  const { user, setUser, users, setUsers } = useApp();
  const [saved, setSaved] = useState(false);

  const initialState = useMemo(() => ({
    name: user?.name ?? '',
    phone: user?.phone ?? '',
    address: user?.address ?? '',
    education: user?.education ?? '',
    skills: user?.skills ?? '',
    dateOfBirth: user?.dateOfBirth ?? '',
  }), [user]);

  const [form, setForm] = useState(initialState);

  if (!user) return null;

  const requiredComplete = Boolean(
    form.name.trim() &&
    form.phone.trim() &&
    form.address.trim() &&
    form.education.trim() &&
    form.skills.trim() &&
    form.dateOfBirth.trim()
  );

  const saveProfile = () => {
    const updated = {
      ...user,
      ...form,
      profileCompleted: requiredComplete,
    };
    setUser(updated);
    setUsers(prev => prev.map(item => item.id === user.id ? updated : item));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-800">My Details</h2>
        <p className="text-sm text-slate-500 mt-1">Complete all fields to unlock internship applications.</p>
      </div>

      {!user.profileCompleted && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 text-sm font-semibold">
          Profile incomplete. Fill all required details, then save.
        </div>
      )}

      {saved && (
        <div className="p-4 rounded-2xl bg-green-50 border border-green-200 text-green-700 text-sm font-semibold">
          Profile saved successfully.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input value={form.name} onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl" placeholder="Full Name *" />
        <input value={form.phone} onChange={(e) => setForm(prev => ({ ...prev, phone: e.target.value }))} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl" placeholder="Phone *" />
        <input value={form.dateOfBirth} type="date" onChange={(e) => setForm(prev => ({ ...prev, dateOfBirth: e.target.value }))} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl" />
        <input value={form.education} onChange={(e) => setForm(prev => ({ ...prev, education: e.target.value }))} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl" placeholder="Education *" />
        <input value={form.skills} onChange={(e) => setForm(prev => ({ ...prev, skills: e.target.value }))} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl md:col-span-2" placeholder="Skills (comma separated) *" />
        <textarea value={form.address} onChange={(e) => setForm(prev => ({ ...prev, address: e.target.value }))} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl md:col-span-2 min-h-28" placeholder="Address *" />
      </div>

      <div className="flex items-center justify-between pt-2">
        <p className="text-xs text-slate-400">Fields marked with * are required for application eligibility.</p>
        <button onClick={saveProfile} className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-sm">
          Save Details
        </button>
      </div>
    </div>
  );
};
