import React, { useState, useEffect } from 'react'

const CustomCursor = () => {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [cursorType, setCursorType] = useState('default')
  const [isVisible, setIsVisible] = useState(true)
  const [isCustomCursorEnabled, setIsCustomCursorEnabled] = useState(true)

  useEffect(() => {
    // Check cursor display state
    const checkCursorState = () => {
      const cursorDisplay = getComputedStyle(document.documentElement)
        .getPropertyValue('--cursor-display')
      setIsCustomCursorEnabled(cursorDisplay !== 'none')
    }

    // Initial check
    checkCursorState()

    // Watch for changes
    const observer = new MutationObserver(checkCursorState)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['style']
    })

    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY })
    }

    const handleMouseEnter = () => setIsVisible(true)
    const handleMouseLeave = () => setIsVisible(false)

    // Listen for cursor type changes
    const handleCursorChange = (e) => {
      const target = e.target
      if (target.matches('button, .clickable')) {
        setCursorType('pointer')
      } else if (target.matches('h1, h2, h3, .text-element')) {
        setCursorType('text')
      } else if (target.matches('.meditation-zone')) {
        setCursorType('meditation')
      } else {
        setCursorType('default')
      }
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseenter', handleMouseEnter)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseover', handleCursorChange)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseenter', handleMouseEnter)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseover', handleCursorChange)
      observer.disconnect()
    }
  }, [])

  const getCursorContent = () => {
    switch (cursorType) {
      case 'pointer':
        return (
          <div className="cursor-pointer-design">
            {/* Dumbbell cursor for interactive elements */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="cursor-icon">
              <path
                d="M9 7H7a1 1 0 00-1 1v8a1 1 0 001 1h2m6-10h2a1 1 0 011 1v8a1 1 0 01-1 1h-2m-6 0h6m-6-4h6"
                stroke="url(#gradient-dumbbell)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <defs>
                <linearGradient id="gradient-dumbbell" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </svg>
            <div className="cursor-glow pointer-glow"></div>
          </div>
        )
      
      case 'text':
        return (
          <div className="cursor-text-design">
            {/* Zen/Om symbol for text areas */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="cursor-icon">
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"
                fill="url(#gradient-zen)"
              />
              <defs>
                <linearGradient id="gradient-zen" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
              </defs>
            </svg>
            <div className="cursor-glow text-glow"></div>
          </div>
        )
      
      case 'meditation':
        return (
          <div className="cursor-meditation-design">
            {/* Chakra/meditation symbol */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="cursor-icon">
              <circle cx="12" cy="12" r="3" fill="url(#gradient-chakra)" />
              <path
                d="M12 1v6m0 10v6m11-7h-6m-10 0H1m17.66-5.66l-4.24 4.24M9.17 9.17L4.93 4.93m12.02 12.02l-4.24-4.24M9.17 14.83l-4.24 4.24"
                stroke="url(#gradient-chakra)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="gradient-chakra" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="50%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </svg>
            <div className="cursor-glow meditation-glow"></div>
          </div>
        )
      
      default:
        return (
          <div className="cursor-default-design">
            {/* Heart rate / fitness pulse */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="cursor-icon">
              <path
                d="M22 12h-4l-3 9L9 3l-3 9H2"
                stroke="url(#gradient-pulse)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <defs>
                <linearGradient id="gradient-pulse" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f97316" />
                  <stop offset="50%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>
            <div className="cursor-glow default-glow"></div>
          </div>
        )
    }
  }

  if (!isVisible) return null

  // Don't render if custom cursor is disabled
  if (!isCustomCursorEnabled) {
    return null
  }

  return (
    <div 
      className={`custom-cursor ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      style={{
        left: cursorPos.x,
        top: cursorPos.y,
      }}
    >
      {getCursorContent()}
    </div>
  )
}

export default CustomCursor
