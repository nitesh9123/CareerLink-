import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', onClick }) => {
  return (
    <div 
      className={`glass-effect rounded-2xl p-4 shadow-sm border border-white/60 ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default GlassCard;