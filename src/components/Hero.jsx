import React from 'react'
import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
  const navigate = useNavigate()

  const handleStartJourney = () => {
    navigate('/features')
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 lg:px-8 pt-20">
      <div className="max-w-7xl mx-auto w-full z-10">
        
        {/* Centered content */}
        <div className="max-w-6xl mx-auto text-center space-y-12">
          
          {/* Main Quote */}
          <div className="space-y-8">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white animate-fade-in font-heading tracking-tight text-element">
              <span className="block animate-slide-up font-bold text-shadow-lg">Train Your Body</span>
              <span className="block animate-slide-up font-bold meditation-zone text-shadow-lg" style={{animationDelay: '0.2s'}}>Calm Your Mind</span>
              <span className="block animate-slide-up font-bold text-shadow-lg" style={{animationDelay: '0.4s'}}>
                Elevate Your Life
              </span>
            </h1>
          </div>

          {/* CTA Button */}
          <div className="animate-slide-up" style={{animationDelay: '0.6s'}}>
            <button
              onClick={handleStartJourney}
              className="group relative inline-flex items-center justify-center px-8 py-4 md:px-12 md:py-6 text-lg md:text-xl font-semibold font-heading text-white bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 rounded-xl overflow-hidden transition-all duration-700 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/30 active:scale-95 tracking-wide clickable transform hover:rotate-1 hover:-rotate-1"
            >
              {/* Animated background waves */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-all duration-700 animate-pulse"></div>
              
              {/* Floating particles effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute top-2 left-4 w-1 h-1 bg-white rounded-full animate-ping" style={{animationDelay: '0s'}}></div>
                <div className="absolute top-4 right-6 w-1 h-1 bg-white rounded-full animate-ping" style={{animationDelay: '0.3s'}}></div>
                <div className="absolute bottom-3 left-8 w-1 h-1 bg-white rounded-full animate-ping" style={{animationDelay: '0.6s'}}></div>
              </div>
              
              {/* Button content */}
              <span className="relative flex items-center space-x-3 z-10 group-hover:scale-105 transition-transform duration-300">
                <span className="font-medium">Explore Journey</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 group-hover:scale-110 transition-all duration-300" />
              </span>
              
              {/* Shimmer effect */}
              <div className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-700"></div>
              
              {/* Border glow */}
              <div className="absolute inset-0 rounded-xl border-2 border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero