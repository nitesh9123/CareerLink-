import React from 'react';
import GlassCard from '../components/GlassCard';

interface DashboardScreenProps {
  onResumeClick: () => void;
  onMessageClick: () => void;
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({ onResumeClick, onMessageClick }) => {
  return (
    <div className="min-h-screen bg-background-light relative overflow-hidden pb-24">
      {/* Background Mesh */}
      <div className="absolute inset-0 z-0 bg-gradient-radial from-primary/5 to-transparent"></div>
      
      {/* Top App Bar */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-6 pt-12 pb-4 bg-background-light/80 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-2xl">grid_view</span>
          <h1 className="text-xl font-bold tracking-tight">Dashboard</h1>
        </div>
        <div className="relative">
          <button className="flex items-center justify-center size-10 rounded-full bg-white shadow-sm border border-primary/10">
            <span className="material-symbols-outlined text-[#524c9a]">notifications</span>
          </button>
          <span className="absolute top-0 right-0 size-2.5 bg-red-500 border-2 border-white rounded-full"></span>
        </div>
      </header>

      <main className="relative z-10 px-6 space-y-6">
        {/* Profile Header */}
        <section className="flex flex-col items-center py-4">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-tr from-primary to-purple-500 rounded-full blur opacity-20"></div>
            <div className="relative size-28 rounded-full border-4 border-white shadow-xl bg-center bg-cover" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDJuWDNisHEld1R2Hd1icJr1IOBGGRRJ4VzHUUbgoctPme7s8Io2lArRU5hXB3eGyjpiV-rsjrevJsRvz1F4KPEvElzOOXgTj5NeJVW0iLv_9eEimqCjoAyV-J62bYR1mYeCgoJ57Xr_9rpVfafi42pBcBfj-kZhOEE6WJy2xe8vEplKmBiu-nDQuZU0uic3X7td9DI_KuMaXWeSrJlIit9Vdt-L_vnHOroFa92BuHV4lceENzLqPFN7lx-rcfcCbOXZ_1wrSVEP8YQ')" }}></div>
            <button className="absolute bottom-1 right-1 size-8 bg-primary text-white rounded-full flex items-center justify-center border-2 border-white shadow-lg">
              <span className="material-symbols-outlined text-sm">edit</span>
            </button>
          </div>
          <div className="mt-4 text-center">
            <h2 className="text-2xl font-bold text-[#0f0d1b]">Jordan Sterling</h2>
            <p className="text-[#524c9a] font-medium flex items-center justify-center gap-1">
              <span className="material-symbols-outlined text-sm">work</span> Senior Product Designer
            </p>
            <p className="text-[#524c9a]/60 text-sm mt-1 flex items-center justify-center gap-1">
              <span className="material-symbols-outlined text-sm">location_on</span> New York, NY
            </p>
          </div>
        </section>

        {/* Resume Card */}
        <section>
          <GlassCard className="flex items-center gap-4 bg-white/60">
            <div className="size-14 rounded-xl bg-primary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-3xl">description</span>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-[#0f0d1b]">Professional Resume</h3>
              <p className="text-xs text-[#524c9a] mt-0.5">Updated 2 days ago</p>
            </div>
            <button onClick={onResumeClick} className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-md shadow-primary/20 flex items-center gap-1 active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-base">upload</span>
              Update
            </button>
          </GlassCard>
        </section>

        {/* Action Tabs */}
        <div className="bg-primary/5 p-1 rounded-xl flex items-center justify-between">
          <button className="flex-1 py-2 text-sm font-bold rounded-lg bg-white text-primary shadow-sm">Applied</button>
          <button className="flex-1 py-2 text-sm font-medium text-[#524c9a]">Saved</button>
          <button className="flex-1 py-2 text-sm font-medium text-[#524c9a]">Profile</button>
        </div>

        {/* Recent Activity */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-[#0f0d1b]">Recent Activity</h3>
            <button className="text-primary text-xs font-bold uppercase tracking-wider">Clear All</button>
          </div>
          <div className="space-y-3">
            <div onClick={onMessageClick} className="bg-white rounded-xl p-4 flex gap-4 border border-primary/5 shadow-sm active:bg-slate-50">
              <div className="size-10 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-green-600">check_circle</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <p className="text-sm font-bold text-[#0f0d1b]">Application Viewed</p>
                  <span className="text-[10px] text-[#524c9a]/50">12m ago</span>
                </div>
                <p className="text-xs text-[#524c9a] mt-1">Design Studio X reviewed your application for Lead UX.</p>
              </div>
              <div className="size-2 bg-green-500 rounded-full mt-1.5 shrink-0"></div>
            </div>

            <div className="bg-white rounded-xl p-4 flex gap-4 border border-primary/5 shadow-sm">
              <div className="size-10 rounded-lg bg-primary/5 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-primary">calendar_month</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <p className="text-sm font-bold text-[#0f0d1b]">Interview Scheduled</p>
                  <span className="text-[10px] text-[#524c9a]/50">2h ago</span>
                </div>
                <p className="text-xs text-[#524c9a] mt-1">Confirmed: Interview with TechFlow Inc. for Friday at 10 AM.</p>
              </div>
              <div className="size-2 bg-primary rounded-full mt-1.5 shrink-0"></div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-primary to-blue-700 p-5 rounded-2xl text-white shadow-lg shadow-primary/20">
            <p className="text-xs opacity-80 font-medium">Applied Jobs</p>
            <p className="text-3xl font-bold mt-1">12</p>
            <div className="mt-4 flex items-center gap-1 text-[10px] bg-white/20 w-fit px-2 py-1 rounded-full">
              <span className="material-symbols-outlined text-xs">trending_up</span> +3 this week
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-sm">
            <p className="text-xs text-[#524c9a] font-medium">Saved Jobs</p>
            <p className="text-3xl font-bold mt-1 text-[#0f0d1b]">24</p>
            <div className="mt-4 flex items-center gap-1 text-[10px] text-primary bg-primary/5 w-fit px-2 py-1 rounded-full">
              <span className="material-symbols-outlined text-xs">bookmark</span> 5 expiring soon
            </div>
          </div>
        </section>
      </main>

      {/* Floating Action Button */}
      <div className="fixed bottom-24 right-6">
        <button className="size-14 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/40 hover:scale-110 transition-transform">
          <span className="material-symbols-outlined text-3xl">add</span>
        </button>
      </div>
    </div>
  );
};

export default DashboardScreen;