import React from 'react'

// Custom Daily Journal Icon
export const DailyJournalIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Journal Book */}
    <rect x="12" y="8" width="40" height="48" rx="2" fill="#D97706" stroke="#B45309" strokeWidth="1"/>
    {/* Pages */}
    <rect x="16" y="12" width="32" height="2" fill="#F59E0B" opacity="0.7"/>
    <rect x="16" y="16" width="32" height="1" fill="#F59E0B" opacity="0.5"/>
    <rect x="16" y="20" width="24" height="1" fill="#F59E0B" opacity="0.5"/>
    <rect x="16" y="24" width="28" height="1" fill="#F59E0B" opacity="0.5"/>
    <rect x="16" y="28" width="20" height="1" fill="#F59E0B" opacity="0.5"/>
    {/* Bookmark */}
    <rect x="45" y="8" width="3" height="20" fill="#DC2626"/>
    <path d="M45 28L46.5 25L48 28V8H45V28Z" fill="#DC2626"/>
    {/* Sun decoration */}
    <circle cx="32" cy="40" r="6" fill="#FCD34D"/>
    <path d="M32 28L33 32L32 36L31 32Z" fill="#FCD34D"/>
    <path d="M44 40L40 41L36 40L40 39Z" fill="#FCD34D"/>
    <path d="M32 52L31 48L32 44L33 48Z" fill="#FCD34D"/>
    <path d="M20 40L24 39L28 40L24 41Z" fill="#FCD34D"/>
    <path d="M38.5 30.5L36.5 33L34.5 35.5L36.5 33Z" fill="#FCD34D"/>
    <path d="M38.5 49.5L36.5 47L34.5 44.5L36.5 47Z" fill="#FCD34D"/>
    <path d="M25.5 49.5L27.5 47L29.5 44.5L27.5 47Z" fill="#FCD34D"/>
    <path d="M25.5 30.5L27.5 33L29.5 35.5L27.5 33Z" fill="#FCD34D"/>
  </svg>
)

// Custom Wellness Icon
export const WellnessIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Heart with pulse */}
    <path d="M32 48C32 48 16 36 16 24C16 18 20 14 26 14C29 14 32 16 32 16C32 16 35 14 38 14C44 14 48 18 48 24C48 36 32 48 32 48Z" fill="#10B981"/>
    {/* Pulse line */}
    <path d="M8 32L16 32L20 24L24 40L28 16L32 48L36 20L40 36L44 28L48 32L56 32" stroke="#059669" strokeWidth="2" fill="none"/>
    {/* Leaves */}
    <ellipse cx="20" cy="20" rx="3" ry="6" fill="#34D399" transform="rotate(-30 20 20)"/>
    <ellipse cx="44" cy="20" rx="3" ry="6" fill="#34D399" transform="rotate(30 44 20)"/>
  </svg>
)

// Custom Ideas Icon
export const IdeasIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Lightbulb */}
    <circle cx="32" cy="28" r="12" fill="#FCD34D"/>
    <rect x="26" y="36" width="12" height="8" rx="2" fill="#F59E0B"/>
    <rect x="28" y="44" width="8" height="4" rx="1" fill="#D97706"/>
    {/* Spark elements */}
    <path d="M18 18L20 16L22 18L20 20Z" fill="#FEF3C7"/>
    <path d="M46 18L48 16L50 18L48 20Z" fill="#FEF3C7"/>
    <path d="M18 38L20 36L22 38L20 40Z" fill="#FEF3C7"/>
    <path d="M46 38L48 36L50 38L48 40Z" fill="#FEF3C7"/>
    {/* Idea swirls */}
    <path d="M16 28C16 28 12 24 16 20" stroke="#F59E0B" strokeWidth="2" fill="none"/>
    <path d="M48 28C48 28 52 24 48 20" stroke="#F59E0B" strokeWidth="2" fill="none"/>
  </svg>
)

// Custom Study Icon
export const StudyIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Book stack */}
    <rect x="16" y="36" width="32" height="6" rx="1" fill="#1E40AF"/>
    <rect x="18" y="30" width="28" height="6" rx="1" fill="#2563EB"/>
    <rect x="20" y="24" width="24" height="6" rx="1" fill="#3B82F6"/>
    {/* Open book */}
    <path d="M32 20L16 26L16 44L32 38L48 44L48 26L32 20Z" fill="#DBEAFE"/>
    <path d="M32 20L32 38" stroke="#3B82F6" strokeWidth="1"/>
    {/* Pencil */}
    <rect x="50" y="12" width="2" height="16" fill="#FCD34D" transform="rotate(45 50 12)"/>
    <rect x="49" y="10" width="2" height="2" fill="#F59E0B" transform="rotate(45 49 10)"/>
  </svg>
)

// Custom Travel Icon  
export const TravelIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Globe */}
    <circle cx="32" cy="32" r="16" fill="#92400E"/>
    <circle cx="32" cy="32" r="16" fill="none" stroke="#B45309" strokeWidth="1"/>
    {/* Continents */}
    <ellipse cx="28" cy="28" rx="4" ry="6" fill="#D97706"/>
    <ellipse cx="36" cy="32" rx="3" ry="4" fill="#D97706"/>
    <ellipse cx="30" cy="38" rx="5" ry="3" fill="#D97706"/>
    {/* Latitude lines */}
    <ellipse cx="32" cy="32" rx="16" ry="8" fill="none" stroke="#B45309" strokeWidth="0.5"/>
    <ellipse cx="32" cy="32" rx="16" ry="4" fill="none" stroke="#B45309" strokeWidth="0.5"/>
    {/* Plane */}
    <path d="M48 16L52 14L54 16L50 20L48 18L46 20L44 18L48 16Z" fill="#FCD34D"/>
    {/* Flight path */}
    <path d="M16 48C20 44 28 40 36 36" stroke="#F59E0B" strokeWidth="1" strokeDasharray="2,2" fill="none"/>
  </svg>
)

// Custom Dreams Icon
export const DreamsIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Moon */}
    <circle cx="32" cy="32" r="12" fill="#C084FC"/>
    <circle cx="36" cy="28" r="10" fill="#EDE9FE"/>
    {/* Stars */}
    <path d="M16 16L18 20L22 18L18 22L16 16Z" fill="#DDD6FE"/>
    <path d="M48 20L50 24L54 22L50 26L48 20Z" fill="#DDD6FE"/>
    <path d="M20 48L22 52L26 50L22 54L20 48Z" fill="#DDD6FE"/>
    <path d="M50 46L52 50L56 48L52 52L50 46Z" fill="#DDD6FE"/>
    {/* Small stars */}
    <circle cx="24" cy="24" r="1" fill="#C4B5FD"/>
    <circle cx="44" cy="40" r="1" fill="#C4B5FD"/>
    <circle cx="16" cy="36" r="1" fill="#C4B5FD"/>
    {/* Dream clouds */}
    <ellipse cx="24" cy="12" rx="4" ry="2" fill="#F3E8FF" opacity="0.7"/>
    <ellipse cx="40" cy="12" rx="3" ry="2" fill="#F3E8FF" opacity="0.7"/>
  </svg>
)
