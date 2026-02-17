import React from 'react';
import { ScreenName } from '../types';

interface BottomNavProps {
  currentScreen: ScreenName;
  onNavigate: (screen: ScreenName) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentScreen, onNavigate }) => {
  const navItems: { screen: ScreenName; icon: string; label: string }[] = [
    { screen: 'home', icon: 'home', label: 'Home' },
    { screen: 'search', icon: 'search', label: 'Search' },
    { screen: 'dashboard', icon: 'bookmark', label: 'Saved' }, // Mapping Saved to dashboard for demo
    { screen: 'dashboard', icon: 'person', label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass-effect border-t border-white/40 px-6 py-3 pb-8 flex justify-between items-center z-50 max-w-[430px] mx-auto">
      {navItems.map((item, index) => {
        // Special case: Profile and Saved both go to dashboard, but we only highlight Profile if on dashboard
        // to simplify the mock. Let's make "Saved" highlight only if we added a saved screen, but for now
        // we will treat Profile as the main Dashboard entry.
        const isActive = currentScreen === item.screen && (item.label !== 'Saved' || currentScreen === 'dashboard'); 
        // A bit of a hack for the demo to make sure not all highlight, but for now:
        const isActuallyActive = (currentScreen === item.screen && item.label !== 'Saved') || (currentScreen === 'dashboard' && item.label === 'Profile');

        return (
          <button 
            key={index}
            onClick={() => onNavigate(item.screen)}
            className={`flex flex-col items-center gap-1 transition-colors ${isActuallyActive ? 'text-primary' : 'text-slate-400'}`}
          >
            <span className={`material-symbols-outlined ${isActuallyActive ? 'fill-1' : ''}`}>
              {item.icon}
            </span>
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;