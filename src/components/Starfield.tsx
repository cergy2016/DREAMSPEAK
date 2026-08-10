import React from 'react';

export const Starfield: React.FC = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Subtle warm gold ambient glows */}
      <div className="absolute top-[-5%] right-[-5%] w-[450px] h-[450px] rounded-full bg-[#C5A059]/10 blur-[120px]" />
      <div className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] rounded-full bg-[#1A1A1A]/5 blur-[100px]" />
      
      {/* Editorial fine column grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{
          backgroundImage: `linear-gradient(to right, #1A1A1A 1px, transparent 1px), linear-gradient(to bottom, #1A1A1A 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
    </div>
  );
};
