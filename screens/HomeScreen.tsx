import React from 'react';
import { Job } from '../types';
import GlassCard from '../components/GlassCard';

interface HomeScreenProps {
  onSearchClick: () => void;
  onJobClick: (job: Job) => void;
}

const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior UI Designer',
    company: 'Glassdoor',
    location: 'Remote',
    salary: '$120k - $150k',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDoHqeeXjdsIX0OKsuDFEUetlhduR9CU53jf0dyzyzGUfa3G4P1gQUN3Hiqbcim7usSORG-hAFIwBUzLFXaDOkrQZf93HP1fv74PeuFSKsTDk_dfMZCwIyI77NCacRwcDFexuWIO3YJY80ujvPiVC7ngsOm9seemPrqiLkku1KqCcgXTA4gAokL01NWklRgcfkihxIUufWnTqUsnL-5cFsWXIsiTkVDG3t2A0tWpwtLLlqGIzvL0_lnGiIMxr_tqWIkvem8d1U7_cmJ',
    type: 'Full-time',
    workplace: 'Remote',
    tags: ['New'],
    description: 'We are looking for a Senior UI Designer...'
  },
  {
    id: '2',
    title: 'Product Manager',
    company: 'Stripe',
    location: 'New York',
    salary: '$140k - $170k',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRJyXeO8kFMs_HSM-olNo5CaDJPg6XNyRQGZQ5SfcjsGu9UdTsjYwEb353Bs4MQ7qHKYWUQ5Cufw4uPBaElO2n350Q03QH1GyRDIbmwjz9SILLImSaThZjO_7-zCIMjJ_TwbcQGxDa1UY-cqVC13qulMo5-Ldi1CHr16J_qdn6-tR9StJbJBmkjFWDZ8p4CHdLscLKof5p-MFxAhrqpMphKHXA_IX1ihfMZNlbxaMp5dXIKYOZkvWzm5LCzUC2UYFQ6KBGymgBTx5O',
    type: 'Full-time',
    workplace: 'Hybrid',
    tags: ['Hybrid'],
    description: 'Stripe is looking for a PM...'
  }
];

