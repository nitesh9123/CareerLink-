import React from 'react';
import GlassCard from '../components/GlassCard';

interface ResumeBuilderScreenProps {
  onBack: () => void;
  onSave: () => void;
}

const ResumeBuilderScreen: React.FC<ResumeBuilderScreenProps> = ({ onBack, onSave }) => {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light overflow-x-hidden bg-gradient-radial from-primary/5 to-transparent pb-32">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-effect px-6 py-4 pt-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="flex items-center justify-center size-8 rounded-full bg-slate-100 hover:bg-slate-200">
            <span className="material-symbols-outlined text-xl">chevron_left</span>
          </button>
          <h2 className="text-[#0f0d1b] text-lg font-bold">Resume Builder</h2>
        </div>
        <button className="text-primary text-sm font-bold">Preview</button>
      </header>

      {/* Progress */}
      <section className="px-6 pt-6 pb-2">
        <div className="flex justify-between items-end mb-2">
          <div>
            <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider">Profile Strength</h3>
            <p className="text-xl font-bold text-[#0f0d1b]">Advanced</p>
          </div>
          <span className="text-primary font-bold text-sm">75%</span>
        </div>
        <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-primary to-[#7c3aed] w-3/4 rounded-full"></div>
        </div>
      </section>

      {/* Forms */}
      <main className="px-6 mt-6 space-y-6">
        {/* Work Experience */}
        <GlassCard className="shadow-xl shadow-primary/5 bg-white/70">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">work</span>
              <h3 className="text-base font-bold text-[#0f0d1b]">Experience</h3>
            </div>
            <button className="text-primary text-sm font-semibold">+ Add</button>
          </div>
          
          <div className="space-y-4">
            <div className="border-l-2 border-primary/20 pl-4 relative">
              <div className="absolute -left-[5px] top-1 size-2.5 bg-primary rounded-full"></div>
              <h4 className="font-bold text-sm text-[#0f0d1b]">Senior Product Designer</h4>
              <p className="text-xs text-slate-500">TechFlow Inc. • 2021 - Present</p>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">Led design system overhaul and managed a team of 3 junior designers.</p>
            </div>
            <div className="border-l-2 border-slate-200 pl-4 relative">
              <div className="absolute -left-[5px] top-1 size-2.5 bg-slate-300 rounded-full"></div>
              <h4 className="font-bold text-sm text-[#0f0d1b]">UX Designer</h4>
              <p className="text-xs text-slate-500">Creative Agency • 2019 - 2021</p>
            </div>
          </div>
        </GlassCard>

        {/* Education */}
        <GlassCard className="shadow-xl shadow-primary/5 bg-white/70">
           <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">school</span>
              <h3 className="text-base font-bold text-[#0f0d1b]">Education</h3>
            </div>
            <button className="text-primary text-sm font-semibold text-opacity-50 hover:text-opacity-100">Edit</button>
          </div>
          <div className="flex items-center gap-3">
             <div className="size-10 rounded-lg bg-slate-100 flex items-center justify-center">
                <span className="material-symbols-outlined text-slate-400">account_balance</span>
             </div>
             <div>
                <h4 className="font-bold text-sm text-[#0f0d1b]">BFA Interaction Design</h4>
                <p className="text-xs text-slate-500">California College of the Arts</p>
             </div>
          </div>
        </GlassCard>

        {/* Skills */}
        <GlassCard className="shadow-xl shadow-primary/5 bg-white/70">
           <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">verified</span>
              <h3 className="text-base font-bold text-[#0f0d1b]">Skills</h3>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Figma', 'Prototyping', 'User Research', 'HTML/CSS', 'Design Systems'].map(skill => (
                <span key={skill} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-600 shadow-sm">{skill}</span>
            ))}
            <button className="px-3 py-1.5 border border-dashed border-primary/40 text-primary rounded-lg text-xs font-semibold hover:bg-primary/5">+ Add Skill</button>
          </div>
        </GlassCard>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 glass-effect border-t border-slate-200 p-6 z-50 max-w-[430px] mx-auto pb-8">
        <button onClick={onSave} className="w-full bg-primary text-white h-14 rounded-xl font-bold text-lg shadow-lg shadow-primary/30 hover:shadow-primary/40 active:scale-95 transition-all flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">save</span>
          Save Resume
        </button>
      </footer>
    </div>
  );
};

export default ResumeBuilderScreen;