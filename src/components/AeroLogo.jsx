import React from 'react';

const AeroLogo = ({ size = 40, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Cloud body */}
    <ellipse cx="26" cy="30" rx="14" ry="9" fill="white" fillOpacity="0.95" />
    <circle cx="20" cy="27" r="7" fill="white" fillOpacity="0.95" />
    <circle cx="30" cy="25" r="9" fill="white" fillOpacity="0.95" />

    {/* Compass rose inside cloud */}
    <circle cx="26" cy="27" r="5.5" fill="rgba(14,165,233,0.85)" />
    {/* N arrow */}
    <polygon points="26,22.5 24.7,25.5 26,24.8 27.3,25.5" fill="white" />
    {/* S arrow */}
    <polygon points="26,31.5 24.7,28.5 26,29.2 27.3,28.5" fill="rgba(255,255,255,0.5)" />
    {/* E arrow */}
    <polygon points="30,27 27,25.7 27.7,27 27,28.3" fill="rgba(255,255,255,0.5)" />
    {/* W arrow */}
    <polygon points="22,27 25,25.7 24.3,27 25,28.3" fill="rgba(255,255,255,0.5)" />
    {/* Center dot */}
    <circle cx="26" cy="27" r="1.2" fill="white" />

    {/* Wind lines */}
    <line x1="6" y1="20" x2="14" y2="20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7"/>
    <line x1="4" y1="24" x2="10" y2="24" stroke="white" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.5"/>
    <line x1="7" y1="28" x2="12" y2="28" stroke="white" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.3"/>
  </svg>
);

export default AeroLogo;
