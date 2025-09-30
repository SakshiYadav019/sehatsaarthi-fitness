import React from 'react'

// AI Workout Planner Icon
export const WorkoutPlannerIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="4" width="20" height="24" rx="3" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1">
      <animate attributeName="fill" values="#3B82F6;#60A5FA;#3B82F6" dur="3s" repeatCount="indefinite"/>
    </rect>
    <rect x="8" y="8" width="16" height="2" rx="1" fill="#FFFFFF" opacity="0.9"/>
    <rect x="8" y="12" width="12" height="1.5" rx="0.5" fill="#DBEAFE"/>
    <rect x="8" y="15" width="14" height="1.5" rx="0.5" fill="#DBEAFE"/>
    <rect x="8" y="18" width="10" height="1.5" rx="0.5" fill="#DBEAFE"/>
    <rect x="8" y="21" width="13" height="1.5" rx="0.5" fill="#DBEAFE"/>
    
    {/* Dumbbell Icon */}
    <g transform="translate(20, 10)">
      <circle cx="2" cy="3" r="1.5" fill="#F59E0B">
        <animate attributeName="r" values="1.5;2;1.5" dur="2s" repeatCount="indefinite"/>
      </circle>
      <rect x="1" y="2.5" width="2" height="1" rx="0.5" fill="#D97706"/>
      <circle cx="6" cy="3" r="1.5" fill="#F59E0B">
        <animate attributeName="r" values="1.5;2;1.5" dur="2s" repeatCount="indefinite" begin="0.5s"/>
      </circle>
    </g>
  </svg>
)

// AI Meal Planner Icon
export const MealPlannerIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="18" r="10" fill="#10B981" stroke="#059669" strokeWidth="1">
      <animate attributeName="fill" values="#10B981;#34D399;#10B981" dur="4s" repeatCount="indefinite"/>
    </circle>
    
    {/* Plate sections */}
    <path d="M16 8 A10 10 0 0 1 26 18 L16 18 Z" fill="#F59E0B" opacity="0.8">
      <animateTransform attributeName="transform" type="rotate" values="0 16 18;360 16 18" dur="8s" repeatCount="indefinite"/>
    </path>
    <path d="M16 18 A10 10 0 0 1 6 18 L16 18 Z" fill="#EF4444" opacity="0.8">
      <animateTransform attributeName="transform" type="rotate" values="0 16 18;360 16 18" dur="8s" repeatCount="indefinite"/>
    </path>
    <path d="M16 18 A10 10 0 0 1 16 8 L16 18 Z" fill="#8B5CF6" opacity="0.8">
      <animateTransform attributeName="transform" type="rotate" values="0 16 18;360 16 18" dur="8s" repeatCount="indefinite"/>
    </path>
    
    {/* Fork and Knife */}
    <g transform="translate(10, 6)">
      <rect x="0" y="0" width="0.5" height="8" fill="#6B7280">
        <animate attributeName="height" values="8;9;8" dur="3s" repeatCount="indefinite"/>
      </rect>
      <rect x="1" y="0" width="0.3" height="2" fill="#6B7280"/>
      <rect x="1.5" y="0" width="0.3" height="2" fill="#6B7280"/>
      <rect x="2" y="0" width="0.3" height="2" fill="#6B7280"/>
    </g>
    <g transform="translate(21, 6)">
      <rect x="0" y="0" width="0.5" height="8" fill="#6B7280">
        <animate attributeName="height" values="8;9;8" dur="3s" repeatCount="indefinite" begin="1s"/>
      </rect>
      <path d="M0 0 L2 2 L0 4 Z" fill="#6B7280"/>
    </g>
  </svg>
)

// Goal Tracker Icon
export const GoalTrackerIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="12" fill="#8B5CF6" stroke="#7C3AED" strokeWidth="1">
      <animate attributeName="fill" values="#8B5CF6;#A78BFA;#8B5CF6" dur="3s" repeatCount="indefinite"/>
    </circle>
    
    {/* Target rings */}
    <circle cx="16" cy="16" r="8" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.7">
      <animate attributeName="r" values="8;9;8" dur="2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="16" cy="16" r="5" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.5">
      <animate attributeName="r" values="5;6;5" dur="2s" repeatCount="indefinite" begin="0.5s"/>
    </circle>
    <circle cx="16" cy="16" r="2" fill="#FBBF24">
      <animate attributeName="r" values="2;3;2" dur="2s" repeatCount="indefinite" begin="1s"/>
    </circle>
    
    {/* Arrow */}
    <g transform="translate(16, 16)">
      <path d="M-8 0 L-2 0 M-4 -2 L-2 0 L-4 2" stroke="#F59E0B" strokeWidth="2" fill="none">
        <animateTransform attributeName="transform" type="rotate" values="0;360" dur="4s" repeatCount="indefinite"/>
      </path>
    </g>
    
    {/* Progress bars around */}
    <circle cx="16" cy="16" r="14" fill="none" stroke="#E5E7EB" strokeWidth="2" opacity="0.3"/>
    <circle cx="16" cy="16" r="14" fill="none" stroke="#10B981" strokeWidth="2" 
            strokeDasharray="87.96" strokeDashoffset="22" transform="rotate(-90 16 16)">
      <animate attributeName="stroke-dashoffset" values="87.96;0;87.96" dur="6s" repeatCount="indefinite"/>
    </circle>
  </svg>
)

