import React from 'react';

// Common props for icons
interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export function BadmintonRacketIcon({ size = 24, className = '', ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M12 2C7.58 2 4 5.58 4 10c0 3.2 1.93 5.95 4.71 7.29L12 22l3.29-4.71C18.07 15.95 20 13.2 20 10c0-4.42-3.58-8-8-8z"/>
      <path d="M12 2v15"/>
      <path d="M4 10h16"/>
      <path d="M7 6h10"/>
      <path d="M7 14h10"/>
    </svg>
  );
}

export function SneakerIcon({ size = 24, className = '', ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h4l4-4h6l4 4v4z"/>
      <path d="M6 15v-2"/>
      <path d="M10 15v-4"/>
      <path d="M14 15v-4"/>
      <path d="M22 17l-4-4"/>
    </svg>
  );
}

export function BackpackSVGIcon({ size = 24, className = '', ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M4 10a8 8 0 0 1 16 0v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10z"/>
      <path d="M8 10h8"/>
      <path d="M8 14h8"/>
      <path d="M9 22V4a3 3 0 0 1 6 0v18"/>
    </svg>
  );
}

export function GripTapeIcon({ size = 24, className = '', ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <rect x="4" y="6" width="16" height="12" rx="2"/>
      <path d="M8 6l4 12"/>
      <path d="M12 6l4 12"/>
      <path d="M4 12h16"/>
    </svg>
  );
}

export function ShuttlecockTubeIcon({ size = 24, className = '', ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/>
      <path d="M4 8h16"/>
      <path d="M4 16h16"/>
      <path d="M12 8v8"/>
    </svg>
  );
}

export function StringsIcon({ size = 24, className = '', ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 2v20"/>
      <path d="M2 12h20"/>
      <path d="M5 5l14 14"/>
      <path d="M19 5L5 19"/>
    </svg>
  );
}