const HomeScreen: React.FC<HomeScreenProps> = ({ onSearchClick, onJobClick }) => {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light overflow-x-hidden">
      {/* Background decoration */}
      <div className="fixed top-0 right-0 w-[80%] h-[50%] bg-gradient-radial from-primary/10 to-transparent pointer-events-none"></div>

      {/* Top App Bar */}
      <header className="flex items-center justify-between px-6 py-4 pt-12">
        <div className="flex items-center gap-2">
          <div className="bg-primary flex size-9 items-center justify-center rounded-lg text-white shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-[20px]">work</span>
          </div>
          <h2 className="text-[#0f0d1b] text-xl font-bold leading-tight tracking-tight">CareerLink</h2>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-primary text-sm font-semibold">Login</button>
          <button className="bg-primary text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-md shadow-primary/10">Sign Up</button>
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 pt-6 pb-4">
        <h1 className="text-[#0f0d1b] text-[34px] font-bold leading-[1.1] tracking-tight mb-2">Find your dream job today.</h1>
        <p className="text-slate-500 text-base font-normal">Discover over 10k+ open positions in tech and design.</p>
      </section>

      {/* Search Input Area */}
      <div className="px-6 py-4">
        <GlassCard className="flex flex-col gap-3">
          <div className="flex items-center gap-3 bg-white/50 rounded-xl px-4 py-3 border border-white/40">
            <span className="material-symbols-outlined text-primary/70 text-lg">search</span>
            <input className="bg-transparent border-none focus:ring-0 p-0 text-sm w-full placeholder:text-slate-400 outline-none text-slate-700" placeholder="Job title or keyword" type="text"/>
          </div>
          <div className="flex items-center gap-3 bg-white/50 rounded-xl px-4 py-3 border border-white/40">
            <span className="material-symbols-outlined text-primary/70 text-lg">location_on</span>
            <input className="bg-transparent border-none focus:ring-0 p-0 text-sm w-full placeholder:text-slate-400 outline-none text-slate-700" placeholder="City or remote" type="text"/>
          </div>
          <button onClick={onSearchClick} className="bg-primary text-white w-full py-3.5 rounded-xl font-bold text-base shadow-lg shadow-primary/30 active:scale-[0.98] transition-transform">
             Search Jobs
          </button>
        </GlassCard>
      </div>

      {/* Featured Jobs */}
      <div className="mt-6">
        <div className="flex items-center justify-between px-6 mb-4">
          <h2 className="text-[#0f0d1b] text-lg font-bold">Featured Jobs</h2>
          <button onClick={onSearchClick} className="text-primary text-xs font-bold uppercase tracking-wider">See All</button>
        </div>
        <div className="flex overflow-x-auto snap-x snap-mandatory px-6 gap-4 pb-6 no-scrollbar">
          {mockJobs.map((job) => (
            <div key={job.id} onClick={() => onJobClick(job)} className="snap-center shrink-0 w-[280px] glass-effect rounded-2xl p-5 shadow-lg border border-white/60 active:scale-95 transition-transform duration-200">
              <div className="flex justify-between items-start mb-4">
                <div className="size-12 rounded-xl bg-white flex items-center justify-center shadow-sm overflow-hidden p-2">
                  <img className="w-full h-full object-contain" src={job.logo} alt={job.company} />
                </div>
                {job.tags.includes('New') ? (
                   <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-1 rounded uppercase">New</span>
                ) : (
                   <span className="bg-green-100 text-green-600 text-[10px] font-bold px-2 py-1 rounded uppercase">Hybrid</span>
                )}
              </div>
              <div>
                <h3 className="text-[#0f0d1b] text-lg font-bold leading-tight">{job.title}</h3>
                <p className="text-slate-500 text-sm font-medium mt-1">{job.company} • {job.location}</p>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-primary font-bold">{job.salary}</p>
                <button className="bg-primary/10 text-primary text-sm font-bold px-4 py-2 rounded-lg">Apply</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Companies */}
      <div className="mt-2 mb-24">
        <div className="px-6 mb-4">
          <h2 className="text-[#0f0d1b] text-lg font-bold">Popular Companies</h2>
        </div>
        <div className="flex overflow-x-auto px-6 gap-3 pb-4 no-scrollbar">
            {['TechCorp', 'Innovate', 'GlobalSoft'].map((company, i) => (
                <div key={i} className="glass-effect flex items-center gap-3 p-3 pr-5 rounded-xl border border-white/60 shrink-0">
                    <div className="size-10 bg-white rounded-lg flex items-center justify-center p-1.5">
                         <img className="w-full h-full object-contain" src={i===0 ? "https://lh3.googleusercontent.com/aida-public/AB6AXuDTytd21ppCaNrn0uvjuvXOOvJL-vIl6fXRkmfXwNlHr1e7mOzbVty6OyqXbAWxZvPTgU90ZYA2rv_TT_I32vRp6Z_zWahCrhTP7fMioeu5Vh-wOwZCoDQgKDoCEXWJE9b6AOCrG2zvRzbuoTLmARH3UtxxevP_aUfy13NEBXzcQ_AQfc02WgNw1hkRWGBBeq-BhB7ibMRMVFtWsvdF7d20-dBk0ngjlLsnJe7-iaQ6cmNVzfy-DDquqqRf3ebiMUYIL8E1X7fQ3hi7" : i===1 ? "https://lh3.googleusercontent.com/aida-public/AB6AXuBJpUiPyW6Vg9gmu3YIDA-72a08Rf4TOxuPHj9NX1QAQhiCrjV7Ix17SDizKcNjAEXogxo9a9o9RbQlVNZS73i_WzB-88lQU7yP77in0IOYbxF0zTLCh_ga9weFQ0aqSv_fJ3bBA6Lk913eQuKlxApiAFEDAtOQb6dOyu5ylpJqfNoKTyF4W3leoe3gE-XCs9MJvJJKIWnrof4ficbuepMZGbtxFBt0LvX6hnjucwjlkb-KwlgWlIPReUY2B5EsemdWNXOoBXmnGkh-" : "https://lh3.googleusercontent.com/aida-public/AB6AXuB5T3Js9VcQH56Lv3zLrhNDZgFxqI59yjz3j_O3W4EGcTb75pnGe1SgS56zjC6dzs1ahzZpVOXzAz_vx9BmovR9VzkpjbsV31DQtxfFTVl0gVcvUAQJA5MSQIZixs-UlEELXi9d7Z-nVXNajv2H8OcTv8aS3lWanUNkgXB273L-stJDOwB6DtROxNXeBthC2xV07eC5fKiSgrYE6RUuV5latCm8ZwHCRhkX4pJkLCfErxoyfFXB0waAwLVggRbFwcP1vzAYpZag0OQf"} alt={company} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-800">{company}</p>
                        <p className="text-[10px] text-slate-400">{10 + i * 15} open roles</p>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;