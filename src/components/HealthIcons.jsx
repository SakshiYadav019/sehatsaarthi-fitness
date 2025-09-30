import React from 'react'

// Main Health Essentials Icon - Heart with pulse line
export const HealthEssentialsIcon = ({ className = "w-16 h-16" }) => (
  <svg className={className} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Heart shape */}
    <path d="M40 60C40 60 20 45 20 30C20 22 26 16 34 16C37 16 40 18 40 18C40 18 43 16 46 16C54 16 60 22 60 30C60 45 40 60 40 60Z" 
          fill="#EF4444" 
          className="animate-pulse"/>
    
    {/* Pulse line */}
    <path d="M10 40L18 40L22 32L26 48L30 24L34 56L38 35L42 50L46 30L50 45L54 35L58 40L70 40" 
          stroke="#10B981" 
          strokeWidth="3" 
          fill="none" 
          strokeLinecap="round" 
          strokeLinejoin="round">
      <animate attributeName="stroke-dasharray" values="0,100;100,0" dur="3s" repeatCount="indefinite"/>
    </path>
    
    {/* Health cross in background */}
    <circle cx="40" cy="40" r="35" stroke="#E5E7EB" strokeWidth="2" fill="none" opacity="0.3"/>
    <path d="M35 25L35 35L25 35L25 45L35 45L35 55L45 55L45 45L55 45L55 35L45 35L45 25Z" 
          fill="#FFFFFF" 
          opacity="0.2"/>
  </svg>
)

// BMI Calculator Icon - Body outline with gauge
export const BMICalculatorIcon = ({ className = "w-12 h-12" }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Gauge background */}
    <circle cx="32" cy="35" r="25" stroke="#E5E7EB" strokeWidth="3" fill="none"/>
    <circle cx="32" cy="35" r="25" stroke="#10B981" strokeWidth="3" fill="none" 
            strokeDasharray="78.5" strokeDashoffset="20" strokeLinecap="round"/>
    
    {/* Body silhouette */}
    <g transform="translate(32, 35)">
      {/* Head */}
      <circle cx="0" cy="-15" r="4" fill="#3B82F6"/>
      {/* Body */}
      <rect x="-3" y="-11" width="6" height="12" rx="1" fill="#3B82F6"/>
      {/* Arms */}
      <rect x="-6" y="-8" width="3" height="1.5" rx="0.5" fill="#3B82F6"/>
      <rect x="3" y="-8" width="3" height="1.5" rx="0.5" fill="#3B82F6"/>
      {/* Legs */}
      <rect x="-2" y="1" width="1.5" height="8" rx="0.5" fill="#3B82F6"/>
      <rect x="0.5" y="1" width="1.5" height="8" rx="0.5" fill="#3B82F6"/>
    </g>
    
    {/* Scale indicators */}
    <text x="15" y="40" fontSize="6" fill="#6B7280">18</text>
    <text x="50" y="40" fontSize="6" fill="#6B7280">30</text>
  </svg>
)

// Calorie Counter Icon - Plate with flame
export const CalorieCounterIcon = ({ className = "w-12 h-12" }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Plate */}
    <circle cx="32" cy="38" r="20" fill="#F8FAFC" stroke="#D1D5DB" strokeWidth="2"/>
    <circle cx="32" cy="38" r="15" fill="#FFFFFF"/>
    
    {/* Food portions */}
    <circle cx="28" cy="35" r="3" fill="#EF4444" opacity="0.8"/>
    <circle cx="36" cy="35" r="2.5" fill="#22C55E" opacity="0.8"/>
    <ellipse cx="32" cy="42" rx="6" ry="2" fill="#F59E0B" opacity="0.7"/>
    
    {/* Utensils */}
    <g transform="translate(12, 30)">
      <rect x="0" y="0" width="0.8" height="16" fill="#6B7280"/>
      <path d="M-0.5 0L-0.5 3M0.5 0L0.5 3M1.5 0L1.5 3" stroke="#6B7280" strokeWidth="0.4"/>
    </g>
    
    <g transform="translate(50, 30)">
      <rect x="0" y="3" width="0.8" height="13" fill="#6B7280"/>
      <ellipse cx="0.4" cy="1.5" rx="1.5" ry="2" fill="#6B7280"/>
    </g>
    
    {/* Calorie flame */}
    <g transform="translate(32, 15)">
      <path d="M0 12C-3 8 -2 4 0 6C2 4 3 8 0 12Z" fill="#F59E0B">
        <animateTransform attributeName="transform" type="scale" values="1;1.2;1" dur="2s" repeatCount="indefinite"/>
      </path>
      <path d="M0 9C-1 7 -0.5 6 0 6.5C0.5 6 1 7 0 9Z" fill="#FEF3C7"/>
      <text x="0" y="18" fontSize="6" fill="#F59E0B" textAnchor="middle" fontWeight="bold">KCAL</text>
    </g>
  </svg>
)

