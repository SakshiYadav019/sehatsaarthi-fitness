import React, { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Features from '../components/Features'
import { SehatSarthiLogoDark } from '../components/SehatSarthiLogo'
import SweatShare from '../components/SweatShare'

const FeaturesPage = () => {
  const navigate = useNavigate()
  const [showSweatShare, setShowSweatShare] = useState(false)

  const handleGoBack = () => {
    navigate('/')
  }

  return (
    <>
    <div className="min-h-screen">
      {/* Navigation Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Left - Logo */}
            <SehatSarthiLogoDark className="w-10 h-10" />

                    {/* Right - SweatShare and Profile */}
                    <div className="flex items-center space-x-6">
                      <button 
                        onClick={() => setShowSweatShare(true)}
                        className="text-gray-700 hover:text-blue-600 transition-colors duration-300 font-heading font-semibold clickable"
                      >
                        SweatShare
                      </button>
              <button className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 rounded-full transition-all duration-300 clickable shadow-lg hover:shadow-xl group">
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Content */}
      <div className="pt-20">
        <Features />
      </div>
    </div>

    {/* SweatShare Component */}
    <SweatShare 
      isOpen={showSweatShare} 
      onClose={() => setShowSweatShare(false)} 
    />
    </>
  )
}

export default FeaturesPage
