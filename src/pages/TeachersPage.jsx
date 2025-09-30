import React, { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Teachers from '../components/Teachers'
import { SehatSarthiLogoLight } from '../components/SehatSarthiLogo'
import SweatShare from '../components/SweatShare'

const TeachersPage = () => {
  const navigate = useNavigate()
  const [showSweatShare, setShowSweatShare] = useState(false)

  const handleGoBack = () => {
    navigate('/features')
  }

  return (
    <>
    <div className="min-h-screen">
      {/* Navigation Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Back Button */}
            <button
              onClick={handleGoBack}
              className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors duration-300 font-heading font-semibold clickable group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
              <span>Back to Features</span>
            </button>

            {/* Logo */}
            <SehatSarthiLogoLight className="w-10 h-10" />

                    {/* Right Section - SweatShare and Profile */}
                    <div className="flex items-center space-x-6">
                      <button 
                        onClick={() => setShowSweatShare(true)}
                        className="text-white/80 hover:text-white transition-colors duration-300 font-heading font-semibold clickable"
                      >
                        SweatShare
                      </button>
              <button className="flex items-center justify-center w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full transition-all duration-300 clickable border border-white/30">
                <div className="w-6 h-6 bg-white/80 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Teachers Content */}
      <div className="pt-20">
        <Teachers />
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

export default TeachersPage
