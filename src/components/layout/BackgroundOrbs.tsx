import React from 'react';

export const BackgroundOrbs: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Royal Violet ambient orb top-left */}
      <div 
        className="absolute -top-[10%] -left-[10%] w-[55vw] h-[55vw] max-w-[700px] max-h-[700px] rounded-full opacity-[0.22] blur-[120px] mix-blend-multiply animate-orb-slow"
        style={{
          background: 'radial-gradient(circle, #7C3AED 0%, #C084FC 45%, transparent 70%)'
        }}
      />

      {/* Electric Blue ambient orb top-right */}
      <div 
        className="absolute top-[5%] -right-[10%] w-[60vw] h-[60vw] max-w-[750px] max-h-[750px] rounded-full opacity-[0.18] blur-[130px] mix-blend-multiply animate-orb-slow-reverse"
        style={{
          background: 'radial-gradient(circle, #2563EB 0%, #38BDF8 50%, transparent 70%)'
        }}
      />

      {/* Subtle Sky Blue center-mid orb */}
      <div 
        className="absolute top-[45%] left-[20%] w-[50vw] h-[50vw] max-w-[650px] max-h-[650px] rounded-full opacity-[0.14] blur-[140px] mix-blend-multiply animate-orb-slow"
        style={{
          background: 'radial-gradient(circle, #0EA5E9 0%, #818CF8 50%, transparent 70%)'
        }}
      />

      {/* Violet-Indigo bottom orb */}
      <div 
        className="absolute -bottom-[10%] right-[15%] w-[55vw] h-[55vw] max-w-[700px] max-h-[700px] rounded-full opacity-[0.20] blur-[130px] mix-blend-multiply animate-orb-slow-reverse"
        style={{
          background: 'radial-gradient(circle, #6D28D9 0%, #2563EB 50%, transparent 70%)'
        }}
      />

      {/* Ultra-subtle studio noise/grain overlay for high-craft tactile texture */}
      <div 
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />
    </div>
  );
};
