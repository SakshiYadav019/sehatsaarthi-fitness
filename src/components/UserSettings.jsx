import React, { useState } from 'react'
import { X, Settings, Bell, Shield, Palette, Globe, Volume2, Eye, Moon, Sun, Smartphone, Lock, Database } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const UserSettings = ({ isOpen, onClose }) => {
  const { language, setLanguage, t } = useLanguage()
  const [activeTab, setActiveTab] = useState('general')
  const [settings, setSettings] = useState({
    // General Settings
    theme: 'light',
    language: language,
    notifications: true,
    soundEffects: true,
    voiceGuidance: true,
    
    // Privacy Settings
    profileVisibility: 'public',
    dataSharing: false,
    analytics: true,
    
    // Workout Settings
    autoPlay: true,
    restTimers: true,
    formCorrections: true,
    repCounting: true,
    
    // Notification Settings
    workoutReminders: true,
    achievementAlerts: true,
    weeklyReports: true,
    socialUpdates: false
  })

  const handleSettingChange = (setting, value) => {
    setSettings(prev => ({
      ...prev,
      [setting]: value
    }))
    
    // Handle special cases
    if (setting === 'language') {
      setLanguage(value)
    }
  }

  const tabs = [
    { id: 'general', name: 'General', icon: Settings },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'privacy', name: 'Privacy', icon: Shield },
    { id: 'workout', name: 'Workout', icon: Volume2 }
  ]

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 w-full max-w-5xl max-h-[90vh] overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-6 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Settings className="w-8 h-8" />
              <div>
                <h1 className="text-3xl font-bold font-heading">Settings</h1>
                <p className="text-blue-100 font-body">Customize your SehatSarthi experience</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-3 bg-white/20 rounded-xl hover:bg-white/30 transition-colors group"
            >
              <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex h-[calc(90vh-200px)]">
          {/* Sidebar */}
          <div className="w-64 bg-gray-50 border-r border-gray-200 p-4">
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center space-x-3 ${
                    activeTab === tab.id
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span className="font-medium">{tab.name}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-8 overflow-y-auto">
            {activeTab === 'general' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">General Settings</h2>
                
                {/* Theme */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <Palette className="w-6 h-6 text-blue-600" />
                      <div>
                        <h3 className="font-semibold text-gray-900">Theme</h3>
                        <p className="text-sm text-gray-500">Choose your preferred theme</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-4">
                    <button
                      onClick={() => handleSettingChange('theme', 'light')}
                      className={`flex items-center space-x-2 px-4 py-3 rounded-xl border-2 transition-all ${
                        settings.theme === 'light'
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Sun className="w-5 h-5" />
                      <span>Light</span>
                    </button>
                    <button
                      onClick={() => handleSettingChange('theme', 'dark')}
                      className={`flex items-center space-x-2 px-4 py-3 rounded-xl border-2 transition-all ${
                        settings.theme === 'dark'
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Moon className="w-5 h-5" />
                      <span>Dark</span>
                    </button>
                    <button
                      onClick={() => handleSettingChange('theme', 'auto')}
                      className={`flex items-center space-x-2 px-4 py-3 rounded-xl border-2 transition-all ${
                        settings.theme === 'auto'
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Smartphone className="w-5 h-5" />
                      <span>Auto</span>
                    </button>
                  </div>
                </div>

                {/* Language */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <Globe className="w-6 h-6 text-green-600" />
                      <div>
                        <h3 className="font-semibold text-gray-900">Language</h3>
                        <p className="text-sm text-gray-500">Select your preferred language</p>
                      </div>
                    </div>
                  </div>
                  <select
                    value={settings.language}
                    onChange={(e) => handleSettingChange('language', e.target.value)}
                    className="w-full max-w-xs px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="en">English</option>
                    <option value="hi">हिन्दी (Hindi)</option>
                    <option value="es">Español (Spanish)</option>
                    <option value="ta">தமிழ் (Tamil)</option>
                    <option value="te">తెలుగు (Telugu)</option>
                    <option value="bn">বাংলা (Bengali)</option>
                    <option value="mr">मराठी (Marathi)</option>
                    <option value="gu">ગુજરાતી (Gujarati)</option>
                    <option value="kn">ಕನ್ನಡ (Kannada)</option>
                    <option value="ml">മലയാളം (Malayalam)</option>
                    <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
                  </select>
                </div>

                {/* Sound Settings */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                  <div className="flex items-center space-x-3 mb-4">
                    <Volume2 className="w-6 h-6 text-purple-600" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Sound & Voice</h3>
                      <p className="text-sm text-gray-500">Audio feedback settings</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700">Sound Effects</span>
                      <button
                        onClick={() => handleSettingChange('soundEffects', !settings.soundEffects)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          settings.soundEffects ? 'bg-blue-500' : 'bg-gray-300'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          settings.soundEffects ? 'translate-x-6' : 'translate-x-0.5'
                        }`}></div>
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700">Voice Guidance</span>
                      <button
                        onClick={() => handleSettingChange('voiceGuidance', !settings.voiceGuidance)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          settings.voiceGuidance ? 'bg-blue-500' : 'bg-gray-300'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          settings.voiceGuidance ? 'translate-x-6' : 'translate-x-0.5'
                        }`}></div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Notification Settings</h2>
                
                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">Workout Reminders</h3>
                        <p className="text-sm text-gray-500">Get notified about scheduled workouts</p>
                      </div>
                      <button
                        onClick={() => handleSettingChange('workoutReminders', !settings.workoutReminders)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          settings.workoutReminders ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          settings.workoutReminders ? 'translate-x-6' : 'translate-x-0.5'
                        }`}></div>
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">Achievement Alerts</h3>
                        <p className="text-sm text-gray-500">Celebrate your milestones and achievements</p>
                      </div>
                      <button
                        onClick={() => handleSettingChange('achievementAlerts', !settings.achievementAlerts)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          settings.achievementAlerts ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          settings.achievementAlerts ? 'translate-x-6' : 'translate-x-0.5'
                        }`}></div>
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">Weekly Reports</h3>
                        <p className="text-sm text-gray-500">Receive weekly progress summaries</p>
                      </div>
                      <button
                        onClick={() => handleSettingChange('weeklyReports', !settings.weeklyReports)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          settings.weeklyReports ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          settings.weeklyReports ? 'translate-x-6' : 'translate-x-0.5'
                        }`}></div>
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">Social Updates</h3>
                        <p className="text-sm text-gray-500">Get notified about friend activities</p>
                      </div>
                      <button
                        onClick={() => handleSettingChange('socialUpdates', !settings.socialUpdates)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          settings.socialUpdates ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          settings.socialUpdates ? 'translate-x-6' : 'translate-x-0.5'
                        }`}></div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Privacy & Security</h2>
                
                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Profile Visibility</h3>
                      <p className="text-sm text-gray-500 mb-4">Control who can see your profile and activities</p>
                      <select
                        value={settings.profileVisibility}
                        onChange={(e) => handleSettingChange('profileVisibility', e.target.value)}
                        className="w-full max-w-xs px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="public">Public</option>
                        <option value="friends">Friends Only</option>
                        <option value="private">Private</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">Data Sharing</h3>
                        <p className="text-sm text-gray-500">Share anonymized data to improve our services</p>
                      </div>
                      <button
                        onClick={() => handleSettingChange('dataSharing', !settings.dataSharing)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          settings.dataSharing ? 'bg-red-500' : 'bg-gray-300'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          settings.dataSharing ? 'translate-x-6' : 'translate-x-0.5'
                        }`}></div>
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">Analytics</h3>
                        <p className="text-sm text-gray-500">Help us improve by sharing usage analytics</p>
                      </div>
                      <button
                        onClick={() => handleSettingChange('analytics', !settings.analytics)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          settings.analytics ? 'bg-blue-500' : 'bg-gray-300'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          settings.analytics ? 'translate-x-6' : 'translate-x-0.5'
                        }`}></div>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Data Management */}
                <div className="bg-red-50 rounded-2xl p-6 border border-red-200">
                  <div className="flex items-center space-x-3 mb-4">
                    <Database className="w-6 h-6 text-red-600" />
                    <h3 className="font-semibold text-red-900">Data Management</h3>
                  </div>
                  <div className="space-y-3">
                    <button className="w-full text-left px-4 py-3 bg-white text-red-700 rounded-xl hover:bg-red-100 transition-colors border border-red-200">
                      Export My Data
                    </button>
                    <button className="w-full text-left px-4 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors">
                      Delete Account
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'workout' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Workout Preferences</h2>
                
                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">Auto-play Videos</h3>
                        <p className="text-sm text-gray-500">Automatically start exercise demonstration videos</p>
                      </div>
                      <button
                        onClick={() => handleSettingChange('autoPlay', !settings.autoPlay)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          settings.autoPlay ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          settings.autoPlay ? 'translate-x-6' : 'translate-x-0.5'
                        }`}></div>
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">Rest Timers</h3>
                        <p className="text-sm text-gray-500">Show countdown timers during rest periods</p>
                      </div>
                      <button
                        onClick={() => handleSettingChange('restTimers', !settings.restTimers)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          settings.restTimers ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          settings.restTimers ? 'translate-x-6' : 'translate-x-0.5'
                        }`}></div>
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">Form Corrections</h3>
                        <p className="text-sm text-gray-500">Get real-time AI feedback on exercise form</p>
                      </div>
                      <button
                        onClick={() => handleSettingChange('formCorrections', !settings.formCorrections)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          settings.formCorrections ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          settings.formCorrections ? 'translate-x-6' : 'translate-x-0.5'
                        }`}></div>
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">Rep Counting</h3>
                        <p className="text-sm text-gray-500">Automatic repetition counting during exercises</p>
                      </div>
                      <button
                        onClick={() => handleSettingChange('repCounting', !settings.repCounting)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          settings.repCounting ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          settings.repCounting ? 'translate-x-6' : 'translate-x-0.5'
                        }`}></div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="mt-8 flex justify-end">
              <button
                onClick={() => {
                  // Save settings logic here
                  console.log('Settings saved:', settings)
                  onClose()
                }}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                Save Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserSettings
