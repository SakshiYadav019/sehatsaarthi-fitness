import React, { useState, useEffect } from 'react'
import { User, LogOut, Settings, Edit } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { SehatSarthiLogoLight } from './SehatSarthiLogo'
import SweatShare from './SweatShare'
import LanguageSelector from './LanguageSelector'
import UserProfile from './UserProfile'
import UserSettings from './UserSettings'
import { useLanguage } from '../context/LanguageContext'

const Header = () => {
  const [streak, setStreak] = useState(7)
  const [isScrolled, setIsScrolled] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showSweatShare, setShowSweatShare] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const { user, logout } = useAuth()
  const { t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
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
          <div className="animate-fade-in">
            <SehatSarthiLogoLight className="w-10 h-10 md:w-12 md:h-12" />
          </div>

                  {/* Right Section */}
                  <div className="flex items-center space-x-6 animate-fade-in">
                    
                    {/* Language Selector */}
                    <LanguageSelector />
                    
                    {/* SweatShare Link */}
                    <button 
                      onClick={() => setShowSweatShare(true)}
                      className="text-white hover:text-blue-300 transition-colors duration-300 font-heading font-semibold clickable"
                    >
                      {t('sweatshare')}
                    </button>

                    {/* User Profile Menu */}
                    <div className="relative">
                      <button 
                        className="flex items-center justify-center w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all duration-300 group border border-white/20 hover:border-white/40 clickable"
                        onClick={() => setShowUserMenu(!showUserMenu)}
                      >
                        <User className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </button>

                      {/* Enhanced User Dropdown Menu */}
                      {showUserMenu && (
                        <div className="absolute right-0 top-full mt-2 w-64 bg-white/90 backdrop-blur-lg rounded-xl shadow-2xl border border-white/20 overflow-hidden z-50 animate-slide-up">
                          {/* User Info Header */}
                          <div className="p-4 border-b border-gray-200/50 bg-gradient-to-r from-purple-50/50 to-pink-50/50">
                            <div className="flex items-center space-x-3">
                              <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold text-lg">
                                {user?.email?.[0]?.toUpperCase() || 'U'}
                              </div>
                              <div>
                                <p className="font-semibold text-gray-800 font-heading">{user?.email?.split('@')[0] || 'User'}</p>
                                <p className="text-sm text-gray-600 font-body">{user?.email}</p>
                              </div>
                            </div>
                          </div>

                          {/* Menu Items */}
                          <div className="py-2">
                            <button
                              onClick={() => {
                                setShowProfile(true)
                                setShowUserMenu(false)
                              }}
                              className="w-full px-4 py-3 text-left hover:bg-purple-50 transition-colors duration-200 flex items-center space-x-3 text-gray-700 group clickable"
                            >
                              <User className="w-5 h-5 text-purple-600 group-hover:scale-110 transition-transform duration-200" />
                              <span className="font-medium">My Profile</span>
                            </button>
                            
                            <button
                              onClick={() => {
                                setShowSettings(true)
                                setShowUserMenu(false)
                              }}
                              className="w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors duration-200 flex items-center space-x-3 text-gray-700 group clickable"
                            >
                              <Settings className="w-5 h-5 text-blue-600 group-hover:rotate-90 transition-transform duration-200" />
                              <span className="font-medium">Settings</span>
                            </button>

                            <div className="border-t border-gray-200/50 my-2"></div>
                            
                            <button
                              onClick={() => {
                                logout()
                                setShowUserMenu(false)
                              }}
                              className="w-full px-4 py-3 text-left hover:bg-red-50 transition-colors duration-200 flex items-center space-x-3 text-red-600 group clickable"
                            >
                              <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                              <span className="font-medium">{t('logout')}</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
        </div>
      </div>
    </header>

    {/* SweatShare Component */}
    <SweatShare 
      isOpen={showSweatShare} 
      onClose={() => setShowSweatShare(false)} 
    />

    {/* User Profile Modal */}
    <UserProfile 
      isOpen={showProfile} 
      onClose={() => setShowProfile(false)} 
    />

    {/* User Settings Modal */}
    <UserSettings 
      isOpen={showSettings} 
      onClose={() => setShowSettings(false)} 
    />
    </>
  )
}

export default Header