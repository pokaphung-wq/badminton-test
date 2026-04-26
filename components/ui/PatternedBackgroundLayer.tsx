import React from 'react';

export function PatternedBackgroundLayer() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {/* Base wash — warm off-white in light, deep navy in dark */}
      <div className="absolute inset-0 bg-[#f5f7f6] dark:bg-[#0c1220]"></div>

      {/* Soft green radial glow — top-left, echoing the hero card */}
      <div className="absolute -top-[15%] -left-[15%] w-[65%] h-[65%] rounded-full bg-emerald-200/40 dark:bg-emerald-800/15 blur-[100px]"></div>

      {/* Secondary indigo glow — bottom-right for depth */}
      <div className="absolute -bottom-[10%] -right-[10%] w-[55%] h-[55%] rounded-full bg-indigo-200/25 dark:bg-indigo-800/10 blur-[110px]"></div>

      {/* Faint warm accent — center-right */}
      <div className="absolute top-[40%] right-[-5%] w-[35%] h-[35%] rounded-full bg-amber-100/20 dark:bg-amber-900/5 blur-[80px]"></div>

      {/* Diagonal sporty lines — badminton court vibe */}
      <div 
        className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 14px,
            currentColor 14px,
            currentColor 15px
          )`,
          color: '#64748b'
        }}
      ></div>

      {/* Subtle net/grid crosshatch — very faint */}
      <div 
        className="absolute inset-0 opacity-[0.012] dark:opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(0deg, #64748b 1px, transparent 1px),
            linear-gradient(90deg, #64748b 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px'
        }}
      ></div>

      {/* Soft diagonal light streak */}
      <div 
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]"
        style={{
          background: 'linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.8) 50%, transparent 70%)'
        }}
      ></div>
    </div>
  );
}
