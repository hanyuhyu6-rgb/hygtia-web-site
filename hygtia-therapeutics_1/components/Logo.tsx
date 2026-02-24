
import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <span className="text-3xl font-light tracking-tight text-slate-800">hygtia</span>
      <div className="relative w-6 h-6">
        <div className="absolute inset-0 border-2 border-green-500 rounded-full opacity-50"></div>
        <div className="absolute top-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
      </div>
      <span className="text-[10px] self-end mb-1 text-slate-400 font-medium">therapeutics</span>
    </div>
  );
};

export default Logo;
