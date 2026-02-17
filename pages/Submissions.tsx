
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { UserRole, SubmissionStatus } from '../types';
import { Icons } from '../constants';
import { geminiService } from '../services/geminiService';

export const Submissions: React.FC = () => {
  const { user, submissions, setSubmissions, users, internships } = useApp();
  const [subUrl, setSubUrl] = useState('');
  const [subTitle, setSubTitle] = useState('');
  const [isAiProcessing, setIsAiProcessing] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!subUrl || !subTitle) return;
    const newSub = {
      id: `sub_${Date.now()}`,
      candidateId: user!.id,
      assignmentId: 'default',
      title: subTitle,
      submissionUrl: subUrl,
      status: SubmissionStatus.SUBMITTED,
      submittedAt: new Date().toISOString()
    };
    setSubmissions([...submissions, newSub]);
    setSubUrl('');
    setSubTitle('');
  };

  const handleFeedback = (subId: string, feedback: string) => {
    setSubmissions(prev => prev.map(s => s.id === subId ? { ...s, feedback, status: SubmissionStatus.REVIEWED } : s));
  };

  const handleAiFeedbackSuggestion = async (sub: any) => {
    setIsAiProcessing(sub.id);
    const internship = internships.find(i => i.id === sub.assignmentId) || { title: 'Internship' };
    const suggestion = await geminiService.generateMentorFeedback(sub.title, sub.submissionUrl, (internship as any).title);
    
    const feedbackField = document.getElementById(`feedback-${sub.id}`) as HTMLTextAreaElement;
    if (feedbackField) {
      feedbackField.value = suggestion;
    }
    setIsAiProcessing(null);
  };

  const displaySubs = user?.role === UserRole.CANDIDATE 
    ? submissions.filter(s => s.candidateId === user.id)
    : submissions;

  return (
    <div className="space-y-8 animate-fade-in-up">
      {user?.role === UserRole.CANDIDATE && (
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <h3 className="text-2xl font-black text-slate-800 mb-2 tracking-tight">Submit Assignment</h3>
          <p className="text-slate-500 font-medium mb-8">Ready to showcase your progress? Submit your work link below.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Assignment Title</label>
              <input 
                className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all font-medium text-sm" 
                placeholder="e.g. Week 1 React Portfolio"
                value={subTitle}
                onChange={(e) => setSubTitle(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Submission URL</label>
              <input 
                className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all font-medium text-sm" 
                placeholder="GitHub Repository or Live Link"
                value={subUrl}
                onChange={(e) => setSubUrl(e.target.value)}
              />
            </div>
          </div>
          <button 
            onClick={handleSubmit} 
            className="px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-xl shadow-indigo-100 transition-all active:scale-95"
          >
            Confirm Submission
          </button>
        </div>
      )}

      <div className="space-y-4">
        {displaySubs.map(sub => {
          const intern = users.find(u => u.id === sub.candidateId);
          return (
            <div key={sub.id} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col xl:flex-row justify-between gap-10 group hover:border-indigo-100 transition-all">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center font-black">
                    {sub.title.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-800 text-lg leading-tight">{sub.title}</h4>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-0.5">Submitted {new Date(sub.submittedAt).toLocaleDateString()}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ml-auto lg:ml-0 ${
                    sub.status === SubmissionStatus.REVIEWED ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {sub.status}
                  </span>
                </div>
                
                {user?.role !== UserRole.CANDIDATE && (
                  <div className="flex items-center gap-3 mb-4 p-3 bg-slate-50 rounded-xl border border-slate-100 inline-flex">
                    <div className="w-6 h-6 bg-slate-200 rounded-full flex items-center justify-center text-[10px] font-black">{intern?.name.charAt(0)}</div>
                    <span className="text-xs font-bold text-slate-600">By {intern?.name}</span>
                  </div>
                )}
                
                <div className="mb-6">
                   <a 
                     href={sub.submissionUrl} 
                     target="_blank" 
                     rel="noreferrer" 
                     className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800 underline transition-colors group-hover:translate-x-1 transition-transform"
                   >
                     Inspect Work <Icons.Trending className="w-4 h-4" />
                   </a>
                </div>
                
                {sub.feedback && (
                  <div className="p-6 bg-slate-900 rounded-[1.5rem] relative overflow-hidden group/card">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500 rounded-full blur-[40px] opacity-10"></div>
                    <div className="flex items-center gap-2 mb-3">
                      <Icons.Sparkles className="w-4 h-4 text-indigo-400" />
                      <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em]">Mentor Review</p>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed font-medium">{sub.feedback}</p>
                  </div>
                )}
              </div>

              {(user?.role === UserRole.ADMIN || user?.role === UserRole.MENTOR) && !sub.feedback && (
                <div className="xl:w-96 flex flex-col gap-4 animate-in slide-in-from-right-4">
                  <div className="relative">
                    <textarea 
                      className="w-full p-5 bg-slate-50 border border-slate-100 rounded-3xl text-sm font-medium focus:ring-4 focus:ring-indigo-500/5 focus:bg-white outline-none transition-all min-h-[140px]" 
                      placeholder="Write your constructive feedback here..."
                      id={`feedback-${sub.id}`}
                    />
                    <button 
                      onClick={() => handleAiFeedbackSuggestion(sub)}
                      disabled={isAiProcessing === sub.id}
                      className="absolute bottom-4 right-4 p-2 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 transition-all group"
                      title="AI Feedback Suggestion"
                    >
                      {isAiProcessing === sub.id ? (
                        <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <Icons.Sparkles className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      )}
                    </button>
                  </div>
                  <button 
                    onClick={() => {
                      const fb = (document.getElementById(`feedback-${sub.id}`) as HTMLTextAreaElement).value;
                      if (fb) handleFeedback(sub.id, fb);
                    }}
                    className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 active:scale-[0.98] transition-all"
                  >
                    Publish Feedback
                  </button>
                </div>
              )}
            </div>
          );
        })}
        {displaySubs.length === 0 && (
          <div className="p-20 text-center bg-white rounded-[3rem] border border-slate-100 border-dashed">
            <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-300 mx-auto mb-6">
               <Icons.Submissions className="w-8 h-8" />
            </div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Awaiting first submission</p>
          </div>
        )}
      </div>
    </div>
  );
};
