import React from 'react'

const Features = () => {
  // Feature sections data
  const featureSections = [
    {
      title: "Meet Your AI Teachers",
      icon: "🤖",
      description: "Discover your personal AI fitness mentors including a Yoga Corrector that perfects your poses in real-time and a Meditation Guru that guides your breathing with live counters to achieve inner peace and focus.",
      color: "from-purple-500 to-pink-500",
      features: ["Yoga Corrector", "Meditation Guru", "Posture Tracker"]
    },
    {
      title: "Smart Fitness Guides",
      icon: "🎯",
      description: "Intelligent workout and nutrition planning powered by AI. Get personalized workout routines based on your fitness level and custom meal plans that fuel your transformation journey.",
      color: "from-orange-500 to-red-500",
      features: ["AI Workout Planner", "Meal Planner", "Goal Tracker"]
    },
    {
      title: "Health Essentials",
      icon: "📊",
      description: "Essential health tracking tools including BMI calculator and AI-powered calorie burn estimation to monitor your physical wellness and progress.",
      color: "from-green-500 to-teal-500",
      features: ["BMI Calculator", "Calorie Tracker", "Progress Monitor"]
    },
    {
      title: "Daily Journal",
      icon: "📔",
      description: "Your personal wellness diary to track workouts, meals, emotions, and mindful reflections. Document your fitness journey and celebrate daily victories.",
      color: "from-indigo-500 to-purple-500",
      features: ["Workout Log", "Meal Tracker", "Mood Monitor", "Progress Notes"]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Features Sections */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featureSections.map((section, sectionIndex) => (
            <div 
              key={section.title} 
              className="group relative bg-white rounded-3xl p-8 md:p-10 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 border border-gray-100 animate-slide-up"
              style={{animationDelay: `${sectionIndex * 0.1}s`}}
            >
              {/* Gradient Background Accent */}
              <div className={`absolute inset-0 bg-gradient-to-br ${section.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl`}></div>
              
              {/* Section Icon */}
              <div className="text-center mb-6">
                <div className="relative inline-block">
                  <div className={`absolute inset-0 bg-gradient-to-r ${section.color} rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 scale-125`}></div>
                  <div className="relative text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {section.icon}
                  </div>
                </div>
              </div>

              {/* Section Content */}
              <div className="text-center relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold font-heading text-gray-900 mb-6 group-hover:text-gray-800 transition-colors duration-300">
                  {section.title}
                </h2>
                <p className="text-gray-600 font-body leading-relaxed text-base mb-6 group-hover:text-gray-700 transition-colors duration-300">
                  {section.description}
                </p>

                {/* Features List */}
                <div className="flex flex-wrap justify-center gap-2 mb-6">
                  {section.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className={`px-3 py-1 text-sm font-medium bg-gradient-to-r ${section.color} text-white rounded-full shadow-sm`}
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Action Button */}
                <button className={`px-6 py-3 bg-gradient-to-r ${section.color} text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 clickable`}>
                  Explore Features
                </button>
              </div>

              {/* Hover Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${section.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl blur-xl scale-110`}></div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 py-16 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl md:text-4xl font-bold font-heading text-white mb-6">
            Ready to Transform Your Fitness Journey?
          </h3>
          <p className="text-xl text-white/90 font-body mb-8 leading-relaxed">
            Join thousands of users who've already discovered the power of AI-driven fitness coaching
          </p>
          <button className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold font-heading text-white bg-white/20 backdrop-blur-sm rounded-xl border border-white/30 hover:bg-white/30 hover:scale-105 transition-all duration-300 clickable">
            <span className="relative z-10">Get Started Today</span>
            <div className="absolute inset-0 bg-white/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Features
