import React from 'react'

const SehatSarthiLogo = ({ 
  className = "w-12 h-12", 
  showText = true, 
  textClassName = "text-2xl font-bold font-heading",
  iconOnly = false 
}) => {
  const LogoIcon = () => (
    <svg viewBox="0 0 100 100" className={className}>
      {/* Gradient Definitions */}
      <defs>
        <linearGradient id="primaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="100%" stopColor="#DC2626" />
        </linearGradient>
        <linearGradient id="techGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Outer Ring - Tech/AI Element */}
      <circle 
        cx="50" 
        cy="50" 
        r="45" 
        fill="none" 
        stroke="url(#primaryGradient)" 
        strokeWidth="2"
        opacity="0.6"
      />
      
      {/* Tech Circuit Pattern */}
      <g stroke="url(#techGradient)" strokeWidth="1" fill="none" opacity="0.4">
        <circle cx="25" cy="25" r="3"/>
        <circle cx="75" cy="25" r="3"/>
        <circle cx="25" cy="75" r="3"/>
        <circle cx="75" cy="75" r="3"/>
        <line x1="28" y1="25" x2="45" y2="35"/>
        <line x1="72" y1="25" x2="55" y2="35"/>
        <line x1="28" y1="75" x2="45" y2="65"/>
        <line x1="72" y1="75" x2="55" y2="65"/>
      </g>

      {/* Central Health Cross */}
      <g filter="url(#glow)">
        <rect 
          x="44" 
          y="25" 
          width="12" 
          height="50" 
          rx="6" 
          fill="url(#primaryGradient)"
        />
        <rect 
          x="25" 
          y="44" 
          width="50" 
          height="12" 
          rx="6" 
          fill="url(#primaryGradient)"
        />
      </g>

      {/* Heart Symbol Integration */}
      <g transform="translate(50,30)">
        <path 
          d="M0,8 C-8,0 -16,0 -16,12 C-16,20 0,32 0,32 C0,32 16,20 16,12 C16,0 8,0 0,8Z" 
          fill="url(#heartGradient)" 
          opacity="0.8"
          filter="url(#glow)"
        />
      </g>

      {/* Fitness Dumbell Elements */}
      <g opacity="0.6">
        <rect x="15" y="48" width="8" height="4" rx="2" fill="url(#techGradient)"/>
        <rect x="77" y="48" width="8" height="4" rx="2" fill="url(#techGradient)"/>
        <rect x="20" y="46" width="3" height="8" rx="1.5" fill="url(#techGradient)"/>
        <rect x="80" y="46" width="3" height="8" rx="1.5" fill="url(#techGradient)"/>
      </g>

      {/* Yoga/Meditation Symbol */}
      <g transform="translate(50,75)" opacity="0.7">
        <circle cx="0" cy="0" r="8" fill="none" stroke="url(#primaryGradient)" strokeWidth="1.5"/>
        <circle cx="0" cy="0" r="3" fill="url(#primaryGradient)" opacity="0.6"/>
        <path d="M-4,-2 L4,2 M4,-2 L-4,2" stroke="url(#primaryGradient)" strokeWidth="1"/>
      </g>

      {/* AI Data Points */}
      <g opacity="0.5">
        {[...Array(8)].map((_, i) => {
          const angle = (i * 45) * (Math.PI / 180)
          const x = 50 + 35 * Math.cos(angle)
          const y = 50 + 35 * Math.sin(angle)
          return (
            <circle 
              key={i} 
              cx={x} 
              cy={y} 
              r="1.5" 
              fill="url(#primaryGradient)"
              opacity="0.8"
            >
              <animate 
                attributeName="opacity" 
                values="0.3;1;0.3" 
                dur={`${2 + i * 0.2}s`} 
                repeatCount="indefinite"
              />
            </circle>
          )
        })}
      </g>

      {/* Central Highlight */}
      <circle 
        cx="50" 
        cy="50" 
        r="2" 
        fill="white" 
        opacity="0.9"
      />
    </svg>
  )

  if (iconOnly) {
    return <LogoIcon />
  }

  return (
    <div className="flex items-center space-x-3">
      <LogoIcon />
      {showText && (
        <div className={textClassName}>
          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Sehat
          </span>
          <span className="text-current">
            Sarthi
          </span>
        </div>
      )}
    </div>
  )
}

// Simplified version for small spaces
export const SehatSarthiIcon = ({ className = "w-8 h-8" }) => (
  <SehatSarthiLogo className={className} iconOnly={true} />
)

// Logo with custom text styling
export const SehatSarthiLogoDark = ({ className = "w-12 h-12" }) => (
  <SehatSarthiLogo 
    className={className} 
    textClassName="text-2xl font-bold font-heading text-gray-800"
  />
)

export const SehatSarthiLogoLight = ({ className = "w-12 h-12" }) => (
  <SehatSarthiLogo 
    className={className} 
    textClassName="text-2xl font-bold font-heading text-white"
  />
)

export default SehatSarthiLogo
