import React, { useState } from 'react'
import { X, User, Mail, Phone, MapPin, Calendar, Edit, Camera, Trophy, Activity, Target, Zap } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const UserProfile = ({ isOpen, onClose }) => {
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    name: user?.email?.split('@')[0] || 'Fitness Enthusiast',
    email: user?.email || 'user@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    joinDate: 'January 2024',
    bio: 'Passionate about fitness and wellness. Love trying new workouts and sharing my journey!',
    goals: 'Build strength, improve flexibility, and maintain a healthy lifestyle',
    experience: 'Intermediate',
    preferredWorkouts: ['Yoga', 'Weight Training', 'Cardio']
  })

  const [stats] = useState({
    workoutsCompleted: 45,
    streakDays: 12,
    totalHours: 38,
    favoriteExercise: 'Bicep Curls'
  })

  const handleSave = () => {
    setIsEditing(false)
    // Here you would typically save to backend
    console.log('Profile saved:', profileData)
  }

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 w-full max-w-4xl max-h-[90vh] overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <User className="w-8 h-8" />
              <div>
                <h1 className="text-3xl font-bold font-heading">My Profile</h1>
                <p className="text-purple-100 font-body">Manage your fitness journey</p>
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
        <div className="p-8 overflow-y-auto" style={{maxHeight: 'calc(90vh - 200px)'}}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Profile Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Avatar and Basic Info */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200">
                <div className="flex items-start space-x-6">
                  <div className="relative">
                    <div className="w-24 h-24 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold text-3xl">
                      {profileData.name[0]?.toUpperCase()}
                    </div>
                    <button className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg border border-gray-200 hover:scale-110 transition-transform duration-200">
                      <Camera className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-2xl font-bold text-gray-900">{profileData.name}</h2>
                      <button
                        onClick={() => setIsEditing(!isEditing)}
                        className="flex items-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-xl hover:bg-purple-600 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                        <span>{isEditing ? 'Cancel' : 'Edit'}</span>
                      </button>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Mail className="w-5 h-5 text-purple-600" />
                        <span className="text-gray-700">{profileData.email}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Phone className="w-5 h-5 text-purple-600" />
                        {isEditing ? (
                          <input
                            type="text"
                            value={profileData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            className="border border-gray-300 rounded-lg px-3 py-1 text-sm"
                          />
                        ) : (
                          <span className="text-gray-700">{profileData.phone}</span>
                        )}
                      </div>
                      <div className="flex items-center space-x-3">
                        <MapPin className="w-5 h-5 text-purple-600" />
                        {isEditing ? (
                          <input
                            type="text"
                            value={profileData.location}
                            onChange={(e) => handleInputChange('location', e.target.value)}
                            className="border border-gray-300 rounded-lg px-3 py-1 text-sm"
                          />
                        ) : (
                          <span className="text-gray-700">{profileData.location}</span>
                        )}
                      </div>
                      <div className="flex items-center space-x-3">
                        <Calendar className="w-5 h-5 text-purple-600" />
                        <span className="text-gray-700">Joined {profileData.joinDate}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bio and Goals */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">About Me</h3>
                  {isEditing ? (
                    <textarea
                      value={profileData.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                      rows={4}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm resize-none"
                      placeholder="Tell us about yourself..."
                    />
                  ) : (
                    <p className="text-gray-600 leading-relaxed">{profileData.bio}</p>
                  )}
                </div>

                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Fitness Goals</h3>
                  {isEditing ? (
                    <textarea
                      value={profileData.goals}
                      onChange={(e) => handleInputChange('goals', e.target.value)}
                      rows={4}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm resize-none"
                      placeholder="What are your fitness goals?"
                    />
                  ) : (
                    <p className="text-gray-600 leading-relaxed">{profileData.goals}</p>
                  )}
                </div>
              </div>

              {/* Fitness Preferences */}
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Fitness Preferences</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
                    {isEditing ? (
                      <select
                        value={profileData.experience}
                        onChange={(e) => handleInputChange('experience', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                      </select>
                    ) : (
                      <p className="text-gray-600">{profileData.experience}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Workouts</label>
                    <div className="flex flex-wrap gap-2">
                      {profileData.preferredWorkouts.map((workout, index) => (
                        <span key={index} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-medium">
                          {workout}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Save Button */}
              {isEditing && (
                <div className="flex justify-end">
                  <button
                    onClick={handleSave}
                    className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105"
                  >
                    Save Changes
                  </button>
                </div>
              )}
            </div>

            {/* Stats Sidebar */}
            <div className="space-y-6">
              {/* Fitness Stats */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
                <h3 className="text-lg font-bold text-blue-900 mb-4 flex items-center space-x-2">
                  <Trophy className="w-5 h-5" />
                  <span>Fitness Stats</span>
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Activity className="w-5 h-5 text-blue-600" />
                      <span className="text-sm text-blue-800">Workouts</span>
                    </div>
                    <span className="font-bold text-blue-900">{stats.workoutsCompleted}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Zap className="w-5 h-5 text-orange-500" />
                      <span className="text-sm text-blue-800">Streak</span>
                    </div>
                    <span className="font-bold text-blue-900">{stats.streakDays} days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Target className="w-5 h-5 text-green-500" />
                      <span className="text-sm text-blue-800">Hours</span>
                    </div>
                    <span className="font-bold text-blue-900">{stats.totalHours}h</span>
                  </div>
                </div>
              </div>

              {/* Achievements */}
              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 border border-yellow-200">
                <h3 className="text-lg font-bold text-orange-900 mb-4">Recent Achievements</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 bg-white rounded-lg p-3">
                    <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                      <Trophy className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">10-Day Streak</p>
                      <p className="text-xs text-gray-500">Consistency Champion</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 bg-white rounded-lg p-3">
                    <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center">
                      <Activity className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">50 Workouts</p>
                      <p className="text-xs text-gray-500">Fitness Enthusiast</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 bg-white rounded-lg p-3">
                    <div className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center">
                      <Target className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Goal Crusher</p>
                      <p className="text-xs text-gray-500">Completed first program</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full text-left px-4 py-3 bg-purple-50 text-purple-700 rounded-xl hover:bg-purple-100 transition-colors">
                    View Workout History
                  </button>
                  <button className="w-full text-left px-4 py-3 bg-blue-50 text-blue-700 rounded-xl hover:bg-blue-100 transition-colors">
                    Update Goals
                  </button>
                  <button className="w-full text-left px-4 py-3 bg-green-50 text-green-700 rounded-xl hover:bg-green-100 transition-colors">
                    Share Progress
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserProfile
