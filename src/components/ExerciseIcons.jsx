import React from 'react'

// Bicep Curl Icon
export const BicepCurlIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Body */}
    <ellipse cx="16" cy="20" rx="4" ry="8" fill="#F59E0B" stroke="#D97706" strokeWidth="1">
      <animate attributeName="fill" values="#F59E0B;#FBBF24;#F59E0B" dur="3s" repeatCount="indefinite"/>
    </ellipse>
    
    {/* Arms */}
    <path d="M12 16 Q8 12 10 8" stroke="#EF4444" strokeWidth="2.5" fill="none" strokeLinecap="round">
      <animateTransform attributeName="transform" type="rotate" values="0 12 16;-20 12 16;0 12 16" dur="2s" repeatCount="indefinite"/>
    </path>
    <path d="M20 16 Q24 12 22 8" stroke="#EF4444" strokeWidth="2.5" fill="none" strokeLinecap="round">
      <animateTransform attributeName="transform" type="rotate" values="0 20 16;20 20 16;0 20 16" dur="2s" repeatCount="indefinite"/>
    </path>
    
    {/* Thera Band */}
    <path d="M10 8 Q16 4 22 8" stroke="#8B5CF6" strokeWidth="1.5" fill="none">
      <animate attributeName="stroke-dasharray" values="0 20;20 0;0 20" dur="2s" repeatCount="indefinite"/>
    </path>
    
    {/* Head */}
    <circle cx="16" cy="8" r="3" fill="#FBBF24"/>
    <circle cx="14.5" cy="7" r="0.5" fill="#374151"/>
    <circle cx="17.5" cy="7" r="0.5" fill="#374151"/>
  </svg>
)

// Hammer Curl Icon
export const HammerCurlIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Body */}
    <ellipse cx="16" cy="20" rx="4" ry="8" fill="#10B981" stroke="#059669" strokeWidth="1">
      <animate attributeName="fill" values="#10B981;#34D399;#10B981" dur="3s" repeatCount="indefinite"/>
    </ellipse>
    
    {/* Arms with dumbbells */}
    <g transform="translate(12, 16)">
      <rect x="-1" y="-8" width="2" height="8" rx="1" fill="#EF4444">
        <animateTransform attributeName="transform" type="rotate" values="0;-45;0" dur="2.5s" repeatCount="indefinite"/>
      </rect>
      <rect x="-2" y="-9" width="4" height="1.5" rx="0.5" fill="#374151"/>
    </g>
    <g transform="translate(20, 16)">
      <rect x="-1" y="-8" width="2" height="8" rx="1" fill="#EF4444">
        <animateTransform attributeName="transform" type="rotate" values="0;45;0" dur="2.5s" repeatCount="indefinite"/>
      </rect>
      <rect x="-2" y="-9" width="4" height="1.5" rx="0.5" fill="#374151"/>
    </g>
    
    {/* Head */}
    <circle cx="16" cy="8" r="3" fill="#FBBF24"/>
    <circle cx="14.5" cy="7" r="0.5" fill="#374151"/>
    <circle cx="17.5" cy="7" r="0.5" fill="#374151"/>
  </svg>
)

// Resistance Band Pull Icon
export const ResistancePullIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Body */}
    <ellipse cx="16" cy="18" rx="4" ry="6" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1">
      <animate attributeName="fill" values="#3B82F6;#60A5FA;#3B82F6" dur="3s" repeatCount="indefinite"/>
    </ellipse>
    
    {/* Arms pulling band */}
    <path d="M12 15 L6 15" stroke="#EF4444" strokeWidth="3" strokeLinecap="round">
      <animateTransform attributeName="transform" type="translateX" values="0;-2;0" dur="2s" repeatCount="indefinite"/>
    </path>
    <path d="M20 15 L26 15" stroke="#EF4444" strokeWidth="3" strokeLinecap="round">
      <animateTransform attributeName="transform" type="translateX" values="0;2;0" dur="2s" repeatCount="indefinite"/>
    </path>
    
    {/* Resistance band */}
    <path d="M6 15 Q16 10 26 15" stroke="#8B5CF6" strokeWidth="2" fill="none">
      <animate attributeName="d" values="M6 15 Q16 10 26 15;M6 15 Q16 8 26 15;M6 15 Q16 10 26 15" dur="2s" repeatCount="indefinite"/>
    </path>
    
    {/* Head */}
    <circle cx="16" cy="8" r="3" fill="#FBBF24"/>
    <circle cx="14.5" cy="7" r="0.5" fill="#374151"/>
    <circle cx="17.5" cy="7" r="0.5" fill="#374151"/>
  </svg>
)

