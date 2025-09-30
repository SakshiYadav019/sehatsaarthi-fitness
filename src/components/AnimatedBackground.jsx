import React, { useState, useEffect } from 'react'
import Lottie from 'lottie-react'
import { Dumbbell, Brain, Heart, BookOpen, Flower2, Activity, Target, Zap } from 'lucide-react'

const AnimatedBackground = () => {
  const [currentRotation, setCurrentRotation] = useState(0)
  const [mandalaData, setMandalaData] = useState(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRotation(prev => (prev + 0.1) % 360)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  // Load Lottie animation
  useEffect(() => {
    fetch('/animations/mandala.json')
      .then(response => response.json())
      .then(data => setMandalaData(data))
      .catch(error => console.log('Lottie animation not found, using fallback'))
  }, [])

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden -z-10">
      {/* Animated Mandala Background */}
      <div className="absolute inset-0">
        {/* Main Mandala Image with Slow Rotation */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-1000 ease-linear"
          style={{
            backgroundImage: 'url(/images/mandala-bg.jpg)',
            backgroundSize: '120%',
            backgroundPosition: 'center center',
            transform: `rotate(${currentRotation * 0.1}deg) scale(1.1)`,
            filter: 'brightness(0.7) saturate(1.3) contrast(1.1)'
          }}
        />

        {/* Overlay Mandala with Counter Rotation */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-1000 ease-linear opacity-30"
          style={{
            backgroundImage: 'url(/images/mandala-bg.jpg)',
            backgroundSize: '100%',
            backgroundPosition: 'center center',
            transform: `rotate(${-currentRotation * 0.15}deg) scale(1.05)`,
            filter: 'brightness(0.9) saturate(1.5) hue-rotate(30deg)',
            mixBlendMode: 'overlay'
          }}
        />

        {/* Subtle Pulsing Overlay */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center animate-pulse"
          style={{
            backgroundImage: 'url(/images/mandala-bg.jpg)',
            backgroundSize: '80%',
            backgroundPosition: 'center center',
            opacity: 0.15,
            filter: 'brightness(1.2) saturate(2) hue-rotate(60deg)',
            mixBlendMode: 'screen',
            animationDuration: '8s'
          }}
        />
      </div>

      {/* Floating Fitness Icons */}
      <div className="absolute inset-0">
        {/* Dumbbells - Strength Training */}
        {[...Array(6)].map((_, i) => (
          <div
            key={`dumbbell-${i}`}
            className="absolute opacity-20 text-blue-400"
            style={{
              left: `${10 + (i * 15)}%`,
              top: `${15 + (i % 3) * 25}%`,
              animationDelay: `${i * 1.2}s`,
              transform: `translateY(${Math.sin(i + currentRotation * 0.01) * 30}px) rotate(${currentRotation * 0.5 + i * 45}deg)`,
              filter: 'drop-shadow(0 0 4px rgba(59, 130, 246, 0.3))'
            }}
          >
            <Dumbbell className="w-6 h-6 animate-pulse" style={{ animationDuration: `${3 + (i % 2)}s` }} />
          </div>
        ))}

        {/* Meditation/Brain Icons - Mental Wellness */}
        {[...Array(5)].map((_, i) => (
          <div
            key={`meditation-${i}`}
            className="absolute opacity-15 text-purple-400"
            style={{
              left: `${20 + (i * 18)}%`,
              top: `${25 + (i % 2) * 35}%`,
              animationDelay: `${i * 1.5}s`,
              transform: `translateY(${Math.cos(i + currentRotation * 0.008) * 25}px) rotate(${-currentRotation * 0.3 + i * 60}deg)`,
              filter: 'drop-shadow(0 0 4px rgba(147, 51, 234, 0.3))'
            }}
          >
            {i % 2 === 0 ? (
              <Brain className="w-5 h-5 animate-pulse" style={{ animationDuration: `${4 + (i % 3)}s` }} />
            ) : (
              <Flower2 className="w-5 h-5 animate-pulse" style={{ animationDuration: `${4 + (i % 3)}s` }} />
            )}
          </div>
        ))}

        {/* Yoga/Heart Icons - Cardio & Flexibility */}
        {[...Array(7)].map((_, i) => (
          <div
            key={`yoga-${i}`}
            className="absolute opacity-18 text-green-400"
            style={{
              left: `${8 + (i * 13)}%`,
              top: `${10 + (i % 4) * 22}%`,
              animationDelay: `${i * 0.8}s`,
              transform: `translateY(${Math.sin(i + currentRotation * 0.015) * 20}px) rotate(${currentRotation * 0.4 + i * 30}deg)`,
              filter: 'drop-shadow(0 0 4px rgba(34, 197, 94, 0.3))'
            }}
          >
            {i % 3 === 0 ? (
              <Heart className="w-5 h-5 animate-pulse" style={{ animationDuration: `${2.5 + (i % 2)}s` }} />
            ) : i % 3 === 1 ? (
              <Activity className="w-5 h-5 animate-pulse" style={{ animationDuration: `${2.5 + (i % 2)}s` }} />
            ) : (
              <Zap className="w-4 h-4 animate-pulse" style={{ animationDuration: `${2.5 + (i % 2)}s` }} />
            )}
          </div>
        ))}

        {/* Journal/Goals Icons - Progress Tracking */}
        {[...Array(4)].map((_, i) => (
          <div
            key={`journal-${i}`}
            className="absolute opacity-16 text-orange-400"
            style={{
              left: `${25 + (i * 20)}%`,
              top: `${30 + (i % 2) * 40}%`,
              animationDelay: `${i * 2}s`,
              transform: `translateY(${Math.cos(i + currentRotation * 0.012) * 35}px) rotate(${-currentRotation * 0.2 + i * 90}deg)`,
              filter: 'drop-shadow(0 0 4px rgba(251, 146, 60, 0.3))'
            }}
          >
            {i % 2 === 0 ? (
              <BookOpen className="w-5 h-5 animate-pulse" style={{ animationDuration: `${3.5 + (i % 2)}s` }} />
            ) : (
              <Target className="w-5 h-5 animate-pulse" style={{ animationDuration: `${3.5 + (i % 2)}s` }} />
            )}
          </div>
        ))}

        {/* Additional Small Fitness Elements */}
        {[...Array(8)].map((_, i) => (
          <div
            key={`extra-${i}`}
            className="absolute opacity-12"
            style={{
              left: `${5 + (i * 11)}%`,
              top: `${5 + (i % 5) * 18}%`,
              animationDelay: `${i * 0.6}s`,
              transform: `translateY(${Math.sin(i + currentRotation * 0.02) * 15}px) scale(${0.7 + Math.sin(i) * 0.2})`,
              color: ['#60A5FA', '#A78BFA', '#34D399', '#FBBF24'][i % 4],
              filter: 'drop-shadow(0 0 2px rgba(255, 255, 255, 0.2))'
            }}
          >
            {/* Rotating between different small icons */}
            {i % 4 === 0 && <div className="w-2 h-2 bg-current rounded-full animate-ping" />}
            {i % 4 === 1 && <div className="w-1 h-3 bg-current rounded-full animate-pulse" />}
            {i % 4 === 2 && <div className="w-3 h-1 bg-current rounded-full animate-pulse" />}
            {i % 4 === 3 && <div className="w-2 h-2 bg-current rotate-45 animate-spin" style={{ animationDuration: '8s' }} />}
          </div>
        ))}
      </div>

      {/* Subtle Lottie Mandala Animation */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative w-full h-full max-w-screen-lg max-h-screen-lg">
          {mandalaData ? (
            <Lottie
              animationData={mandalaData}
              loop={true}
              autoplay={true}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 'min(80vw, 80vh)',
                height: 'min(80vw, 80vh)',
                opacity: 0.15,
                filter: 'blur(0.5px)',
                zIndex: 1
              }}
            />
          ) : (
            // Fallback CSS Animation
            <div 
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-10"
              style={{
                width: 'min(80vw, 80vh)',
                height: 'min(80vw, 80vh)',
                animation: 'mandalaRotate 20s linear infinite'
              }}
            >
              <div className="relative w-full h-full">
                {/* Outer mandala ring */}
                <div 
                  className="absolute inset-0 border-2 border-blue-400/30 rounded-full animate-pulse"
                  style={{
                    animationDuration: '6s',
                    borderStyle: 'dashed',
                    borderSpacing: '10px'
                  }}
                ></div>
                
                {/* Middle mandala ring */}
                <div 
                  className="absolute inset-8 border border-purple-400/40 rounded-full"
                  style={{
                    animation: 'mandalaRotate 15s linear infinite reverse',
                    borderStyle: 'dotted'
                  }}
                ></div>
                
                {/* Inner mandala elements */}
                <div className="absolute inset-16 flex items-center justify-center">
                  <div 
                    className="w-full h-full border border-indigo-400/20 rounded-full animate-pulse"
                    style={{
                      animationDuration: '8s',
                      animation: 'mandalaScale 10s ease-in-out infinite'
                    }}
                  ></div>
                </div>

                {/* Central mandala point */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full animate-pulse"></div>
                
                {/* Mandala petals */}
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-1/2 left-1/2 w-1 h-8 bg-gradient-to-t from-blue-300/10 to-transparent origin-bottom"
                    style={{
                      transform: `translate(-50%, -100%) rotate(${i * 45}deg)`,
                      animation: `mandalaPulse 4s ease-in-out infinite`,
                      animationDelay: `${i * 0.5}s`
                    }}
                  ></div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Enhanced Golden Glow Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/3 to-indigo-500/5" />
      
      {/* Dynamic Radial Gradient for Depth */}
      <div 
        className="absolute inset-0 transition-opacity duration-2000"
        style={{
          background: `radial-gradient(circle at ${50 + Math.sin(currentRotation * 0.01) * 10}% ${50 + Math.cos(currentRotation * 0.01) * 10}%, transparent 0%, transparent 60%, rgba(0,0,0,0.3) 100%)`,
          opacity: 0.8
        }}
      />

      {/* Text Readability Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-transparent to-black/30" />
    </div>
  )
}

export default AnimatedBackground

// Add CSS keyframes for fallback animation (only if document exists)
if (typeof document !== 'undefined') {
  const style = document.createElement('style')
  style.textContent = `
    @keyframes mandalaRotate {
      from { transform: translate(-50%, -50%) rotate(0deg); }
      to { transform: translate(-50%, -50%) rotate(360deg); }
    }
    
    @keyframes mandalaScale {
      0%, 100% { transform: scale(1); opacity: 0.1; }
      50% { transform: scale(1.1); opacity: 0.2; }
    }
    
    @keyframes mandalaPulse {
      0%, 100% { opacity: 0.05; transform: translate(-50%, -100%) scaleY(1); }
      50% { opacity: 0.15; transform: translate(-50%, -100%) scaleY(1.3); }
    }
  `
  if (!document.head.querySelector('style[data-mandala-styles]')) {
    style.setAttribute('data-mandala-styles', 'true')
    document.head.appendChild(style)
  }
}