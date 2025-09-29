import React, { useState, useEffect } from 'react'
import { Heart, User } from 'lucide-react'

const Header = () => {
  const [streak, setStreak] = useState(7)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
            <header 
              className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
                isScrolled 
                  ? 'bg-white/20 backdrop-blur-lg border-b border-white/20' 
                  : 'bg-white/10 backdrop-blur-sm'
              }`}
            >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center space-x-3 animate-fade-in">
            <div className="relative">
              <Heart 
                className="w-8 h-8 text-red-500 animate-pulse" 
                fill="currentColor"
              />
            </div>
            <div className="text-2xl md:text-3xl font-bold font-heading text-white tracking-tight">
              SehatSarthi
            </div>
          </div>

                  {/* Right Section */}
                  <div className="flex items-center space-x-6 animate-fade-in">
                    
                    {/* Community Link */}
                    <button className="text-white hover:text-blue-300 transition-colors duration-300 font-heading font-semibold clickable">
                      Community
                    </button>

                    {/* Profile Button */}
                    <button 
                      className="flex items-center justify-center w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all duration-300 group border border-white/20 hover:border-white/40 clickable"
                      onClick={() => {
                        alert('Profile coming soon! 🚀')
                      }}
                    >
                      <User className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </button>
                  </div>
        </div>
      </div>
    </header>
  )
}

export default Header