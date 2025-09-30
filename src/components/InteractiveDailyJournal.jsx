import React, { useState, useEffect, useRef } from 'react'
import { X, Sticker, Image, Palette, Download, Sparkles } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const InteractiveDailyJournal = ({ isOpen, onClose, notebookData }) => {
  const { t } = useLanguage()
  const [isNotebookOpen, setIsNotebookOpen] = useState(false)
  const [expandedPage, setExpandedPage] = useState(null)
  const [journalPrompts, setJournalPrompts] = useState([])
  const [selectedStickers, setSelectedStickers] = useState([])
  const [draggedSticker, setDraggedSticker] = useState(null)
  const notebookRef = useRef(null)

  // Journal prompts data
  const prompts = [
    {
      id: 1,
      text: "What am I grateful for today?",
      icon: "🌞",
      color: "text-amber-700",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200"
    },
    {
      id: 2,
      text: "What would make today great?",
      icon: "✨",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    {
      id: 3,
      text: "What are my top 3 priorities for today?",
      icon: "📝",
      color: "text-gray-700",
      bgColor: "bg-gray-50",
      borderColor: "border-gray-200"
    },
    {
      id: 4,
      text: "What is one small habit I want to focus on today?",
      icon: "🌱",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200"
    },
    {
      id: 5,
      text: "What went well today?",
      icon: "🌙",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    }
  ]

  // Available stickers
  const availableStickers = [
    { id: 1, emoji: '⭐', name: 'Star' },
    { id: 2, emoji: '💫', name: 'Sparkle' },
    { id: 3, emoji: '🌸', name: 'Flower' },
    { id: 4, emoji: '🎀', name: 'Bow' },
    { id: 5, emoji: '📎', name: 'Clip' },
    { id: 6, emoji: '🌈', name: 'Rainbow' },
    { id: 7, emoji: '💝', name: 'Gift' },
    { id: 8, emoji: '🦋', name: 'Butterfly' },
    { id: 9, emoji: '🌿', name: 'Leaf' },
    { id: 10, emoji: '☁️', name: 'Cloud' },
    { id: 11, emoji: '✨', name: 'Sparkles' },
    { id: 12, emoji: '💖', name: 'Heart' }
  ]

  // Open notebook animation sequence
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setIsNotebookOpen(true), 300)
      
      // Animate prompts in sequence
      prompts.forEach((prompt, index) => {
        setTimeout(() => {
          setJournalPrompts(prev => [...prev, prompt])
        }, 1000 + (index * 300))
      })
    } else {
      setIsNotebookOpen(false)
      setJournalPrompts([])
      setExpandedPage(null)
    }
  }, [isOpen])

  // Handle page click - expand to full screen
  const handlePageClick = (pageType) => {
    setExpandedPage(pageType)
  }

  // Close expanded page
  const handleCloseExpanded = () => {
    setExpandedPage(null)
  }

  // Handle sticker drag
  const handleStickerDragStart = (e, sticker) => {
    setDraggedSticker(sticker)
    e.dataTransfer.effectAllowed = 'copy'
  }

  // Handle sticker drop
  const handleStickerDrop = (e) => {
    e.preventDefault()
    if (draggedSticker && notebookRef.current) {
      const rect = notebookRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      
      const newSticker = {
        ...draggedSticker,
        id: Date.now(),
        x: x - 15, // Center the sticker
        y: y - 15,
      }
      
      setSelectedStickers(prev => [...prev, newSticker])
      setDraggedSticker(null)
    }
  }

  // Handle drag over
  const handleDragOver = (e) => {
    e.preventDefault()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 overflow-hidden">
      
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating doodles */}
        <div className="absolute top-10 left-10 text-2xl opacity-20 animate-bounce" style={{animationDelay: '0s'}}>☁️</div>
        <div className="absolute top-20 right-16 text-xl opacity-15 animate-bounce" style={{animationDelay: '0.5s'}}>⭐</div>
        <div className="absolute bottom-16 left-20 text-lg opacity-25 animate-bounce" style={{animationDelay: '1s'}}>🌸</div>
        <div className="absolute bottom-32 right-12 text-2xl opacity-20 animate-bounce" style={{animationDelay: '1.5s'}}>✨</div>
        <div className="absolute top-1/2 left-8 text-xl opacity-15 animate-bounce" style={{animationDelay: '2s'}}>🦋</div>
        <div className="absolute top-1/3 right-8 text-lg opacity-20 animate-bounce" style={{animationDelay: '2.5s'}}>🌿</div>
        
        {/* Gradient waves */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-amber-200/20 via-transparent to-orange-200/20 animate-pulse"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-l from-yellow-200/15 via-transparent to-amber-200/15 animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
      </div>

      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-60 w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group hover:bg-white/90 border border-amber-200/50"
      >
        <X className="w-6 h-6 text-gray-600 group-hover:text-gray-800 transition-colors duration-200" />
      </button>

      {/* Main Content */}
      <div className="relative h-full flex items-center justify-center p-8">
        
        {!expandedPage ? (
          <>
            {/* Open Notebook */}
            <div
              ref={notebookRef}
              className={`relative transition-all duration-1000 transform ${
                isNotebookOpen ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
              }`}
              onDrop={handleStickerDrop}
              onDragOver={handleDragOver}
            >
              {/* Notebook Shadow */}
              <div className="absolute -inset-4 bg-black/10 rounded-3xl blur-2xl transform rotate-1"></div>
              
              {/* Notebook Container */}
              <div className="relative bg-white rounded-3xl shadow-2xl border border-amber-200/50 p-8 min-w-[800px] min-h-[600px]">
                
                {/* Notebook Spiral Binding */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-4 flex space-x-3">
                  {[...Array(12)].map((_, i) => (
                    <div key={i} className="w-4 h-8 bg-gray-300 rounded-full shadow-sm"></div>
                  ))}
                </div>

                {/* Notebook Pages */}
                <div className="grid grid-cols-2 gap-8 h-full">
                  
                  {/* Left Page - Blank for doodles */}
                  <div 
                    className="relative bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 cursor-pointer transition-all duration-300 hover:shadow-lg border border-gray-100"
                    onClick={() => handlePageClick('left')}
                  >
                    {/* Paper lines */}
                    <div className="absolute inset-6 space-y-4">
                      {[...Array(15)].map((_, i) => (
                        <div key={i} className="w-full h-px bg-blue-100"></div>
                      ))}
                    </div>
                    
                    {/* Left margin */}
                    <div className="absolute left-12 top-6 bottom-6 w-px bg-red-200"></div>
                    
                    {/* Placeholder text */}
                    <div className="relative z-10 text-gray-400 text-center mt-20">
                      <div className="text-lg font-handwriting">✨ Doodle & Notes ✨</div>
                      <div className="text-sm mt-2 italic">Click to expand</div>
                    </div>

                    {/* Dropped stickers on left page */}
                    {selectedStickers
                      .filter(sticker => sticker.x < 400)
                      .map((sticker, index) => (
                        <div
                          key={sticker.id}
                          className="absolute text-2xl animate-bounce cursor-pointer"
                          style={{
                            left: `${sticker.x}px`,
                            top: `${sticker.y}px`,
                            animationDelay: `${index * 0.1}s`
                          }}
                        >
                          {sticker.emoji}
                        </div>
                      ))
                    }
                  </div>

                  {/* Right Page - Journal Prompts */}
                  <div 
                    className="relative bg-gradient-to-br from-white to-amber-50/30 rounded-xl p-6 cursor-pointer transition-all duration-300 hover:shadow-lg border border-amber-100"
                    onClick={() => handlePageClick('right')}
                  >
                    {/* Paper lines */}
                    <div className="absolute inset-6 space-y-4">
                      {[...Array(15)].map((_, i) => (
                        <div key={i} className="w-full h-px bg-amber-100"></div>
                      ))}
                    </div>
                    
                    {/* Right margin */}
                    <div className="absolute left-12 top-6 bottom-6 w-px bg-red-200/50"></div>
                    
                    {/* Journal Title */}
                    <div className="relative z-10 mb-6">
                      <h2 className="text-2xl font-bold text-amber-800 text-center font-handwriting">
                        📔 Daily Journal
                      </h2>
                      <div className="text-center text-sm text-amber-600 mt-1">
                        {new Date().toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </div>
                    </div>

                    {/* Animated Journal Prompts */}
                    <div className="relative z-10 space-y-3">
                      {journalPrompts.map((prompt, index) => (
                        <div
                          key={prompt.id}
                          className={`${prompt.bgColor} ${prompt.borderColor} ${prompt.color} p-3 rounded-lg border transition-all duration-500 transform animate-slide-in-right`}
                          style={{
                            animationDelay: `${index * 0.3}s`,
                            animationFillMode: 'forwards'
                          }}
                        >
                          <div className="flex items-center space-x-2">
                            <span className="text-lg animate-pulse">{prompt.icon}</span>
                            <span className="font-medium text-sm">{prompt.text}</span>
                          </div>
                          <div className="mt-2 ml-6">
                            <div className="w-full h-4 bg-white/50 rounded border border-gray-200"></div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Click hint */}
                    {journalPrompts.length === prompts.length && (
                      <div className="absolute bottom-4 right-4 text-xs text-amber-500 italic animate-pulse">
                        Click to expand & write
                      </div>
                    )}

                    {/* Dropped stickers on right page */}
                    {selectedStickers
                      .filter(sticker => sticker.x >= 400)
                      .map((sticker, index) => (
                        <div
                          key={sticker.id}
                          className="absolute text-2xl animate-bounce cursor-pointer"
                          style={{
                            left: `${sticker.x - 400}px`,
                            top: `${sticker.y}px`,
                            animationDelay: `${index * 0.1}s`
                          }}
                        >
                          {sticker.emoji}
                        </div>
                      ))
                    }
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar - Tools */}
            <div className={`fixed right-6 top-1/2 transform -translate-y-1/2 transition-all duration-1000 ${
              isNotebookOpen ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
            }`}>
              <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl p-4 border border-amber-200/30">
                
                {/* Tools Title */}
                <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">Tools</h3>
                
                {/* Tool Buttons */}
                <div className="space-y-3 mb-6">
                  <button className="w-full px-4 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl hover:from-pink-600 hover:to-rose-600 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105">
                    <Sticker className="w-4 h-4" />
                    <span className="text-sm font-medium">Add Sticker</span>
                  </button>
                  
                  <button className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105">
                    <Image className="w-4 h-4" />
                    <span className="text-sm font-medium">Insert Element</span>
                  </button>
                  
                  <button className="w-full px-4 py-3 bg-gradient-to-r from-purple-500 to-violet-500 text-white rounded-xl hover:from-purple-600 hover:to-violet-600 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105">
                    <Palette className="w-4 h-4" />
                    <span className="text-sm font-medium">Choose Background</span>
                  </button>
                </div>

                {/* Sticker Gallery */}
                <div>
                  <h4 className="text-sm font-medium text-gray-600 mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-1" />
                    Stickers
                  </h4>
                  <div className="grid grid-cols-3 gap-2 max-h-64 overflow-y-auto">
                    {availableStickers.map(sticker => (
                      <div
                        key={sticker.id}
                        draggable
                        onDragStart={(e) => handleStickerDragStart(e, sticker)}
                        className="w-12 h-12 bg-gradient-to-br from-gray-50 to-white rounded-lg border border-gray-200 flex items-center justify-center text-xl cursor-grab hover:cursor-grabbing hover:scale-110 hover:shadow-md transition-all duration-200 hover:border-amber-300"
                        title={sticker.name}
                      >
                        {sticker.emoji}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          /* Expanded Page View */
          <div className="fixed inset-0 bg-white z-50 overflow-auto animate-expand-page">
            
            {/* Close Expanded Page */}
            <button
              onClick={handleCloseExpanded}
              className="fixed top-6 right-6 z-60 w-12 h-12 bg-amber-500 hover:bg-amber-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
            >
              <X className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />
            </button>

            {/* Expanded Page Content */}
            <div className="max-w-4xl mx-auto p-8 pt-20">
              
              {expandedPage === 'left' ? (
                /* Left Page - Doodles & Notes */
                <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-xl p-8 min-h-[800px] border border-gray-100">
                  
                  {/* Paper lines */}
                  <div className="absolute inset-8 space-y-6 pointer-events-none">
                    {[...Array(25)].map((_, i) => (
                      <div key={i} className="w-full h-px bg-blue-100"></div>
                    ))}
                  </div>
                  
                  {/* Left margin */}
                  <div className="absolute left-16 top-8 bottom-8 w-px bg-red-200"></div>
                  
                  {/* Header */}
                  <div className="relative z-10 mb-8">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2 font-handwriting">✨ Doodles & Free Notes ✨</h1>
                    <p className="text-gray-600">Let your creativity flow! Draw, write, and express yourself freely.</p>
                  </div>

                  {/* Drawing/Writing Area */}
                  <div className="relative z-10 bg-white rounded-xl p-6 shadow-inner min-h-96 border border-gray-200">
                    <textarea
                      placeholder="Start writing your thoughts, ideas, or draw with text art..."
                      className="w-full h-full min-h-96 resize-none border-none outline-none bg-transparent text-gray-700 font-handwriting text-lg leading-relaxed"
                    />
                  </div>
                </div>
              ) : (
                /* Right Page - Journal Prompts */
                <div className="bg-gradient-to-br from-white to-amber-50 rounded-2xl shadow-xl p-8 min-h-[800px] border border-amber-100">
                  
                  {/* Header */}
                  <div className="mb-8">
                    <h1 className="text-3xl font-bold text-amber-800 mb-2 font-handwriting">📔 Daily Journal</h1>
                    <p className="text-amber-700">
                      {new Date().toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>

                  {/* Expanded Journal Prompts */}
                  <div className="space-y-6">
                    {prompts.map((prompt, index) => (
                      <div
                        key={prompt.id}
                        className={`${prompt.bgColor} ${prompt.borderColor} ${prompt.color} p-6 rounded-xl border-2 transition-all duration-500 hover:shadow-lg`}
                      >
                        <div className="flex items-center space-x-3 mb-4">
                          <span className="text-2xl animate-pulse">{prompt.icon}</span>
                          <h3 className="font-bold text-lg">{prompt.text}</h3>
                        </div>
                        <textarea
                          placeholder="Write your thoughts here..."
                          className="w-full h-24 resize-none border border-gray-200 rounded-lg p-3 bg-white/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-300 transition-all duration-200 font-handwriting"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Save Button */}
                  <div className="mt-8 text-center">
                    <button className="px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center space-x-2 mx-auto">
                      <Download className="w-5 h-5" />
                      <span>Save Journal Entry</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default InteractiveDailyJournal
