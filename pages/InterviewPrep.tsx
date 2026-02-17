
import React, { useState, useRef, useEffect } from 'react';
import { Icons } from '../constants';
import { geminiService } from '../services/geminiService';
import { useApp } from '../store/AppContext';

export const InterviewPrep: React.FC = () => {
  const { user } = useApp();
  const [isRecording, setIsRecording] = useState(false);
  const [recordedVideo, setRecordedVideo] = useState<string | null>(null);
  const [coachingText, setCoachingText] = useState('');
  const [loadingCoaching, setLoadingCoaching] = useState(false);
  const [selectedRole, setSelectedRole] = useState('Full Stack Developer');
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        setRecordedVideo(URL.createObjectURL(blob));
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      alert("Please allow camera and microphone access to use this feature.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const fetchCoaching = async () => {
    setLoadingCoaching(true);
    const text = await geminiService.getInterviewCoaching(selectedRole, "Technical");
    setCoachingText(text);
    setLoadingCoaching(false);
  };

  useEffect(() => {
    fetchCoaching();
  }, [selectedRole]);

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Interview Mastery</h2>
          <p className="text-slate-500 font-medium">Practice your pitches and get AI-powered insights.</p>
        </div>
        <select 
          className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all"
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value)}
        >
          <option>Full Stack Developer</option>
          <option>UI/UX Designer</option>
          <option>Data Analyst</option>
          <option>Product Manager</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Video Sandbox */}
        <div className="space-y-6">
          <div className="bg-slate-900 rounded-[2.5rem] aspect-video overflow-hidden relative shadow-2xl group border-4 border-white">
            {!recordedVideo && !isRecording && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8 text-center bg-gradient-to-br from-slate-900 to-indigo-900/40">
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4 backdrop-blur-md">
                  <Icons.Plus className="w-8 h-8" />
                </div>
                <p className="font-bold text-xl mb-2">Ready to practice?</p>
                <p className="text-slate-400 text-sm max-w-xs">Start your camera to record a 60-second self-introduction or answer common questions.</p>
              </div>
            )}
            
            <video 
              ref={videoRef} 
              autoPlay 
              muted 
              playsInline 
              className={`w-full h-full object-cover ${isRecording ? 'opacity-100' : 'opacity-0 absolute'}`}
            />

            {recordedVideo && !isRecording && (
              <video 
                src={recordedVideo} 
                controls 
                className="w-full h-full object-cover"
              />
            )}

            {isRecording && (
              <div className="absolute top-6 left-6 flex items-center gap-2 bg-red-600 text-white px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                Recording Live
              </div>
            )}
          </div>

          <div className="flex gap-4">
            {!isRecording ? (
              <button 
                onClick={startCamera}
                className="flex-1 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-xl shadow-indigo-100 transition-all active:scale-95 flex items-center justify-center gap-3"
              >
                <Icons.Trending className="w-5 h-5" />
                {recordedVideo ? 'Record Again' : 'Start Mock Session'}
              </button>
            ) : (
              <button 
                onClick={stopRecording}
                className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-bold transition-all animate-pulse"
              >
                Stop & Save Session
              </button>
            )}
          </div>
        </div>

        {/* AI Coaching Sidebar */}
        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm flex flex-col">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
              <Icons.Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800">AI Career Coach</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Powered by Gemini 3 Pro</p>
            </div>
          </div>

          <div className="flex-1 space-y-6">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Focus Areas for {selectedRole}</h4>
              {loadingCoaching ? (
                <div className="space-y-3">
                  <div className="h-4 bg-slate-200 rounded animate-pulse w-3/4"></div>
                  <div className="h-4 bg-slate-200 rounded animate-pulse w-full"></div>
                  <div className="h-4 bg-slate-200 rounded animate-pulse w-5/6"></div>
                </div>
              ) : (
                <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap font-medium">
                  {coachingText}
                </div>
              )}
            </div>

            <div className="p-6 bg-indigo-600 rounded-3xl text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform"></div>
              <h4 className="font-bold mb-2">Pro Tip:</h4>
              <p className="text-indigo-100 text-xs leading-relaxed">When recording your introduction, maintain eye contact with the camera and speak at a steady pace. Our AI will help you refine your confidence.</p>
            </div>
          </div>

          <button 
            onClick={fetchCoaching}
            className="mt-8 w-full py-3 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-xs font-bold uppercase tracking-widest transition-all"
          >
            Refresh Coaching Advice
          </button>
        </div>
      </div>
    </div>
  );
};
