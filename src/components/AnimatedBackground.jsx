import React, { useState, useEffect } from 'react'

const AnimatedBackground = () => {
  const [currentView, setCurrentView] = useState(0)
  
  // Different stadium views/positions for animation - ensuring full coverage
  const stadiumViews = [
    {
      name: 'center-field',
      position: 'center center',
      scale: '110%',
      transform: 'scale(1.1) translate(0, 0)',
    },
    {
      name: 'zoomed-in',
      position: 'center bottom',
      scale: '130%',
      transform: 'scale(1.3) translate(0, -8%)',
    },
    {
      name: 'left-view',
      position: 'center center',
      scale: '125%',
      transform: 'scale(1.25) translate(8%, 0)',
    },
    {
      name: 'right-view',
      position: 'center center',
      scale: '125%',
      transform: 'scale(1.25) translate(-8%, 0)',
    },
    {
      name: 'panoramic',
      position: 'center center',
      scale: '115%',
      transform: 'scale(1.15) translate(0, 3%)',
    }
  ]

  // Cycle through views every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentView((prev) => (prev + 1) % stadiumViews.length)
    }, 8000)
    
    return () => clearInterval(interval)
  }, [])

  const currentStadiumView = stadiumViews[currentView]

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Animated Stadium Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* Main stadium image with smooth transitions - ensures full coverage */}
        <div 
          className="absolute inset-0 w-full h-full transition-all duration-[6000ms] ease-in-out"
          style={{
            backgroundImage: `url("/images/stadium.jpg")`,
            backgroundPosition: currentStadiumView.position,
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            transform: currentStadiumView.transform,
            minWidth: '100vw',
            minHeight: '100vh',
            width: '120%',
            height: '120%',
            left: '-10%',
            top: '-10%',
          }}
        >
          {/* Animated overlay layers */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/30 transition-opacity duration-[3000ms]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/50 transition-opacity duration-[3000ms]"></div>
        </div>
        
        {/* Parallax cloud layer */}
        <div className="absolute inset-0 opacity-30">
          <div 
            className="absolute inset-0 bg-gradient-to-r from-white/10 via-transparent to-white/5 animate-float"
            style={{animationDuration: '20s'}}
          ></div>
        </div>
        
        {/* Moving light effects */}
        <div className="absolute inset-0">
          {[...Array(3)].map((_, i) => (
            <div
              key={`light-${i}`}
              className="absolute w-96 h-96 bg-white/5 rounded-full blur-3xl animate-float"
              style={{
                left: `${20 + i * 30}%`,
                top: `${10 + i * 20}%`,
                animationDelay: `${i * 3}s`,
                animationDuration: `${15 + i * 5}s`,
              }}
            ></div>
          ))}
        </div>
        
        {/* Stadium atmosphere particles */}
        <div className="absolute inset-0">
          {[...Array(12)].map((_, i) => (
            <div
              key={`particle-${i}`}
              className="absolute w-1 h-1 bg-white/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${10 + Math.random() * 8}s`,
              }}
            ></div>
          ))}
        </div>
        
        {/* Dynamic vignette that pulses */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/40 animate-pulse" style={{animationDuration: '12s'}}></div>
        
        {/* Camera movement indicator dots */}
        <div className="absolute bottom-8 right-8 flex space-x-2 z-10">
          {stadiumViews.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-1000 ${
                index === currentView 
                  ? 'bg-white/90 scale-125 shadow-lg' 
                  : 'bg-white/40 hover:bg-white/60'
              }`}
            ></div>
          ))}
        </div>
      </div>
      
      {/* Subtle floating particles for depth */}
      <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${8 + Math.random() * 4}s`,
            }}
          ></div>
        ))}
      </div>
      
      {/* Subtle vignette effect */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/40"></div>
    </div>
  )
}

export default AnimatedBackground