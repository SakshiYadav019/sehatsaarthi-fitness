import React from 'react'

// Custom Animated Food Icons
export const AppleIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 28C22 28 26 22 26 16C26 10 22 8 16 8C10 8 6 10 6 16C6 22 10 28 16 28Z" 
          fill="#DC2626" className="animate-pulse">
      <animate attributeName="fill" values="#DC2626;#EF4444;#DC2626" dur="3s" repeatCount="indefinite"/>
    </path>
    <path d="M16 8C16 8 17 6 19 7" stroke="#10B981" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <ellipse cx="13" cy="12" rx="1.5" ry="0.8" fill="#FFFFFF" opacity="0.6"/>
    <path d="M18 9C18 9 18.5 8.5 19 9" stroke="#10B981" strokeWidth="1" fill="none"/>
  </svg>
)

export const BananaIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 6C8 8 6 12 8 20C10 26 14 26 18 24C22 22 24 18 22 10C20 4 16 4 12 6Z" 
          fill="#FCD34D">
      <animateTransform attributeName="transform" type="rotate" values="0 16 16;5 16 16;0 16 16" dur="4s" repeatCount="indefinite"/>
    </path>
    <path d="M12 6C8 8 6 12 8 20C10 26 14 26 18 24C22 22 24 18 22 10C20 4 16 4 12 6Z" 
          fill="none" stroke="#F59E0B" strokeWidth="1"/>
    <ellipse cx="15" cy="15" rx="1" ry="3" fill="#F59E0B" opacity="0.3"/>
    <path d="M16 6C16 6 17 5 18 6" stroke="#10B981" strokeWidth="1.5" fill="none"/>
  </svg>
)

export const SaladIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="16" cy="20" rx="12" ry="6" fill="#E5E7EB"/>
    <ellipse cx="16" cy="18" rx="11" ry="5" fill="#FFFFFF"/>
    <circle cx="12" cy="16" r="3" fill="#22C55E">
      <animate attributeName="r" values="3;3.5;3" dur="2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="20" cy="15" r="2.5" fill="#EF4444">
      <animate attributeName="r" values="2.5;3;2.5" dur="2.5s" repeatCount="indefinite"/>
    </circle>
    <circle cx="16" cy="17" r="2" fill="#F59E0B">
      <animate attributeName="r" values="2;2.5;2" dur="3s" repeatCount="indefinite"/>
    </circle>
    <circle cx="14" cy="14" r="1.5" fill="#8B5CF6">
      <animate attributeName="r" values="1.5;2;1.5" dur="1.8s" repeatCount="indefinite"/>
    </circle>
  </svg>
)

export const BreadIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="10" width="20" height="12" rx="6" fill="#D97706">
      <animate attributeName="fill" values="#D97706;#F59E0B;#D97706" dur="4s" repeatCount="indefinite"/>
    </rect>
    <rect x="8" y="12" width="16" height="8" rx="4" fill="#FED7AA"/>
    <circle cx="10" cy="14" r="0.5" fill="#D97706" opacity="0.5"/>
    <circle cx="22" cy="16" r="0.5" fill="#D97706" opacity="0.5"/>
    <circle cx="16" cy="18" r="0.5" fill="#D97706" opacity="0.5"/>
    <circle cx="12" cy="19" r="0.5" fill="#D97706" opacity="0.5"/>
  </svg>
)

export const ChocolateIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="6" width="16" height="20" rx="2" fill="#78350F">
      <animate attributeName="fill" values="#78350F;#92400E;#78350F" dur="3s" repeatCount="indefinite"/>
    </rect>
    <line x1="8" y1="12" x2="24" y2="12" stroke="#92400E" strokeWidth="0.5"/>
    <line x1="8" y1="18" x2="24" y2="18" stroke="#92400E" strokeWidth="0.5"/>
    <line x1="14" y1="6" x2="14" y2="26" stroke="#92400E" strokeWidth="0.5"/>
    <line x1="18" y1="6" x2="18" y2="26" stroke="#92400E" strokeWidth="0.5"/>
    <circle cx="11" cy="9" r="0.5" fill="#A3A3A3" opacity="0.7"/>
    <circle cx="21" cy="15" r="0.5" fill="#A3A3A3" opacity="0.7"/>
  </svg>
)

export const ChickenIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="16" cy="18" rx="8" ry="6" fill="#F59E0B">
      <animateTransform attributeName="transform" type="scale" values="1;1.05;1" dur="2s" repeatCount="indefinite"/>
    </ellipse>
    <ellipse cx="12" cy="14" rx="4" ry="5" fill="#D97706"/>
    <ellipse cx="20" cy="16" rx="3" ry="4" fill="#D97706"/>
    <path d="M8 14C6 14 6 16 8 16" fill="#DC2626"/>
    <circle cx="10" cy="13" r="0.5" fill="#000000"/>
    <path d="M6 16L8 18L10 16" fill="#FCD34D"/>
  </svg>
)

