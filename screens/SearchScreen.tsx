import React, { useState } from 'react';
import { Job } from '../types';
import GlassCard from '../components/GlassCard';

interface SearchScreenProps {
  onBack: () => void;
  onJobClick: (job: Job) => void;
}

const jobs: Job[] = [
  {
    id: '1',
    title: 'Product Designer',
    company: 'Stripe',
    location: 'San Francisco, CA',
    salary: '$165k - $210k',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2ypTVYkNFchofoSqADF6yM9dmCt2LO8Z047nAsn__85-tVfxq1elsj5giM5vyy9h8sJPuFM7vDhIbZj7iRWgiSxS-xJOTPSlVq70Cl_sEAD7SuaLtvn_qSvmcUEa_bYtwbn5aRRLv_uku9puVpeYOH5Upy7qfnyvq6C1qvEPcBOEvqRb0ddqk1giIz3y0H-HJ92gwoahKt-s1iE-xVMScv6B1HEbCvn5GMS5smJvhR2wkD3DLmdH-9E5lxLSJp-PH07Sq8E2nIdEu',
    type: 'Full-time',
    workplace: 'Hybrid',
    tags: []
  },
  {
    id: '2',
    title: 'UX Researcher',
    company: 'Airbnb',
    location: 'Remote',
    salary: '$140k - $175k',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMQlg_QaWVg2FnVtHaN0FY4rxtJ8TIrhAyiVT18CsJqp2TI14SfYLybtN93wgXwVWTLVjjAlCUg3wnYp-nwPRpP3jYqDnfJhTuWdghAvshArs4U4IOKQ86gZEAPqKwbfbEoypcKUmx_F_MHw1Dsy736lQdfKYaqpOnQA2TOkXs8pi-tP2EJTrgE9S-NxXwLMeQfkkgu7v2_60CpwytfYpisnSt2kyUz59ALJ0UVjJDZCGrv6VEWW_8zovNRMs8AkcL7_y5kQMhY1kw',
    type: 'Contract',
    workplace: 'Remote',
    tags: []
  },
  {
    id: '3',
    title: 'Senior Visual Designer',
    company: 'Figma',
    location: 'San Francisco, CA',
    salary: '$180k - $240k',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCjeSlpVQO5eoQrwLXlQ2NHxNRT0vLdkEeeqyIko3In6HZu7zjSpR96lLozj-kiB_Bsl3aky1iwyiKpxmAJn4HQT4_J-JX-EDX_WsZiwAXi9iEWmOp-7Jn3KtoiEF2QX082PvBzNxvL6xwjHIwKCvws4Zvust8idcH-OMMSNGfkXom-tdxJsqjvURRlaTsOG23WxuPmJWqQywizp1aP3p-0xLpIcL2s7smTaBRGYqaHPp8nHpbpz5GELw_4nXXmyCcX3D2qtdx2thAA',
    type: 'Full-time',
    workplace: 'On-site',
    tags: []
  },
  {
    id: '4',
    title: 'Motion Designer',
    company: 'Discord',
    location: 'Hybrid',
    salary: '$130k - $160k',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAD2lowTOBGzPSlvNvG-yF4f50ttsUr91HCC6R0XR7Vk7NbqSS6MpXf7IO0TcPxn9ZFhbWsr-RJhp-Le39kuIxCi6ep6zFAy-CQzHXzQomRT2vKdI37cZXwGEsh93UJ4r-mppu14rTnaWdyoBn-ivIBQHJxlYvjsja9YVyC12iX_wYkTZ5dp0Nb1oCX4BeMcMNvTIAo87s8V98YOAw7f6b062QU4mgUAcLghNsmRE2OIlNjEiD6koOHUVLQJhRZIFcesI0s1WAXqx-w',
    type: 'Full-time',
    workplace: 'Hybrid',
    tags: []
  }
];

