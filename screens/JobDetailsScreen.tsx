import React from 'react';
import { Job } from '../types';

interface JobDetailsScreenProps {
  job: Job | null;
  onBack: () => void;
  onApply: () => void;
}

const JobDetailsScreen: React.FC<JobDetailsScreenProps> = ({ job, onBack, onApply }) => {
  if (!job) return null;

  return (
    <div className="bg-background-light min-h-screen pb-32">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 glass-effect px-4 py-3 pt-12 flex items-center justify-between">
        <button onClick={onBack} className="flex items-center justify-center p-2 rounded-full hover:bg-primary/10 transition-colors">
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </button>
        <div className="flex gap-2">
          <button className="flex items-center justify-center p-2 rounded-full hover:bg-primary/10 transition-colors">
            <span className="material-symbols-outlined">share</span>
          </button>
          <button className="flex items-center justify-center p-2 rounded-full hover:bg-primary/10 transition-colors text-red-500">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>favorite</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 pt-6 pb-4 flex flex-col items-center">
        <div className="w-24 h-24 rounded-2xl bg-white shadow-xl flex items-center justify-center mb-6 overflow-hidden border border-slate-100 p-4">
          <img src={job.logo} alt={job.company} className="w-full h-full object-contain" />
        </div>
        <h1 className="text-2xl font-bold text-center mb-1 leading-tight">{job.title}</h1>
        <div className="flex items-center gap-1 mb-2 text-primary font-semibold">
          <span>{job.company}</span>
          <span className="material-symbols-outlined text-sm">verified</span>
        </div>
        <p className="text-slate-500 text-sm mb-6 flex items-center gap-1">
          <span className="material-symbols-outlined text-xs">location_on</span> {job.location}
        </p>

        {/* Metadata Chips */}
        <div className="flex flex-wrap justify-center gap-2">
          <div className="px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">{job.type}</div>
          <div className="px-4 py-2 rounded-full bg-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider">Senior Level</div>
          <div className="px-4 py-2 rounded-full bg-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider">{job.salary.split(' ')[0]}</div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="px-6 space-y-8 mt-4">
        {/* Job Description */}
        <section>
          <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-primary rounded-full"></span>
            Job Description
          </h2>
          <div className="text-slate-600 leading-relaxed text-sm">
            <p className="mb-3">We are looking for a visionary Senior Product Designer to join our team and help shape the future of our digital products. You will work closely with engineering and product management to deliver high-quality designs that delight millions of users.</p>
            <p>In this role, you will be responsible for leading the design lifecycle from research to high-fidelity prototyping and hand-off. You'll join a fast-paced environment where innovation is celebrated.</p>
          </div>
          <button className="mt-3 text-primary font-semibold text-sm">Read more</button>
        </section>

        {/* Requirements Card */}
        <section className="p-5 rounded-2xl glass-effect shadow-sm border border-slate-200">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-primary rounded-full"></span>
            Requirements
          </h2>
          <ul className="space-y-4">
            <li className="flex gap-3 items-start">
              <span className="material-symbols-outlined text-primary mt-0.5">check_circle</span>
              <span className="text-sm text-slate-700">5+ years of experience in product design for web and mobile platforms.</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="material-symbols-outlined text-primary mt-0.5">check_circle</span>
              <span className="text-sm text-slate-700">Proficiency in Figma, Prototyping, and Design Systems.</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="material-symbols-outlined text-primary mt-0.5">check_circle</span>
              <span className="text-sm text-slate-700">Strong portfolio showcasing end-to-end design process and business impact.</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="material-symbols-outlined text-primary mt-0.5">check_circle</span>
              <span className="text-sm text-slate-700">Experience working in an Agile/Scrum environment.</span>
            </li>
          </ul>
        </section>

        {/* Benefits */}
        <section>
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-primary rounded-full"></span>
            Benefits & Perks
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white">
              <span className="material-symbols-outlined text-primary">health_and_safety</span>
              <span className="text-xs font-medium">Full Health</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white">
              <span className="material-symbols-outlined text-primary">flight_takeoff</span>
              <span className="text-xs font-medium">Unlimited PTO</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white">
              <span className="material-symbols-outlined text-primary">savings</span>
              <span className="text-xs font-medium">401k Match</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white">
              <span className="material-symbols-outlined text-primary">laptop_mac</span>
              <span className="text-xs font-medium">Work Stipend</span>
            </div>
          </div>
        </section>

        {/* Location Preview */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <span className="w-1.5 h-6 bg-primary rounded-full"></span>
              Location
            </h2>
            <span className="text-primary text-xs font-semibold">View map</span>
          </div>
          <div className="w-full h-32 rounded-xl bg-slate-200 overflow-hidden relative">
            <div className="absolute inset-0 bg-cover bg-center opacity-80" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAadLpIkGf1gU0McbBWyBNAIN7eiSPx9Kv5ub9t-Sv4rP6iD1eqi_8m-F8SLx_c4idCjd4JechDADlxHFUihrQmY_TtKlgQ7mO64FuYWp9YZIHfSx8SFaIUAM3g_PzMa2rob-fRo1ZYi4jaYfNWgi_Lcptjv_hKAtFP0i7jeWlDpQ0cj5kRuGDLBtyMrgH9oR5Bd7NGsOKmpvw4WwLmrmIsRlEJBFLrM2crNWUBpBYwk4kXrSukX3dYbkAJuCAVEWGqPTM6NhMFgVC3')" }}></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="size-8 rounded-full bg-primary flex items-center justify-center text-white ring-8 ring-primary/20 animate-pulse">
                <span className="material-symbols-outlined text-sm">location_on</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Fixed Bottom Bar */}
      <footer className="fixed bottom-0 left-0 right-0 glass-effect border-t border-slate-200 p-6 z-50 max-w-[430px] mx-auto pb-8">
        <button onClick={onApply} className="w-full bg-primary text-white h-14 rounded-xl font-bold text-lg shadow-lg shadow-primary/30 hover:shadow-primary/40 active:scale-95 transition-all">
          Apply Now
        </button>
      </footer>
    </div>
  );
};

export default JobDetailsScreen;