export const RiceIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="16" cy="20" rx="10" ry="6" fill="#1F2937"/>
    <ellipse cx="16" cy="18" rx="9" ry="5" fill="#374151"/>
    <g transform="translate(16, 15)">
      <ellipse cx="-3" cy="-2" rx="0.6" ry="1" fill="#F8FAFC" transform="rotate(0)"/>
      <ellipse cx="3" cy="-2" rx="0.6" ry="1" fill="#F8FAFC" transform="rotate(30)"/>
      <ellipse cx="-2" cy="0" rx="0.6" ry="1" fill="#F8FAFC" transform="rotate(60)"/>
      <ellipse cx="2" cy="0" rx="0.6" ry="1" fill="#F8FAFC" transform="rotate(90)"/>
      <ellipse cx="-3" cy="2" rx="0.6" ry="1" fill="#F8FAFC" transform="rotate(120)"/>
      <ellipse cx="3" cy="2" rx="0.6" ry="1" fill="#F8FAFC" transform="rotate(150)"/>
      <ellipse cx="0" cy="-1" rx="0.6" ry="1" fill="#F8FAFC" transform="rotate(180)"/>
      <ellipse cx="0" cy="1" rx="0.6" ry="1" fill="#F8FAFC" transform="rotate(210)"/>
      <animateTransform 
        attributeName="transform" 
        type="rotate" 
        values="0;360;0" 
        dur="8s" 
        repeatCount="indefinite"/>
    </g>
  </svg>
)

export const YogurtIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="8" width="12" height="16" rx="2" fill="#3B82F6">
      <animate attributeName="fill" values="#3B82F6;#60A5FA;#3B82F6" dur="3s" repeatCount="indefinite"/>
    </rect>
    <rect x="11" y="10" width="10" height="12" rx="1" fill="#DBEAFE"/>
    <ellipse cx="16" cy="14" rx="4" ry="1" fill="#FFFFFF" opacity="0.8"/>
    <circle cx="14" cy="18" r="0.5" fill="#F59E0B"/>
    <circle cx="18" cy="16" r="0.5" fill="#EF4444"/>
    <rect x="12" y="6" width="8" height="3" rx="1" fill="#6B7280"/>
  </svg>
)

export const NutsIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="12" cy="16" rx="3" ry="4" fill="#92400E" transform="rotate(-15 12 16)">
      <animateTransform attributeName="transform" type="rotate" values="-15 12 16;-10 12 16;-15 12 16" dur="4s" repeatCount="indefinite"/>
    </ellipse>
    <ellipse cx="20" cy="14" rx="2.5" ry="3.5" fill="#A3A3A3" transform="rotate(20 20 14)">
      <animateTransform attributeName="transform" type="rotate" values="20 20 14;25 20 14;20 20 14" dur="3s" repeatCount="indefinite"/>
    </ellipse>
    <ellipse cx="16" cy="20" rx="3.5" ry="3" fill="#D97706" transform="rotate(10 16 20)">
      <animateTransform attributeName="transform" type="rotate" values="10 16 20;15 16 20;10 16 20" dur="5s" repeatCount="indefinite"/>
    </ellipse>
    <ellipse cx="18" cy="10" rx="2" ry="3" fill="#78350F" transform="rotate(-30 18 10)">
      <animateTransform attributeName="transform" type="rotate" values="-30 18 10;-25 18 10;-30 18 10" dur="2s" repeatCount="indefinite"/>
    </ellipse>
  </svg>
)

export const AvocadoIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="16" cy="18" rx="8" ry="10" fill="#22C55E">
      <animate attributeName="fill" values="#22C55E;#16A34A;#22C55E" dur="4s" repeatCount="indefinite"/>
    </ellipse>
    <ellipse cx="16" cy="18" rx="6" ry="8" fill="#4ADE80"/>
    <circle cx="16" cy="18" r="3" fill="#78350F">
      <animate attributeName="r" values="3;3.5;3" dur="2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="16" cy="18" r="1.5" fill="#92400E"/>
    <ellipse cx="14" cy="16" rx="1" ry="0.5" fill="#FFFFFF" opacity="0.6"/>
  </svg>
)

