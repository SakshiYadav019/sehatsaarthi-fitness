import React, { useState } from 'react'
import { Plus } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { 
  DailyJournalIcon, 
  WellnessIcon, 
  IdeasIcon, 
  StudyIcon, 
  TravelIcon, 
  DreamsIcon 
} from './JournalIcons'
import InteractiveDailyJournal from './InteractiveDailyJournal'

const DailyJournal = () => {
  const { t } = useLanguage()
  const [selectedNotebook, setSelectedNotebook] = useState(null)
  const [showInteractiveJournal, setShowInteractiveJournal] = useState(false)

  // Notebook data with GoodNotes-style covers
  const notebooks = [
    {
      id: 1,
      title: "Daily Journal",
      subtitle: "Everyday thoughts & reflections",
      color: "bg-gradient-to-br from-orange-100 via-amber-50 to-yellow-100",
      pattern: "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(251, 191, 36, 0.1) 10px, rgba(251, 191, 36, 0.1) 20px)",
      shadowColor: "shadow-amber-300/60",
      icon: DailyJournalIcon,
      borderColor: "border-amber-300/70",
      decoration: "leather",
      entries: 42
    },
    {
      id: 2,
      title: "Wellness & Fitness",
      subtitle: "Health goals & progress",
      color: "bg-gradient-to-br from-emerald-100 via-green-50 to-teal-100",
      pattern: "radial-gradient(circle at 20px 20px, rgba(16, 185, 129, 0.1) 1px, transparent 1px)",
      shadowColor: "shadow-emerald-300/60",
      icon: WellnessIcon,
      borderColor: "border-emerald-300/70",
      decoration: "leaves",
      entries: 28
    },
    {
      id: 3,
      title: "Ideas & Creativity",
      subtitle: "Inspiration & brainstorming",
      color: "bg-gradient-to-br from-yellow-100 via-amber-50 to-orange-100",
      pattern: "radial-gradient(circle at 30px 30px, rgba(245, 158, 11, 0.1) 2px, transparent 2px)",
      shadowColor: "shadow-yellow-300/60",
      icon: IdeasIcon,
      borderColor: "border-yellow-300/70",
      decoration: "sparks",
      entries: 15
    },
    {
      id: 4,
      title: "Study & Notes",
      subtitle: "Learning & knowledge",
      color: "bg-gradient-to-br from-slate-600 via-blue-700 to-indigo-800",
      pattern: "repeating-linear-gradient(90deg, transparent, transparent 8px, rgba(148, 163, 184, 0.2) 8px, rgba(148, 163, 184, 0.2) 16px)",
      shadowColor: "shadow-slate-500/60",
      icon: StudyIcon,
      borderColor: "border-slate-400/70",
      textColor: "text-white",
      subtitleColor: "text-slate-200",
      decoration: "academic",
      entries: 67
    },
    {
      id: 5,
      title: "Travel Journal",
      subtitle: "Adventures & memories",
      color: "bg-gradient-to-br from-amber-200 via-orange-100 to-red-100",
      pattern: "repeating-conic-gradient(from 0deg at 25px 25px, rgba(217, 119, 6, 0.1) 0deg, rgba(217, 119, 6, 0.1) 45deg, transparent 45deg, transparent 90deg)",
      shadowColor: "shadow-amber-400/60",
      icon: TravelIcon,
      borderColor: "border-amber-400/70",
      decoration: "vintage",
      entries: 8
    },
    {
      id: 6,
      title: "Dreams & Mind",
      subtitle: "Thoughts & aspirations",
      color: "bg-gradient-to-br from-purple-200 via-violet-100 to-indigo-100",
      pattern: "radial-gradient(circle at 40px 40px, rgba(139, 92, 246, 0.1) 1px, transparent 1px)",
      shadowColor: "shadow-purple-400/60",
      icon: DreamsIcon,
      borderColor: "border-purple-400/70",
      decoration: "mystical",
      entries: 23
    }
  ]

  const handleNotebookClick = (notebook) => {
    setSelectedNotebook(notebook)
    
    // Special handling for Daily Journal
    if (notebook.title === "Daily Journal") {
      setShowInteractiveJournal(true)
    } else {
      // Here you would typically navigate to the notebook's detailed view
      console.log(`Opening ${notebook.title}...`)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-gray-900 mb-4 tracking-tight">
            📔 Digital Journals
          </h1>
          <p className="text-xl text-gray-600 font-body max-w-2xl mx-auto">
            Choose your notebook and start writing your story. Each journal is designed for different aspects of your life.
          </p>
        </div>

        {/* Notebooks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {notebooks.map((notebook, index) => (
            <div
              key={notebook.id}
              onClick={() => handleNotebookClick(notebook)}
              className="group cursor-pointer transform transition-all duration-700 hover:scale-110 hover:-translate-y-4 animate-slide-up perspective-1000"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Notebook Cover with Opening Animation */}
              <div className={`
                relative w-full aspect-[3/4] rounded-2xl border-2 ${notebook.color} ${notebook.borderColor} ${notebook.shadowColor}
                shadow-lg group-hover:shadow-2xl transition-all duration-700 preserve-3d
                flex flex-col items-center justify-center p-6 overflow-hidden
                group-hover:rotate-y-12 group-hover:rotate-x-2
                before:absolute before:inset-0 before:rounded-2xl before:bg-white/20 before:opacity-0 before:transition-opacity before:duration-500
                group-hover:before:opacity-100
              `}
              style={{ 
                background: `${notebook.color.replace('bg-gradient-to-br', 'linear-gradient(135deg)')}, ${notebook.pattern}`,
                backgroundBlendMode: 'multiply'
              }}
              >
                
                {/* Texture Pattern Overlay */}
                <div 
                  className="absolute inset-0 rounded-2xl opacity-30"
                  style={{ 
                    backgroundImage: notebook.pattern,
                    backgroundSize: notebook.decoration === 'leather' ? '40px 40px' : '50px 50px'
                  }}
                />

                {/* Decorative Elements Based on Type */}
                {notebook.decoration === 'leaves' && (
                  <>
                    <div className="absolute top-2 left-2 w-8 h-8 opacity-20">
                      <svg viewBox="0 0 32 32" fill="currentColor" className="text-green-600">
                        <path d="M16 2C8 2 2 8 2 16c0 6 8 14 14 14s14-8 14-14c0-8-6-14-14-14zm0 24c-1-1-10-6-10-10 0-6 4-10 10-10s10 4 10 10c0 4-9 9-10 10z"/>
                      </svg>
                    </div>
                    <div className="absolute bottom-2 right-2 w-6 h-6 opacity-15">
                      <svg viewBox="0 0 32 32" fill="currentColor" className="text-green-700 rotate-45">
                        <path d="M16 2C8 2 2 8 2 16c0 6 8 14 14 14s14-8 14-14c0-8-6-14-14-14z"/>
                      </svg>
                    </div>
                  </>
                )}
                
                {notebook.decoration === 'sparks' && (
                  <>
                    <div className="absolute top-3 right-3 text-yellow-500 opacity-30 text-xs animate-pulse">✨</div>
                    <div className="absolute bottom-3 left-3 text-orange-500 opacity-25 text-xs animate-pulse delay-100">⭐</div>
                  </>
                )}
                
                {notebook.decoration === 'vintage' && (
                  <>
                    <div className="absolute inset-2 border border-amber-400/30 rounded-xl"/>
                    <div className="absolute top-1 left-1 w-3 h-3 border-l-2 border-t-2 border-amber-500/40"/>
                    <div className="absolute top-1 right-1 w-3 h-3 border-r-2 border-t-2 border-amber-500/40"/>
                    <div className="absolute bottom-1 left-1 w-3 h-3 border-l-2 border-b-2 border-amber-500/40"/>
                    <div className="absolute bottom-1 right-1 w-3 h-3 border-r-2 border-b-2 border-amber-500/40"/>
                  </>
                )}
                
                {notebook.decoration === 'mystical' && (
                  <>
                    <div className="absolute top-2 left-2 text-purple-500 opacity-20 text-sm">🌙</div>
                    <div className="absolute top-2 right-2 text-indigo-500 opacity-20 text-xs">✦</div>
                    <div className="absolute bottom-2 right-2 text-violet-500 opacity-20 text-xs">⋆</div>
                  </>
                )}
                
                {notebook.decoration === 'leather' && (
                  <>
                    <div className="absolute inset-2 rounded-xl border border-amber-600/20"/>
                    <div className="absolute top-4 left-4 right-4 h-px bg-amber-600/20"/>
                    <div className="absolute bottom-4 left-4 right-4 h-px bg-amber-600/20"/>
                  </>
                )}

                {notebook.decoration === 'academic' && (
                  <>
                    <div className="absolute top-2 left-2 right-2 h-px bg-slate-300/30"/>
                    <div className="absolute top-4 left-2 right-2 h-px bg-slate-300/20"/>
                    <div className="absolute top-6 left-2 right-2 h-px bg-slate-300/15"/>
                  </>
                )}

                {/* Page Opening Effect */}
                <div className={`
                  absolute inset-0 rounded-2xl bg-white origin-left transition-transform duration-700 opacity-0 group-hover:opacity-90
                  group-hover:rotate-y-[-25deg] group-hover:scale-x-90 shadow-inner
                `}>
                  <div className="p-4 h-full flex flex-col">
                    <div className="w-full h-1 bg-gray-200 mb-2"/>
                    <div className="w-4/5 h-px bg-gray-300 mb-2"/>
                    <div className="w-full h-px bg-gray-300 mb-2"/>
                    <div className="w-3/4 h-px bg-gray-300 mb-2"/>
                    <div className="w-full h-px bg-gray-300 mb-2"/>
                    <div className="w-2/3 h-px bg-gray-300"/>
                  </div>
                </div>
                
                {/* Subtle paper texture lines */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                  <div className="absolute top-16 left-6 right-6 h-px bg-current opacity-5"></div>
                  <div className="absolute top-20 left-6 right-6 h-px bg-current opacity-5"></div>
                  <div className="absolute top-24 left-6 right-6 h-px bg-current opacity-5"></div>
                </div>

                {/* Icon */}
                <div className={`
                  p-4 rounded-full bg-white/30 backdrop-blur-sm mb-4 
                  group-hover:scale-125 group-hover:rotate-6 transition-all duration-500
                  ${notebook.shadowColor} relative z-10
                `}>
                  <notebook.icon className="w-8 h-8" />
                </div>

                {/* Title */}
                <h3 className={`
                  text-xl font-bold font-heading text-center mb-2 relative z-10
                  ${notebook.textColor || 'text-gray-800'}
                  group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-500
                `}>
                  {notebook.title}
                </h3>

                {/* Subtitle */}
                <p className={`
                  text-sm text-center mb-4 relative z-10
                  ${notebook.subtitleColor || 'text-gray-600'}
                  group-hover:opacity-90 transition-all duration-500
                `}>
                  {notebook.subtitle}
                </p>

                {/* Entry count */}
                <div className={`
                  px-3 py-1 rounded-full bg-white/40 backdrop-blur-sm text-xs font-medium relative z-10
                  ${notebook.textColor || 'text-gray-700'}
                  group-hover:bg-white/60 group-hover:scale-105 transition-all duration-500
                `}>
                  {notebook.entries} entries
                </div>

                {/* Enhanced corner fold effect */}
                <div className="absolute top-3 right-3 w-8 h-8">
                  <div className="absolute inset-0 bg-white/30 transform rotate-45 rounded-sm group-hover:bg-white/50 transition-colors duration-500"/>
                  <div className="absolute inset-0 bg-gray-200/20 transform rotate-45 rounded-sm translate-x-1 translate-y-1 group-hover:bg-gray-200/30 transition-colors duration-500"/>
                  <div className="absolute top-1 left-1 w-1 h-1 bg-gray-400/30 rounded-full"/>
                </div>

                {/* Binding */}
                <div className="absolute left-1 top-4 bottom-4 w-1 bg-current opacity-20 rounded-full"/>
                <div className="absolute left-1 top-8 w-2 h-px bg-current opacity-15"/>
                <div className="absolute left-1 bottom-8 w-2 h-px bg-current opacity-15"/>

                {/* Shimmer effect on hover */}
                <div className={`
                  absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-700
                  bg-gradient-to-tr from-transparent via-white/40 to-transparent
                  group-hover:animate-pulse
                `}></div>
              </div>

              {/* Notebook Label */}
              <div className="mt-4 text-center">
                <div className="text-sm text-gray-500 font-medium group-hover:text-gray-700 transition-colors duration-300">
                  Tap to open
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Create New Notebook */}
        <div className="flex justify-center">
          <button className="group flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl hover:from-blue-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-105 hover:shadow-lg clickable">
            <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
            <span className="font-semibold font-heading">Create New Journal</span>
          </button>
        </div>

        {/* Recent Activity */}
        <div className="mt-16 bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {[
              { notebook: "Daily Journal", time: "2 hours ago", preview: "Had an amazing workout session today..." },
              { notebook: "Wellness & Fitness", time: "Yesterday", preview: "Completed my morning yoga routine..." },
              { notebook: "Ideas & Creativity", time: "3 days ago", preview: "New app idea for meditation tracking..." }
            ].map((activity, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors duration-200">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-semibold text-gray-900">{activity.notebook}</span>
                    <span className="text-gray-500 text-sm">•</span>
                    <span className="text-gray-500 text-sm">{activity.time}</span>
                  </div>
                  <p className="text-gray-600 text-sm">{activity.preview}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Daily Journal Modal */}
      <InteractiveDailyJournal 
        isOpen={showInteractiveJournal}
        onClose={() => setShowInteractiveJournal(false)}
        notebookData={selectedNotebook}
      />
    </div>
  )
}

export default DailyJournal