// Progress Monitor Icon - Charts with trending arrow
export const ProgressMonitorIcon = ({ className = "w-12 h-12" }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Chart background */}
    <rect x="8" y="15" width="40" height="30" fill="#F9FAFB" stroke="#E5E7EB" strokeWidth="1" rx="3"/>
    
    {/* Grid */}
    <line x1="12" y1="25" x2="44" y2="25" stroke="#F3F4F6"/>
    <line x1="12" y1="35" x2="44" y2="35" stroke="#F3F4F6"/>
    <line x1="18" y1="20" x2="18" y2="40" stroke="#F3F4F6"/>
    <line x1="28" y1="20" x2="28" y2="40" stroke="#F3F4F6"/>
    <line x1="38" y1="20" x2="38" y2="40" stroke="#F3F4F6"/>
    
    {/* Trending line chart */}
    <path d="M12 38L18 33L28 25L38 22L44 18" stroke="#10B981" strokeWidth="2.5" fill="none" strokeLinecap="round">
      <animate attributeName="stroke-dasharray" values="0,50;50,0" dur="3s" repeatCount="indefinite"/>
    </path>
    
    {/* Data points */}
    <circle cx="12" cy="38" r="1.5" fill="#10B981"/>
    <circle cx="18" cy="33" r="1.5" fill="#10B981"/>
    <circle cx="28" cy="25" r="1.5" fill="#10B981"/>
    <circle cx="38" cy="22" r="1.5" fill="#10B981"/>
    <circle cx="44" cy="18" r="1.5" fill="#10B981"/>
    
    {/* Trending arrow */}
    <g transform="translate(50, 12)">
      <path d="M0 0L-3 4L3 4Z" fill="#10B981"/>
      <rect x="-0.5" y="2" width="1" height="6" fill="#10B981"/>
    </g>
    
    {/* Progress badge */}
    <circle cx="55" cy="8" r="8" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5"/>
    <path d="M55 2L57 6L61 6L58 9L59 13L55 11L51 13L52 9L49 6L53 6Z" fill="#FFFFFF"/>
    
    {/* Percentage */}
    <text x="28" y="55" fontSize="7" fill="#374151" textAnchor="middle" fontWeight="bold">+24%</text>
  </svg>
)

// Floating Health Doodles
export const HeartbeatDoodle = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 12L4 8L6 16L8 4L10 20L12 12L14 6L16 18L18 10L20 14L22 12" 
          stroke="#EF4444" strokeWidth="2" fill="none" strokeLinecap="round">
      <animate attributeName="stroke-dasharray" values="0,40;40,0" dur="2s" repeatCount="indefinite"/>
    </path>
  </svg>
)

export const AppleDoodle = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 20C16 20 19 16 19 12C19 8 16 6 12 6C8 6 5 8 5 12C5 16 8 20 12 20Z" fill="#EF4444"/>
    <path d="M12 6C12 6 13 4 15 5" stroke="#22C55E" strokeWidth="1.5" fill="none"/>
    <ellipse cx="10" cy="9" rx="1" ry="0.5" fill="#FFFFFF" opacity="0.6"/>
  </svg>
)

export const DumbbellDoodle = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="10" width="3" height="4" rx="1" fill="#6B7280"/>
    <rect x="19" y="10" width="3" height="4" rx="1" fill="#6B7280"/>
    <rect x="5" y="11" width="14" height="2" rx="1" fill="#374151"/>
    <rect x="7" y="9" width="2" height="6" rx="1" fill="#6B7280"/>
    <rect x="15" y="9" width="2" height="6" rx="1" fill="#6B7280"/>
  </svg>
)

export const WaterBottleDoodle = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="6" width="8" height="14" rx="3" fill="#3B82F6" opacity="0.8"/>
    <rect x="9" y="3" width="6" height="4" rx="1" fill="#6B7280"/>
    <ellipse cx="12" cy="10" rx="3" ry="0.8" fill="#FFFFFF" opacity="0.4"/>
    <ellipse cx="12" cy="14" rx="2" ry="0.5" fill="#FFFFFF" opacity="0.3"/>
  </svg>
)