const SearchScreen: React.FC<SearchScreenProps> = ({ onBack, onJobClick }) => {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="relative flex h-screen w-full flex-col bg-[#f0f2ff] overflow-hidden">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-[#f0f2ff]/80 backdrop-blur-md px-5 pt-12 pb-4">
        <div className="flex items-center justify-between mb-4">
          <button onClick={onBack} className="flex items-center justify-center size-10 rounded-full bg-white shadow-sm border border-slate-100">
            <span className="material-symbols-outlined text-slate-700">arrow_back_ios_new</span>
          </button>
          <div className="flex gap-2">
            <button className="flex items-center justify-center size-10 rounded-full bg-white shadow-sm border border-slate-100">
              <span className="material-symbols-outlined text-slate-700">search</span>
            </button>
            <button onClick={() => setShowFilters(!showFilters)} className="flex items-center justify-center size-10 rounded-full bg-primary text-white shadow-md">
              <span className="material-symbols-outlined">tune</span>
            </button>
          </div>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Designer Roles</h1>
        <p className="text-slate-500 text-sm mt-1">128 jobs found in San Francisco</p>
      </header>

      {/* Sort Chips */}
      <div className="flex gap-3 px-5 py-3 overflow-x-auto no-scrollbar">
        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary px-4 shadow-sm">
          <p className="text-white text-sm font-medium">Newest</p>
          <span className="material-symbols-outlined text-white text-lg">expand_more</span>
        </button>
        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white border border-slate-200 px-4 shadow-sm">
          <p className="text-slate-700 text-sm font-medium">Salary</p>
          <span className="material-symbols-outlined text-slate-400 text-lg">expand_more</span>
        </button>
        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white border border-slate-200 px-4 shadow-sm">
          <p className="text-slate-700 text-sm font-medium">Remote</p>
        </button>
      </div>

      {/* Job List */}
      <main className="flex-1 overflow-y-auto px-5 pb-32 space-y-4 pt-2">
        {jobs.map((job) => (
          <GlassCard key={job.id} onClick={() => onJobClick(job)} className="group relative overflow-hidden bg-white/70">
            <div className="absolute -right-4 -top-4 size-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors"></div>
            <div className="flex items-start justify-between">
              <div className="flex gap-3">
                <div className="size-12 rounded-xl bg-white shadow-sm flex items-center justify-center p-2 border border-slate-100">
                  <img className="w-full h-full object-contain" src={job.logo} alt={job.company} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base leading-tight">{job.title}</h3>
                  <p className="text-slate-500 text-sm mt-0.5">{job.company} • {job.location}</p>
                </div>
              </div>
              <button className="text-primary">
                <span className="material-symbols-outlined fill-0">bookmark</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-2 my-4">
              <span className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-[11px] font-semibold uppercase tracking-wider">{job.type}</span>
              <span className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold uppercase tracking-wider ${job.workplace === 'Remote' ? 'bg-indigo-100 text-indigo-700' : 'bg-green-100 text-green-700'}`}>{job.workplace}</span>
            </div>
            <div className="flex items-center justify-between mt-1 pt-3 border-t border-slate-100/50">
              <div className="flex flex-col">
                <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">Expected Salary</span>
                <p className="text-primary font-bold text-lg leading-none mt-1">{job.salary}<span className="text-slate-400 font-medium text-xs">/yr</span></p>
              </div>
              <button className="bg-primary text-white font-bold py-2 px-5 rounded-xl shadow-lg shadow-primary/20 text-sm hover:scale-105 transition-transform">Apply</button>
            </div>
          </GlassCard>
        ))}
      </main>

      {/* Filter Bottom Sheet */}
      <div 
        className={`absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 z-40 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] transition-transform duration-300 ease-out transform ${showFilters ? 'translate-y-0' : 'translate-y-[110%]'}`}
      >
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6" onClick={() => setShowFilters(false)}></div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">Filters</h2>
          <button className="text-primary font-semibold text-sm" onClick={() => setShowFilters(false)}>Reset</button>
        </div>
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-3">Employment Type</h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-4 py-2 rounded-full bg-primary text-white text-xs font-bold">Full-time</span>
              <span className="px-4 py-2 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">Contract</span>
              <span className="px-4 py-2 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">Part-time</span>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-3">Experience Level</h3>
            <div className="space-y-2">
              <label className="flex items-center justify-between p-3 rounded-xl border border-slate-100">
                <span className="text-sm text-slate-700">Senior Level (5+ yrs)</span>
                <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary" />
              </label>
              <label className="flex items-center justify-between p-3 rounded-xl border border-slate-100">
                <span className="text-sm text-slate-700">Mid Level (2-5 yrs)</span>
                <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary" />
              </label>
            </div>
          </div>
          <button onClick={() => setShowFilters(false)} className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-xl shadow-primary/30 mt-8">Show Results</button>
        </div>
      </div>
      
      {/* Overlay for sheet */}
      {showFilters && (
        <div className="absolute inset-0 bg-black/20 z-30" onClick={() => setShowFilters(false)}></div>
      )}
    </div>
  );
};

export default SearchScreen;