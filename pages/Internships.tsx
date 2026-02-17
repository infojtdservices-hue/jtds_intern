
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { UserRole, InternshipStatus, ApplicationStatus } from '../types';
import { Icons } from '../constants';
import { geminiService } from '../services/geminiService';

export const Internships: React.FC = () => {
  const { user, internships, setInternships, applications, setApplications } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [isPosting, setIsPosting] = useState(false);
  const [selectedInternship, setSelectedInternship] = useState<any>(null);
  const [aiSummary, setAiSummary] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [isApplying, setIsApplying] = useState(false);

  const filteredInternships = internships.filter(i => 
    i.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    i.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.domain.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleApply = (internship: any) => {
    if (user?.role !== UserRole.CANDIDATE) return;
    if (!user.profileCompleted) {
      alert("Please complete your profile details first from the My Profile page.");
      return;
    }
    const existing = applications.find(a => a.candidateId === user.id && a.internshipId === internship.id);
    if (existing) {
      alert("You have already applied for this internship.");
      return;
    }
    setSelectedInternship(internship);
    setIsApplying(true);
  };

  const submitApplication = () => {
    const newApp = {
      id: `app_${Date.now()}`,
      candidateId: user!.id,
      internshipId: selectedInternship.id,
      status: ApplicationStatus.PENDING,
      appliedAt: new Date().toISOString(),
      coverLetter
    };
    setApplications([...applications, newApp]);
    setIsApplying(false);
    setSelectedInternship(null);
    setCoverLetter('');
    alert("Application submitted successfully!");
  };

  const getAiSummary = async (desc: string) => {
    setLoadingAi(true);
    setAiSummary('');
    const summary = await geminiService.summarizeInternship(desc);
    setAiSummary(summary);
    setLoadingAi(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Available Internships</h2>
          <p className="text-sm text-slate-500 font-medium">Find your next career-defining role.</p>
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-80">
            <Icons.Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search roles, companies..."
              className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 transition-all text-sm font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {(user?.role === UserRole.ADMIN || user?.role === UserRole.MENTOR) && (
            <button 
              onClick={() => setIsPosting(true)}
              className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-100 active:scale-95 shrink-0"
            >
              <Icons.Plus className="w-4 h-4" />
              Post Role
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredInternships.map(internship => (
          <div key={internship.id} className="bg-white rounded-3xl border border-slate-100 p-6 flex flex-col group hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-600 text-xl font-black group-hover:bg-indigo-50 group-hover:text-indigo-600 group-hover:border-indigo-100 transition-colors">
                {internship.company.charAt(0)}
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                internship.status === InternshipStatus.ACTIVE ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'
              }`}>
                {internship.status}
              </span>
            </div>
            
            <h3 className="text-xl font-bold text-slate-800 mb-1 group-hover:text-indigo-600 transition-colors">{internship.title}</h3>
            <p className="text-sm font-semibold text-slate-500 mb-6 flex items-center gap-2">
              <span className="text-slate-800">{internship.company}</span>
              <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
              <span>{internship.domain}</span>
            </p>
            
            <div className="flex flex-wrap gap-3 mb-8">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
                <span className="text-indigo-600">{internship.stipend}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
                <span>Starts {new Date(internship.startDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
              </div>
            </div>

            <p className="text-sm text-slate-500 line-clamp-2 mb-8 leading-relaxed flex-1">
              {internship.description}
            </p>

            <div className="flex gap-3">
              <button 
                onClick={() => {
                  setSelectedInternship(internship);
                  getAiSummary(internship.description);
                }}
                className="flex-1 px-4 py-3 bg-slate-50 text-slate-600 hover:bg-slate-100 rounded-2xl text-xs font-bold transition-all border border-slate-100"
              >
                Full Details
              </button>
              {user?.role === UserRole.CANDIDATE && (
                <button 
                  onClick={() => handleApply(internship)}
                  disabled={!user.profileCompleted}
                  className="flex-1 px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xs font-bold transition-all shadow-md shadow-indigo-100 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {user.profileCompleted ? 'Apply Now' : 'Complete Profile'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Details & AI Modal */}
      {selectedInternship && !isApplying && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-8 pb-4 border-b border-slate-50 flex justify-between items-start">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 font-black text-2xl uppercase">{selectedInternship.company.charAt(0)}</div>
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">{selectedInternship.title}</h2>
                  <p className="text-slate-500 font-semibold">{selectedInternship.company} • {selectedInternship.domain}</p>
                </div>
              </div>
              <button onClick={() => { setSelectedInternship(null); setAiSummary(''); }} className="p-3 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 pt-6 space-y-8">
              <div>
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Job Description</h4>
                <p className="text-slate-600 leading-relaxed text-sm whitespace-pre-wrap">{selectedInternship.description}</p>
              </div>

              <div className="bg-slate-900 rounded-3xl p-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full blur-[60px] opacity-20"></div>
                <div className="flex items-center gap-2 mb-4 relative z-10">
                  <Icons.Sparkles className="w-4 h-4 text-indigo-400" />
                  <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em]">AI Insights (Gemini Pro)</h4>
                </div>
                {loadingAi ? (
                  <div className="flex items-center gap-3 text-white/50 animate-pulse">
                    <div className="w-4 h-4 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                    <span className="text-xs font-bold italic tracking-wide">Synthesizing role summary...</span>
                  </div>
                ) : (
                  <div className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap font-medium">
                    {aiSummary || "Click refresh for AI help."}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-[10px] text-slate-400 font-black uppercase mb-2">Monthly Stipend</p>
                  <p className="text-slate-800 font-extrabold text-lg">{selectedInternship.stipend}</p>
                </div>
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-[10px] text-slate-400 font-black uppercase mb-2">Program Duration</p>
                  <p className="text-slate-800 font-extrabold text-lg">{Math.round((new Date(selectedInternship.endDate).getTime() - new Date(selectedInternship.startDate).getTime()) / (1000 * 60 * 60 * 24 * 30.44))} Months</p>
                </div>
              </div>
            </div>
            
            <div className="p-8 pt-4 bg-slate-50/50 border-t border-slate-50 flex gap-4">
              <button onClick={() => { setSelectedInternship(null); setAiSummary(''); }} className="flex-1 px-8 py-4 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-2xl font-bold text-sm transition-all">
                Dismiss
              </button>
              {user?.role === UserRole.CANDIDATE && (
                <button
                  onClick={() => user.profileCompleted ? setIsApplying(true) : alert("Please complete your profile details first from the My Profile page.")}
                  className="flex-1 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-sm transition-all shadow-lg shadow-indigo-100"
                >
                  {user.profileCompleted ? 'Proceed to Apply' : 'Complete Profile First'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Application Form Modal */}
      {isApplying && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-2xl max-h-[90vh] overflow-y-auto p-10 shadow-2xl animate-in slide-in-from-bottom-8 duration-300">
            <h2 className="text-3xl font-extrabold text-slate-800 mb-2 tracking-tight">Apply for {selectedInternship.title}</h2>
            <p className="text-slate-500 font-medium mb-10">Craft a compelling application to stand out.</p>

            <div className="space-y-6">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Your Cover Letter</label>
                <textarea 
                  rows={10}
                  className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:bg-white focus:border-indigo-500 transition-all text-sm font-medium leading-relaxed"
                  placeholder="Share your relevant experience and enthusiasm for this role..."
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                />
              </div>

              <button 
                onClick={async () => {
                  setLoadingAi(true);
                  const suggestion = await geminiService.generateCoverLetterHelp(
                    selectedInternship.title,
                    selectedInternship.description,
                    user?.name || "A qualified technical candidate"
                  );
                  setCoverLetter(prev => prev + (prev ? "\n\n" : "") + "[AI CAREER GUIDANCE]\n" + suggestion);
                  setLoadingAi(false);
                }}
                disabled={loadingAi}
                className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-2xl text-xs font-black uppercase tracking-wider transition-all disabled:opacity-50 border border-indigo-100/50"
              >
                {loadingAi ? 'AI is Thinking...' : <><Icons.Sparkles className="w-4 h-4" /> Enhance with Gemini AI</>}
              </button>
            </div>

            <div className="mt-12 flex gap-4">
              <button onClick={() => setIsApplying(false)} className="flex-1 px-8 py-4 bg-slate-50 text-slate-500 hover:text-slate-700 rounded-2xl font-bold text-sm transition-all">
                Back
              </button>
              <button onClick={submitApplication} className="flex-1 px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold text-sm transition-all shadow-xl shadow-slate-200 active:scale-95">
                Submit Application
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Post Internship Modal */}
      {isPosting && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-xl p-10 shadow-2xl animate-in zoom-in-95">
            <h2 className="text-2xl font-black text-slate-800 mb-8 tracking-tight">Post New Internship Role</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input className="w-full px-5 py-3 border border-slate-200 rounded-2xl text-sm font-medium" placeholder="Role Title" id="post-title" />
                <input className="w-full px-5 py-3 border border-slate-200 rounded-2xl text-sm font-medium" placeholder="Domain" id="post-domain" />
              </div>
              <input className="w-full px-5 py-3 border border-slate-200 rounded-2xl text-sm font-medium" placeholder="Monthly Stipend (e.g., ₹15,000)" id="post-stipend" />
              <textarea className="w-full px-5 py-3 border border-slate-200 rounded-2xl text-sm font-medium" placeholder="Role Description & Requirements" rows={6} id="post-desc" />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase block mb-1">Start Date</label>
                  <input type="date" className="w-full px-5 py-3 border border-slate-200 rounded-2xl text-sm font-medium" id="post-start" />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase block mb-1">End Date</label>
                  <input type="date" className="w-full px-5 py-3 border border-slate-200 rounded-2xl text-sm font-medium" id="post-end" />
                </div>
              </div>
            </div>
            <div className="mt-10 flex gap-4">
              <button onClick={() => setIsPosting(false)} className="flex-1 px-6 py-4 bg-slate-50 text-slate-500 rounded-2xl font-bold">Cancel</button>
              <button onClick={() => {
                const title = (document.getElementById('post-title') as HTMLInputElement).value;
                const domain = (document.getElementById('post-domain') as HTMLInputElement).value;
                const stipend = (document.getElementById('post-stipend') as HTMLInputElement).value;
                const desc = (document.getElementById('post-desc') as HTMLTextAreaElement).value;
                const start = (document.getElementById('post-start') as HTMLInputElement).value;
                const end = (document.getElementById('post-end') as HTMLInputElement).value;

                if (!title || !desc || !stipend) return;

                const newItem = {
                  id: `i${Date.now()}`,
                  title, company: 'JTDS Portal', domain, stipend, startDate: start, endDate: end, description: desc, status: InternshipStatus.ACTIVE, createdAt: new Date().toISOString()
                };
                setInternships([...internships, newItem]);
                setIsPosting(false);
              }} className="flex-1 px-6 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100">Broadcast Role</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