// Concentration Curl Icon
export const ConcentrationCurlIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Seated body */}
    <rect x="12" y="18" width="8" height="8" rx="2" fill="#F59E0B" stroke="#D97706" strokeWidth="1">
      <animate attributeName="fill" values="#F59E0B;#FBBF24;#F59E0B" dur="3s" repeatCount="indefinite"/>
    </rect>
    
    {/* Bench/seat */}
    <rect x="8" y="24" width="16" height="4" rx="2" fill="#6B7280"/>
    
    {/* Working arm */}
    <path d="M18 20 Q24 16 22 12" stroke="#EF4444" strokeWidth="3" fill="none" strokeLinecap="round">
      <animateTransform attributeName="transform" type="rotate" values="0 18 20;-30 18 20;0 18 20" dur="2s" repeatCount="indefinite"/>
    </path>
    
    {/* Support arm */}
    <path d="M14 20 L10 18" stroke="#EF4444" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    
    {/* Dumbbell */}
    <g transform="translate(22, 12)">
      <rect x="-0.5" y="-2" width="1" height="4" rx="0.5" fill="#374151"/>
      <rect x="-1.5" y="-2.5" width="3" height="1" rx="0.5" fill="#374151">
        <animateTransform attributeName="transform" type="rotate" values="0;-30;0" dur="2s" repeatCount="indefinite"/>
      </rect>
      <rect x="-1.5" y="1.5" width="3" height="1" rx="0.5" fill="#374151">
        <animateTransform attributeName="transform" type="rotate" values="0;-30;0" dur="2s" repeatCount="indefinite"/>
      </rect>
    </g>
    
    {/* Head */}
    <circle cx="16" cy="10" r="3" fill="#FBBF24"/>
    <circle cx="14.5" cy="9" r="0.5" fill="#374151"/>
    <circle cx="17.5" cy="9" r="0.5" fill="#374151"/>
  </svg>
)

// Band Extension Icon
export const BandExtensionIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Body */}
    <ellipse cx="16" cy="18" rx="4" ry="7" fill="#8B5CF6" stroke="#7C3AED" strokeWidth="1">
      <animate attributeName="fill" values="#8B5CF6;#A78BFA;#8B5CF6" dur="3s" repeatCount="indefinite"/>
    </ellipse>
    
    {/* Arms extending upward */}
    <path d="M12 14 L8 6" stroke="#EF4444" strokeWidth="3" strokeLinecap="round">
      <animateTransform attributeName="transform" type="rotate" values="0 12 14;-15 12 14;0 12 14" dur="2.5s" repeatCount="indefinite"/>
    </path>
    <path d="M20 14 L24 6" stroke="#EF4444" strokeWidth="3" strokeLinecap="round">
      <animateTransform attributeName="transform" type="rotate" values="0 20 14;15 20 14;0 20 14" dur="2.5s" repeatCount="indefinite"/>
    </path>
    
    {/* Resistance band overhead */}
    <path d="M8 6 Q16 2 24 6" stroke="#8B5CF6" strokeWidth="2" fill="none">
      <animate attributeName="d" values="M8 6 Q16 2 24 6;M8 6 Q16 0 24 6;M8 6 Q16 2 24 6" dur="2.5s" repeatCount="indefinite"/>
    </path>
    
    {/* Head */}
    <circle cx="16" cy="8" r="2.5" fill="#FBBF24"/>
    <circle cx="14.8" cy="7.5" r="0.4" fill="#374151"/>
    <circle cx="17.2" cy="7.5" r="0.4" fill="#374151"/>
  </svg>
)

// Checkmark Animation Icon
export const CheckmarkIcon = ({ className = "w-6 h-6", isVisible = false }) => (
  <svg className={`${className} transition-all duration-500 ${isVisible ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} 
       viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="#10B981" className="animate-pulse">
      <animate attributeName="r" values="10;12;10" dur="0.6s" begin="0s" />
    </circle>
    <path d="M9 12l2 2 4-4" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <animate attributeName="stroke-dasharray" values="0 10;10 0" dur="0.8s" begin="0.2s" />
    </path>
  </svg>
)

// Rep Counter Icon
export const RepCounterIcon = ({ className = "w-6 h-6", count = 0 }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1">
      <animate attributeName="fill" values="#3B82F6;#60A5FA;#3B82F6" dur="2s" repeatCount="indefinite"/>
    </circle>
    <text x="12" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">
      {count}
    </text>
  </svg>
)

// Thera Band Icon
export const TheraBandIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 12 Q12 6 20 12 Q12 18 4 12" stroke="#8B5CF6" strokeWidth="3" fill="none">
      <animate attributeName="d" values="M4 12 Q12 6 20 12 Q12 18 4 12;M4 12 Q12 4 20 12 Q12 20 4 12;M4 12 Q12 6 20 12 Q12 18 4 12" dur="3s" repeatCount="indefinite"/>
    </path>
    <circle cx="4" cy="12" r="2" fill="#8B5CF6">
      <animate attributeName="r" values="2;2.5;2" dur="3s" repeatCount="indefinite"/>
    </circle>
    <circle cx="20" cy="12" r="2" fill="#8B5CF6">
      <animate attributeName="r" values="2;2.5;2" dur="3s" repeatCount="indefinite"/>
    </circle>
  </svg>
)
