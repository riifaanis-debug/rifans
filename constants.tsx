
import React from 'react';

export const COLORS = {
  primary: '#8B734B', // Gold/Bronze from logo
  secondary: '#1A237E', // Navy Blue from stamp
  background: '#F8F9FA',
  text: '#333333'
};

export const Logo = () => (
  <div className="flex items-center gap-2">
    <div className="border-2 border-[#8B734B] p-1 flex items-center justify-center">
      <div className="bg-[#8B734B] text-white font-bold text-xl px-2 py-1 leading-none">RF</div>
    </div>
    <div className="flex flex-col leading-none">
      <span className="text-[#8B734B] font-bold text-2xl tracking-tight">RIFANIS</span>
      <span className="text-gray-700 font-semibold text-lg">FINANCIAL</span>
    </div>
  </div>
);

export const StampIcon = () => (
  <div className="relative w-40 h-40 opacity-90 rotate-[-5deg]">
    <svg viewBox="0 0 200 200" className="w-full h-full text-blue-800">
      <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" />
      <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="4" />
      <path id="curve" fill="none" d="M 40,100 A 60,60 0 1,1 160,100" />
      <text className="text-[12px] font-bold fill-current">
        <textPath href="#curve" startOffset="50%" textAnchor="middle">
          ريفانس المالية - Rifans Finance
        </textPath>
      </text>
      <circle cx="100" cy="100" r="30" fill="none" stroke="currentColor" strokeWidth="2" />
      <text x="100" y="95" textAnchor="middle" className="text-[16px] font-bold fill-current">RF</text>
      <text x="100" y="115" textAnchor="middle" className="text-[8px] fill-current">حلول مالية مبتكرة</text>
      <text x="100" y="125" textAnchor="middle" className="text-[6px] fill-current">CR: 7038821125</text>
      <path d="M 20,100 L 40,100 M 160,100 L 180,100" stroke="currentColor" strokeWidth="2" />
      <polygon points="100,25 105,40 95,40" fill="currentColor" />
      <polygon points="100,175 105,160 95,160" fill="currentColor" />
    </svg>
  </div>
);