// Fitness Equipment Icons
export const DumbbellIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="9" y="10" width="6" height="4" rx="1" fill="#6B7280"/>
    <rect x="6" y="8" width="3" height="8" rx="1.5" fill="#374151">
      <animate attributeName="fill" values="#374151;#4B5563;#374151" dur="2s" repeatCount="indefinite"/>
    </rect>
    <rect x="15" y="8" width="3" height="8" rx="1.5" fill="#374151">
      <animate attributeName="fill" values="#374151;#4B5563;#374151" dur="2s" repeatCount="indefinite" begin="1s"/>
    </rect>
  </svg>
)

export const TreadmillIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="14" width="20" height="6" rx="2" fill="#6B7280"/>
    <rect x="4" y="16" width="16" height="2" rx="1" fill="#374151">
      <animateTransform attributeName="transform" type="translateX" values="0;4;0" dur="2s" repeatCount="indefinite"/>
    </rect>
    <rect x="18" y="8" width="2" height="6" rx="1" fill="#9CA3AF"/>
    <rect x="16" y="8" width="2" height="4" rx="1" fill="#9CA3AF"/>
  </svg>
)

export const YogaMatIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="6" width="16" height="12" rx="2" fill="#8B5CF6">
      <animate attributeName="fill" values="#8B5CF6;#A78BFA;#8B5CF6" dur="3s" repeatCount="indefinite"/>
    </rect>
    <rect x="6" y="8" width="12" height="8" rx="1" fill="#C4B5FD" opacity="0.7"/>
    <circle cx="12" cy="12" r="1" fill="#FFFFFF" opacity="0.8">
      <animate attributeName="r" values="1;1.5;1" dur="2s" repeatCount="indefinite"/>
    </circle>
  </svg>
)

// Calendar/Timeline Icons
export const CalendarIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="4" width="18" height="16" rx="2" fill="#F3F4F6" stroke="#D1D5DB"/>
    <rect x="3" y="4" width="18" height="4" rx="2" fill="#3B82F6">
      <animate attributeName="fill" values="#3B82F6;#60A5FA;#3B82F6" dur="3s" repeatCount="indefinite"/>
    </rect>
    <circle cx="7" cy="6" r="0.5" fill="#FFFFFF"/>
    <circle cx="17" cy="6" r="0.5" fill="#FFFFFF"/>
    <rect x="6" y="11" width="2" height="2" rx="0.5" fill="#EF4444"/>
    <rect x="10" y="11" width="2" height="2" rx="0.5" fill="#10B981"/>
    <rect x="14" y="11" width="2" height="2" rx="0.5" fill="#F59E0B"/>
  </svg>
)

// Progress/Chart Icons
export const BarChartIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="16" width="3" height="4" rx="0.5" fill="#3B82F6">
      <animate attributeName="height" values="4;6;4" dur="2s" repeatCount="indefinite"/>
    </rect>
    <rect x="8" y="12" width="3" height="8" rx="0.5" fill="#10B981">
      <animate attributeName="height" values="8;10;8" dur="2s" repeatCount="indefinite" begin="0.5s"/>
    </rect>
    <rect x="12" y="8" width="3" height="12" rx="0.5" fill="#F59E0B">
      <animate attributeName="height" values="12;14;12" dur="2s" repeatCount="indefinite" begin="1s"/>
    </rect>
    <rect x="16" y="14" width="3" height="6" rx="0.5" fill="#EF4444">
      <animate attributeName="height" values="6;8;6" dur="2s" repeatCount="indefinite" begin="1.5s"/>
    </rect>
  </svg>
)

export const LineChartIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 18 L8 14 L12 10 L16 8 L20 6" stroke="#3B82F6" strokeWidth="2" fill="none">
      <animate attributeName="stroke-dasharray" values="0 50;50 0;0 50" dur="3s" repeatCount="indefinite"/>
    </path>
    <circle cx="4" cy="18" r="1.5" fill="#3B82F6">
      <animate attributeName="r" values="1.5;2;1.5" dur="2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="8" cy="14" r="1.5" fill="#10B981">
      <animate attributeName="r" values="1.5;2;1.5" dur="2s" repeatCount="indefinite" begin="0.5s"/>
    </circle>
    <circle cx="12" cy="10" r="1.5" fill="#F59E0B">
      <animate attributeName="r" values="1.5;2;1.5" dur="2s" repeatCount="indefinite" begin="1s"/>
    </circle>
    <circle cx="16" cy="8" r="1.5" fill="#EF4444">
      <animate attributeName="r" values="1.5;2;1.5" dur="2s" repeatCount="indefinite" begin="1.5s"/>
    </circle>
    <circle cx="20" cy="6" r="1.5" fill="#8B5CF6">
      <animate attributeName="r" values="1.5;2;1.5" dur="2s" repeatCount="indefinite" begin="2s"/>
    </circle>
  </svg>
)

// Trophy/Badge Icons
export const TrophyIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 9C6 5 8.5 2 12 2S18 5 18 9C18 13 15.5 16 12 16S6 13 6 9Z" fill="#FBBF24">
      <animate attributeName="fill" values="#FBBF24;#FCD34D;#FBBF24" dur="3s" repeatCount="indefinite"/>
    </path>
    <rect x="10" y="16" width="4" height="6" rx="1" fill="#D97706"/>
    <rect x="8" y="20" width="8" height="2" rx="1" fill="#92400E"/>
    <circle cx="12" cy="10" r="2" fill="#F59E0B">
      <animate attributeName="r" values="2;2.5;2" dur="2s" repeatCount="indefinite"/>
    </circle>
    <path d="M5 9C3 9 3 11 5 11" fill="#E5E7EB"/>
    <path d="M19 9C21 9 21 11 19 11" fill="#E5E7EB"/>
  </svg>
)
