import React from 'react'
import { useNavigate } from 'react-router-dom'
import { UniAvatar, NobiAvatar } from './AIInstructorIcons'

const Teachers = () => {
  const navigate = useNavigate()
    // AI Teachers data
    const teachers = [
      {
        name: "Unni",
        role: "Your AI Yoga Instructor",
        description: "Unni is your personal AI yoga mentor, guiding you through correct postures, balance, and breathing alignment for a healthier body.",
        icon: UniAvatar,
        color: "from-purple-500 to-pink-500"
      },
      {
        name: "Nobi", 
        role: "Your AI Meditation Instructor",
        description: "Nobi is your AI meditation coach, helping you master calm breathing, mindfulness, and stress relief.",
        icon: NobiAvatar,
        color: "from-green-500 to-teal-500"
      }
    ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-blue-600">
      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-20">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-6 tracking-tight animate-fade-in">
            Meet Your AI Teachers
          </h1>
          <p className="text-xl md:text-2xl text-white/80 font-body max-w-3xl mx-auto leading-relaxed">
            Your personal AI mentors are here to guide your wellness journey
          </p>
        </div>

        {/* Teachers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {teachers.map((teacher, index) => (
            <div
              key={teacher.name}
              className="group relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-10 border border-white/20 hover:border-white/40 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 shadow-2xl hover:shadow-3xl animate-slide-up"
              style={{animationDelay: `${index * 0.2}s`}}
            >
              {/* Gradient Background Accent */}
              <div className={`absolute inset-0 bg-gradient-to-br ${teacher.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`}></div>
              
                      {/* Teacher Icon */}
                      <div className="text-center mb-8">
                        <div className="relative inline-block">
                          <div className={`absolute inset-0 bg-gradient-to-r ${teacher.color} rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 scale-150`}></div>
                          <div className="relative transform group-hover:scale-110 transition-transform duration-500 flex justify-center">
                            <teacher.icon className="w-32 h-32 md:w-40 md:h-40" />
                          </div>
                        </div>
                      </div>

              {/* Teacher Content */}
              <div className="text-center relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-2 group-hover:text-white/90 transition-colors duration-300">
                  {teacher.name}
                </h2>
                <h3 className="text-xl md:text-2xl font-semibold font-heading text-white/80 mb-6 group-hover:text-white/70 transition-colors duration-300">
                  {teacher.role}
                </h3>
                <p className="text-white/70 font-body leading-relaxed text-base md:text-lg group-hover:text-white/60 transition-colors duration-300">
                  {teacher.description}
                </p>
              </div>

              {/* Action Button */}
              <div className="text-center mt-8">
                <button 
                  onClick={(e) => {
                    console.log('Button clicked for:', teacher.name)
                    e.preventDefault()
                    e.stopPropagation()
                    
                            if (teacher.name === "Unni") {
                      console.log('Navigating to /yoga...')
                      navigate('/yoga')
                    } else if (teacher.name === "Nobi") {
                      console.log('Navigating to /meditation...')
                      navigate('/meditation')
                    } else {
                      alert(`${teacher.name}'s program coming soon! 🧘‍♂️`)
                    }
                  }}
                  className={`px-8 py-4 bg-gradient-to-r ${teacher.color} text-white font-semibold font-heading rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 clickable backdrop-blur-sm relative z-20`}
                >
                  Start Training with {teacher.name}
                </button>
              </div>

              {/* Hover Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${teacher.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl blur-xl scale-110`}></div>
              
              {/* Floating particles effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden rounded-3xl">
                <div className="absolute top-4 left-6 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{animationDelay: '0s'}}></div>
                <div className="absolute top-8 right-8 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
                <div className="absolute bottom-6 left-8 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
                <div className="absolute bottom-4 right-6 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{animationDelay: '1.5s'}}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <h3 className="text-2xl md:text-3xl font-bold font-heading text-white mb-4">
              Ready to Begin Your Journey?
            </h3>
            <p className="text-white/80 font-body mb-6 text-lg">
              Choose your AI mentor and start transforming your wellness today
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-white/20 to-white/10 text-white font-semibold font-heading rounded-xl hover:from-white/30 hover:to-white/20 transition-all duration-300 hover:scale-105 clickable backdrop-blur-sm border border-white/30">
              Explore All Features
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Teachers
