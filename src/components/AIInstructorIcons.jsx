import React from 'react'

// AI Yoga Instructor - Unni
export const UniAvatar = ({ className = "w-24 h-24" }) => (
  <div className={`${className} relative`}>
    <svg viewBox="0 0 100 100" className="w-full h-full">
      {/* Background circle */}
      <circle cx="50" cy="50" r="48" fill="url(#uniGradient)" stroke="#fff" strokeWidth="2"/>
      
      {/* Face */}
      <circle cx="50" cy="50" r="40" fill="#fef3c7" opacity="0.9"/>
      
      {/* Hair */}
      <path d="M15 40 Q20 15 50 15 Q80 15 85 40 Q85 35 80 35 Q70 25 50 25 Q30 25 20 35 Q15 35 15 40" fill="#8B4513" opacity="0.8"/>
      
      {/* Eyes */}
      <circle cx="40" cy="42" r="3" fill="#2D3748"/>
      <circle cx="60" cy="42" r="3" fill="#2D3748"/>
      <circle cx="41" cy="41" r="1" fill="#fff"/>
      <circle cx="61" cy="41" r="1" fill="#fff"/>
      
      {/* Nose */}
      <ellipse cx="50" cy="50" rx="1.5" ry="2" fill="#DDD6FE" opacity="0.6"/>
      
      {/* Mouth - peaceful smile */}
      <path d="M45 55 Q50 60 55 55" stroke="#8B4513" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      
      {/* Meditation mark (third eye) */}
      <circle cx="50" cy="35" r="2" fill="#9F7AEA" opacity="0.7"/>
      
      {/* AI Circuit pattern */}
      <g opacity="0.3" stroke="#6B46C1" strokeWidth="0.5" fill="none">
        <circle cx="25" cy="30" r="2"/>
        <circle cx="75" cy="30" r="2"/>
        <line x1="27" y1="30" x2="35" y2="35"/>
        <line x1="73" y1="30" x2="65" y2="35"/>
        <circle cx="35" cy="35" r="1"/>
        <circle cx="65" cy="35" r="1"/>
      </g>
      
      {/* Gradient definitions */}
      <defs>
        <linearGradient id="uniGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A78BFA"/>
          <stop offset="100%" stopColor="#EC4899"/>
        </linearGradient>
      </defs>
    </svg>
  </div>
)

// AI Meditation Instructor - Nobi
export const NobiAvatar = ({ className = "w-24 h-24" }) => (
  <div className={`${className} relative`}>
    <svg viewBox="0 0 100 100" className="w-full h-full">
      {/* Background circle */}
      <circle cx="50" cy="50" r="48" fill="url(#nobiGradient)" stroke="#fff" strokeWidth="2"/>
      
      {/* Face */}
      <circle cx="50" cy="50" r="40" fill="#fef3c7" opacity="0.9"/>
      
      {/* Hair - more flowing */}
      <path d="M10 45 Q15 10 50 10 Q85 10 90 45 Q85 30 75 25 Q65 20 50 20 Q35 20 25 25 Q15 30 10 45" fill="#2D3748" opacity="0.8"/>
      
      {/* Eyes - closed/peaceful */}
      <path d="M35 42 Q40 40 45 42" stroke="#2D3748" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M55 42 Q60 40 65 42" stroke="#2D3748" strokeWidth="2" fill="none" strokeLinecap="round"/>
      
      {/* Nose */}
      <ellipse cx="50" cy="50" rx="1.5" ry="2" fill="#D6F5D6" opacity="0.6"/>
      
      {/* Mouth - serene smile */}
      <path d="M44 56 Q50 62 56 56" stroke="#2D3748" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      
      {/* Chakra symbol on forehead */}
      <g transform="translate(50,33)">
        <circle cx="0" cy="0" r="3" fill="none" stroke="#10B981" strokeWidth="1" opacity="0.8"/>
        <circle cx="0" cy="0" r="1.5" fill="#10B981" opacity="0.6"/>
        <path d="M-2,-1 L2,1 M2,-1 L-2,1" stroke="#10B981" strokeWidth="0.5"/>
      </g>
      
      {/* Lotus petals around */}
      <g opacity="0.4" fill="#10B981">
        <ellipse cx="30" cy="25" rx="3" ry="8" transform="rotate(-30 30 25)"/>
        <ellipse cx="70" cy="25" rx="3" ry="8" transform="rotate(30 70 25)"/>
        <ellipse cx="20" cy="50" rx="3" ry="8" transform="rotate(-60 20 50)"/>
        <ellipse cx="80" cy="50" rx="3" ry="8" transform="rotate(60 80 50)"/>
      </g>
      
      {/* Gradient definitions */}
      <defs>
        <linearGradient id="nobiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981"/>
          <stop offset="100%" stopColor="#06B6D4"/>
        </linearGradient>
      </defs>
    </svg>
  </div>
)

// Generic AI Robot Icon for other features
export const AIRobotIcon = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 24 24" className={`${className} text-current`} fill="none">
    <rect x="8" y="4" width="8" height="12" rx="2" fill="currentColor" opacity="0.8"/>
    <circle cx="10" cy="8" r="1" fill="white"/>
    <circle cx="14" cy="8" r="1" fill="white"/>
    <rect x="11" y="10" width="2" height="1" fill="white" opacity="0.7"/>
    <rect x="10" y="12" width="4" height="1" rx="0.5" fill="white" opacity="0.5"/>
    <rect x="6" y="6" width="2" height="4" rx="1" fill="currentColor" opacity="0.6"/>
    <rect x="16" y="6" width="2" height="4" rx="1" fill="currentColor" opacity="0.6"/>
    <circle cx="12" cy="2" r="1" fill="currentColor" opacity="0.8"/>
    <line x1="12" y1="3" x2="12" y2="4" stroke="currentColor" strokeWidth="0.5"/>
  </svg>
)