export const PizzaIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 6L26 24L6 24Z" fill="#F59E0B">
      <animate attributeName="fill" values="#F59E0B;#FBBF24;#F59E0B" dur="3s" repeatCount="indefinite"/>
    </path>
    <path d="M16 6L24 22L8 22Z" fill="#FED7AA"/>
    <circle cx="14" cy="18" r="1.5" fill="#DC2626">
      <animate attributeName="r" values="1.5;2;1.5" dur="2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="18" cy="16" r="1" fill="#22C55E">
      <animate attributeName="r" values="1;1.5;1" dur="2.5s" repeatCount="indefinite"/>
    </circle>
    <circle cx="16" cy="20" r="1.2" fill="#EF4444">
      <animate attributeName="r" values="1.2;1.7;1.2" dur="1.8s" repeatCount="indefinite"/>
    </circle>
    <ellipse cx="12" cy="14" rx="0.8" ry="1.5" fill="#FBBF24"/>
  </svg>
)

export const BurgerIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="16" cy="12" rx="10" ry="3" fill="#D97706">
      <animate attributeName="fill" values="#D97706;#F59E0B;#D97706" dur="3s" repeatCount="indefinite"/>
    </ellipse>
    <rect x="8" y="14" width="16" height="2" fill="#22C55E"/>
    <rect x="8" y="16" width="16" height="3" fill="#78350F"/>
    <rect x="8" y="19" width="16" height="1" fill="#EF4444"/>
    <rect x="8" y="20" width="16" height="1" fill="#FCD34D"/>
    <ellipse cx="16" cy="22" rx="10" ry="2" fill="#D97706"/>
    <circle cx="12" cy="17" r="0.5" fill="#000000"/>
    <circle cx="20" cy="17" r="0.5" fill="#000000"/>
  </svg>
)

export const FishIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="18" cy="16" rx="8" ry="5" fill="#06B6D4">
      <animateTransform attributeName="transform" type="scale" values="1;1.1;1" dur="3s" repeatCount="indefinite"/>
    </ellipse>
    <path d="M26 16L30 12L30 20Z" fill="#0891B2"/>
    <circle cx="22" cy="14" r="1" fill="#000000"/>
    <path d="M10 16C8 14 6 16 8 18C6 16 8 18 10 16Z" fill="#0891B2"/>
    <ellipse cx="18" cy="16" rx="6" ry="3" fill="#67E8F9" opacity="0.5"/>
    <path d="M12 12L14 16L12 20" stroke="#0891B2" strokeWidth="1" fill="none"/>
  </svg>
)

export const EggIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="16" cy="18" rx="6" ry="8" fill="#FBBF24">
      <animate attributeName="fill" values="#FBBF24;#FCD34D;#FBBF24" dur="4s" repeatCount="indefinite"/>
    </ellipse>
    <ellipse cx="16" cy="18" rx="4" ry="6" fill="#FEF3C7"/>
    <circle cx="16" cy="18" r="2.5" fill="#F59E0B"/>
    <ellipse cx="15" cy="16" rx="0.8" ry="0.5" fill="#FFFFFF" opacity="0.7"/>
    <path d="M16 26C19 26 22 23 22 18" stroke="#F59E0B" strokeWidth="0.5" fill="none" opacity="0.5"/>
  </svg>
)

export const CakeIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="18" width="16" height="8" rx="1" fill="#FDE68A">
      <animate attributeName="fill" values="#FDE68A;#FCD34D;#FDE68A" dur="3s" repeatCount="indefinite"/>
    </rect>
    <rect x="10" y="14" width="12" height="4" rx="1" fill="#F87171"/>
    <rect x="12" y="10" width="8" height="4" rx="1" fill="#34D399"/>
    <rect x="15" y="6" width="2" height="4" fill="#F59E0B"/>
    <ellipse cx="16" cy="6" rx="1" ry="1.5" fill="#EF4444">
      <animate attributeName="ry" values="1.5;2;1.5" dur="2s" repeatCount="indefinite"/>
    </ellipse>
    <circle cx="12" cy="16" r="0.5" fill="#FFFFFF"/>
    <circle cx="20" cy="16" r="0.5" fill="#FFFFFF"/>
  </svg>
)

export const CoffeeIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="12" width="12" height="12" rx="2" fill="#92400E">
      <animate attributeName="fill" values="#92400E;#78350F;#92400E" dur="4s" repeatCount="indefinite"/>
    </rect>
    <rect x="10" y="14" width="8" height="8" rx="1" fill="#451A03"/>
    <path d="M20 16C22 16 22 20 20 20" stroke="#92400E" strokeWidth="2" fill="none"/>
    <ellipse cx="14" cy="16" rx="2" ry="0.5" fill="#A3A3A3" opacity="0.3"/>
    <path d="M12 8C12 6 14 6 14 8M14 8C14 6 16 6 16 8M16 8C16 6 18 6 18 8" 
          stroke="#78350F" strokeWidth="1" fill="none">
      <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite"/>
    </path>
    <ellipse cx="8" cy="24" rx="8" ry="1" fill="#6B7280"/>
  </svg>
)
