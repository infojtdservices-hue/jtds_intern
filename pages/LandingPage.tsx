
import React from 'react';
import { Icons, FULL_APP_NAME } from '../constants';

interface LandingPageProps {
  onLoginClick: (mode: 'portal' | 'admin') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLoginClick }) => {
  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-200">J</div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight text-slate-800 leading-none">JTDS Portal</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hidden sm:block">Jharkhand State Initiative</span>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-10 text-sm font-bold text-slate-600">
            <a href="#about" className="hover:text-indigo-600 transition-colors">Program</a>
            <a href="#benefits" className="hover:text-indigo-600 transition-colors">Benefits</a>
            <a href="#features" className="hover:text-indigo-600 transition-colors">AI Features</a>
            <a href="#faq" className="hover:text-indigo-600 transition-colors">FAQ</a>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onLoginClick('portal')}
              className="px-8 py-3 bg-slate-900 text-white text-sm font-bold rounded-2xl hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95"
            >
              Sign In
            </button>
            <button
              onClick={() => onLoginClick('admin')}
              className="px-6 py-3 bg-white border border-slate-200 text-slate-700 text-sm font-bold rounded-2xl hover:bg-slate-50 transition-all"
            >
              Admin Login
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-48 pb-32 px-6">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-indigo-50 rounded-full blur-[120px] opacity-60"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-blue-50 rounded-full blur-[100px] opacity-40"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 text-indigo-700 rounded-full text-xs font-black uppercase tracking-[0.15em] mb-8">
              <Icons.Sparkles className="w-4 h-4" /> Revolutionizing Technical Growth
            </div>
            <h1 className="text-6xl lg:text-8xl font-black leading-[1] mb-10 tracking-tight text-slate-900">
              Future of <span className="gradient-text">Work</span> in Jharkhand.
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed mb-12 max-w-xl font-medium">
              Join the official JTDS platform where thousands of students connect with top-tier internships, mentored by industry veterans using cutting-edge AI guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <button 
                onClick={() => onLoginClick('portal')}
                className="px-10 py-5 bg-indigo-600 text-white font-black rounded-3xl hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-100 flex items-center justify-center gap-3 group active:scale-95"
              >
                Access Portal <Icons.Trending className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a href="#about" className="px-10 py-5 bg-white border-2 border-slate-100 text-slate-700 font-black rounded-3xl hover:bg-slate-50 transition-all text-center">
                Learn More
              </a>
            </div>
          </div>
          
          <div className="relative animate-fade-in-up delay-200">
            <div className="bg-white p-5 rounded-[3.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-slate-100 relative group overflow-hidden">
               <div className="rounded-[2.8rem] overflow-hidden bg-slate-900">
                 <img 
                   src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200" 
                   alt="Diverse group of students working" 
                   className="opacity-90 w-full object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-700"
                 />
               </div>
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent pointer-events-none"></div>
               
               {/* Floating Interface elements */}
               <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-100 max-w-xs animate-fade-in-up delay-400">
                  <div className="flex items-center gap-4 mb-4">
                     <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center">
                        <Icons.Attendance className="w-6 h-6" />
                     </div>
                     <p className="font-extrabold text-slate-800">Attendance Tracked</p>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                     <div className="bg-emerald-500 h-full w-[94%]"></div>
                  </div>
                  <p className="text-[10px] font-bold text-slate-400 mt-3 uppercase tracking-widest">Consistency is key</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Roles Section */}
      <section id="benefits" className="py-32 px-6 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 scroll-reveal">
            <h2 className="text-sm font-black text-indigo-600 uppercase tracking-[0.3em] mb-4">Role-Based Ecosystem</h2>
            <p className="text-4xl lg:text-5xl font-black text-slate-900">Built for every stakeholder.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            {/* Candidate */}
            <div className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-sm hover-lift transition-all scroll-reveal">
              <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-8">
                <Icons.Trending className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-4">For Candidates</h3>
              <ul className="space-y-4 text-slate-500 font-medium mb-10">
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center shrink-0 mt-0.5">✓</div>
                  Access to premium internships in Ranchi, Jamshedpur & more.
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center shrink-0 mt-0.5">✓</div>
                  AI-assisted cover letter and resume generation.
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center shrink-0 mt-0.5">✓</div>
                  Real-time interview coaching with video simulation.
                </li>
              </ul>
            </div>

            {/* Mentor */}
            <div className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-sm hover-lift transition-all scroll-reveal delay-100">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-8">
                <Icons.Users className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-4">For Mentors</h3>
              <ul className="space-y-4 text-slate-500 font-medium mb-10">
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0 mt-0.5">✓</div>
                  Automated feedback suggestions for student work.
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0 mt-0.5">✓</div>
                  Effortless attendance and performance management.
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0 mt-0.5">✓</div>
                  Post roles and screen candidates in minutes.
                </li>
              </ul>
            </div>

            {/* Admin */}
            <div className="bg-slate-900 p-12 rounded-[3rem] shadow-2xl hover-lift transition-all scroll-reveal delay-200">
              <div className="w-16 h-16 bg-white/10 text-white rounded-2xl flex items-center justify-center mb-8">
                <Icons.Shield className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black text-white mb-4">For Administrators</h3>
              <ul className="space-y-4 text-slate-400 font-medium mb-10">
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-white/20 text-white rounded-full flex items-center justify-center shrink-0 mt-0.5">✓</div>
                  High-level oversight of all regional training programs.
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-white/20 text-white rounded-full flex items-center justify-center shrink-0 mt-0.5">✓</div>
                  Advanced data analytics and reporting on employment.
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-white/20 text-white rounded-full flex items-center justify-center shrink-0 mt-0.5">✓</div>
                  Full user role and program lifecycle control.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Program Details Section */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
          <div className="flex-1 scroll-reveal">
            <h2 className="text-4xl font-black text-slate-900 mb-8 leading-tight">About Jharkhand Technical Development Services</h2>
            <div className="space-y-6 text-slate-500 font-medium leading-relaxed">
              <p>JTDS is a nodal state agency dedicated to empowering the youth of Jharkhand through high-quality technical education, industry-aligned skill development, and robust employment linkages.</p>
              <p>Our Internship Portal is a first-of-its-kind initiative in the region, bringing digital transparency and automation to the internship lifecycle. We believe that by providing students with hands-on experience today, we are securing Jharkhand's technical dominance tomorrow.</p>
              <div className="pt-6 grid grid-cols-2 gap-8">
                <div>
                  <p className="text-3xl font-black text-indigo-600">24+</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Districts Covered</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-indigo-600">100%</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Digital Tracking</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 scroll-reveal delay-200">
            <div className="relative group">
               <div className="absolute inset-0 bg-indigo-600 rounded-[3rem] rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
               <img 
                 src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=800" 
                 className="relative z-10 rounded-[3rem] shadow-2xl -rotate-3 group-hover:rotate-0 transition-transform duration-500"
                 alt="Professional workshop"
               />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-32 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20 scroll-reveal">
            <h2 className="text-sm font-black text-indigo-600 uppercase tracking-[0.3em] mb-4">Common Questions</h2>
            <p className="text-4xl font-black text-slate-900">FAQ</p>
          </div>
          <div className="space-y-6">
            {[
              { q: "Who can apply for these internships?", a: "Any student enrolled in a technical course in Jharkhand can register as a Candidate. Students from polytechnics, ITIs, and engineering colleges are prioritised." },
              { q: "Is the AI Assistant free to use?", a: "Yes, the Gemini-powered career assistant is fully integrated into the portal for all registered JTDS students to help with cover letters and interview prep." },
              { q: "Are all internships paid?", a: "While stipend amounts vary by role and company, JTDS encourages all partner organizations to provide fair compensation to interns." },
              { q: "How do I get my internship certificate?", a: "Upon successful completion of the internship and submission of all assignments, your mentor will approve the final report, and a JTDS-verified digital certificate will be generated." }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm scroll-reveal">
                <h4 className="text-lg font-black text-slate-800 mb-3">{item.q}</h4>
                <p className="text-slate-500 font-medium leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto bg-indigo-600 rounded-[4rem] p-16 lg:p-24 text-center text-white relative shadow-2xl scroll-reveal">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_0%,transparent_70%)]"></div>
          <h2 className="text-4xl lg:text-6xl font-black mb-8 relative z-10 leading-tight">Ready to launch your <br/> professional career?</h2>
          <p className="text-indigo-100 text-xl mb-12 relative z-10 font-medium max-w-2xl mx-auto">Join the official portal and get verified today. Your future self will thank you.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <button 
              onClick={() => onLoginClick('portal')}
              className="px-12 py-5 bg-white text-indigo-600 font-black rounded-3xl hover:bg-slate-50 transition-all shadow-xl active:scale-95"
            >
              Sign Up Now
            </button>
            <a href="mailto:support@jtds-jharkhand.gov.in" className="px-12 py-5 bg-indigo-500/50 backdrop-blur-md text-white border-2 border-white/20 font-black rounded-3xl hover:bg-indigo-400/50 transition-all">
              Contact JTDS
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-black text-sm">J</div>
              <span className="font-extrabold text-lg text-slate-800">JTDS Portal</span>
            </div>
            <p className="text-slate-400 font-medium max-w-xs mb-8">Official technical development services for the state of Jharkhand. Bridging education and industry.</p>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:text-indigo-600 cursor-pointer transition-colors"><Icons.Globe className="w-5 h-5" /></div>
              <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:text-indigo-600 cursor-pointer transition-colors"><Icons.Users className="w-5 h-5" /></div>
            </div>
          </div>
          <div>
            <h5 className="font-black text-slate-800 mb-6 uppercase text-xs tracking-widest">Portal Links</h5>
            <ul className="space-y-4 text-slate-500 font-medium text-sm">
              <li><a href="#" className="hover:text-indigo-600">Home</a></li>
              <li><a href="#about" className="hover:text-indigo-600">About JTDS</a></li>
              <li><a href="#features" className="hover:text-indigo-600">AI Coaching</a></li>
              <li><a href="#benefits" className="hover:text-indigo-600">Roles</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-black text-slate-800 mb-6 uppercase text-xs tracking-widest">Contact</h5>
            <p className="text-slate-500 font-medium text-sm mb-4">Jharkhand Technical Development Services Office, Ranchi</p>
            <p className="text-slate-500 font-medium text-sm">support@jtds-jharkhand.gov.in</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-10 border-t border-slate-50 text-center">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">© 2024 Jharkhand Technical Development Services. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
