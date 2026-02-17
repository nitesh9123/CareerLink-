import React, { useState } from 'react';
import { ScreenName, Job } from './types';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import JobDetailsScreen from './screens/JobDetailsScreen';
import DashboardScreen from './screens/DashboardScreen';
import ChatScreen from './screens/ChatScreen';
import ResumeBuilderScreen from './screens/ResumeBuilderScreen';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenName>('login');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const navigateTo = (screen: ScreenName) => {
    setCurrentScreen(screen);
    window.scrollTo(0, 0);
  };

  const handleJobClick = (job: Job) => {
    setSelectedJob(job);
    navigateTo('details');
  };

  // Screens where bottom nav is visible
  const showBottomNav = ['home', 'search', 'dashboard'].includes(currentScreen);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return <LoginScreen onLogin={() => navigateTo('home')} />;
      case 'home':
        return <HomeScreen onSearchClick={() => navigateTo('search')} onJobClick={handleJobClick} />;
      case 'search':
        return <SearchScreen onBack={() => navigateTo('home')} onJobClick={handleJobClick} />;
      case 'details':
        return (
          <JobDetailsScreen 
            job={selectedJob} 
            onBack={() => navigateTo('search')} 
            onApply={() => navigateTo('dashboard')} 
          />
        );
      case 'dashboard':
        return <DashboardScreen onResumeClick={() => navigateTo('resume')} onMessageClick={() => navigateTo('chat')} />;
      case 'chat':
        return <ChatScreen onBack={() => navigateTo('dashboard')} />;
      case 'resume':
        return <ResumeBuilderScreen onBack={() => navigateTo('dashboard')} onSave={() => navigateTo('dashboard')} />;
      default:
        return <LoginScreen onLogin={() => navigateTo('home')} />;
    }
  };

  return (
    <div className="min-h-screen bg-background-light flex flex-col font-display text-slate-900 relative">
      {/* Dynamic Screen Content */}
      <div className={`flex-1 ${showBottomNav ? 'pb-20' : ''}`}>
        {renderScreen()}
      </div>

      {/* Navigation */}
      {showBottomNav && (
        <BottomNav currentScreen={currentScreen} onNavigate={navigateTo} />
      )}
      
      {/* iOS Home Indicator Simulation */}
      <div className="fixed bottom-0 left-0 right-0 h-4 bg-transparent z-[100] pointer-events-none flex justify-center items-end pb-1.5">
         <div className="w-32 h-1 bg-slate-400/50 rounded-full"></div>
      </div>
    </div>
  );
};

export default App;