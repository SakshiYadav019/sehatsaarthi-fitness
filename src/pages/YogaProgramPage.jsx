import React, { useState } from 'react'
import { ArrowLeft, Home } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import YogaProgram from '../components/YogaProgram'
import { SehatSarthiLogoDark } from '../components/SehatSarthiLogo'
import SweatShare from '../components/SweatShare'

const YogaProgramPage = () => {
  const navigate = useNavigate()
  const [showSweatShare, setShowSweatShare] = useState(false)

  const handleGoBack = () => {
    navigate('/teachers')
  }

  const handleGoHome = () => {
    navigate('/')
  }

  return (
    <>
    <div className="min-h-screen">
      {/* Navigation Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Back Button */}
            <button
              onClick={handleGoBack}
              className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors duration-300 font-heading font-semibold clickable group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
              <span>Back to Teachers</span>
            </button>

            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="text-2xl">🧘</div>
              <div className="text-xl font-bold font-heading text-white">
                Yoga with Unni
              </div>
            </div>

            {/* Home Button */}
            <button
              onClick={handleGoHome}
              className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors duration-300 font-heading font-semibold clickable group"
            >
              <Home className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              <span>Home</span>
            </button>
          </div>
        </div>
      </div>

      {/* Yoga Program Content */}
      <div className="pt-16">
        <YogaProgram />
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

export default YogaProgramPage
