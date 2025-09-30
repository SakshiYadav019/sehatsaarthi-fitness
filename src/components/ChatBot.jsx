import React, { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Bot, User, Home, Users, Activity, BookOpen, Heart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: 'Hi! I\'m your SehatSarthi assistant! 🤖 How can I help you navigate our platform today?',
      timestamp: new Date()
    }
  ])
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)
  const navigate = useNavigate()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const quickActions = [
    { 
      icon: Activity, 
      label: 'Start Yoga', 
      action: () => handleQuickAction('I want to start yoga practice'),
      color: 'from-purple-500 to-pink-500' 
    },
    { 
      icon: Users, 
      label: 'AI Teachers', 
      action: () => handleQuickAction('Show me AI teachers'),
      color: 'from-blue-500 to-purple-500' 
    },
    { 
      icon: Heart, 
      label: 'SweatShare', 
      action: () => handleQuickAction('Open SweatShare community'),
      color: 'from-green-500 to-teal-500' 
    },
    { 
      icon: BookOpen, 
      label: 'Features', 
      action: () => handleQuickAction('Show me all features'),
      color: 'from-orange-500 to-red-500' 
    }
  ]

  const botResponses = {
    // Yoga related
    'yoga': {
      text: 'Perfect! I can help you start your yoga journey with Unni, our AI yoga instructor! 🧘‍♀️',
      action: () => navigate('/teachers'),
      suggestions: ['Meet Unni', 'Different yoga poses', 'Back to home']
    },
    'start yoga': {
      text: 'Great choice! Let me take you to meet Unni, your personal AI yoga instructor who provides real-time pose corrections! ✨',
      action: () => navigate('/teachers'),
      suggestions: ['Start yoga session', 'Learn about AI features', 'Back to home']
    },
    'unni': {
      text: 'Unni is amazing! She\'s your AI yoga instructor who gives real-time feedback on your poses. Ready to start training? 💪',
      action: () => navigate('/yoga'),
      suggestions: ['Start training with Unni', 'Meet other teachers', 'Back to features']
    },

    // Teachers related
    'teachers': {
      text: 'Meet our AI teachers! We have Unni for yoga and Nobi for meditation. Both provide personalized, real-time guidance! 👨‍🏫',
      action: () => navigate('/teachers'),
      suggestions: ['Start with Unni', 'Learn about Nobi', 'Back to features']
    },
    'ai teachers': {
      text: 'Our AI teachers are here to help! Unni specializes in yoga with pose correction, while Nobi guides meditation sessions. 🤖',
      action: () => navigate('/teachers'),
      suggestions: ['Meet the teachers', 'Start yoga', 'Start meditation']
    },

    // SweatShare related
    'sweatshare': {
      text: 'SweatShare is our fitness community! Connect with other fitness enthusiasts, share your progress, and get motivated! 💪',
      action: () => setMessages(prev => [...prev, { id: Date.now(), type: 'action', text: 'Opening SweatShare...', timestamp: new Date() }]),
      suggestions: ['Open SweatShare', 'Learn about features', 'Back to home']
    },
    'community': {
      text: 'Join our amazing fitness community on SweatShare! See workout posts, share your achievements, and connect with others! 🏃‍♀️',
      action: () => setMessages(prev => [...prev, { id: Date.now(), type: 'action', text: 'Opening community...', timestamp: new Date() }]),
      suggestions: ['Open SweatShare', 'Share my progress', 'Back to home']
    },

    // Features related
    'features': {
      text: 'Here are our key features: AI Teachers, Smart Training, Health Tracking, Daily Journal, and our SweatShare community! 🌟',
      action: () => navigate('/features'),
      suggestions: ['Explore features', 'Start with AI teachers', 'Back to home']
    },
    'all features': {
      text: 'SehatSarthi offers: Train Smarter workouts, AI Teachers, Health Essentials, Daily Journal, and SweatShare community! Let me show you! 🚀',
      action: () => navigate('/features'),
      suggestions: ['Explore features', 'Start training', 'Meet AI teachers']
    },

    // General navigation
    'home': {
      text: 'Taking you back to the home page! From there you can explore all our features and start your fitness journey! 🏠',
      action: () => navigate('/'),
      suggestions: ['Explore features', 'Start yoga', 'Join community']
    },
    'help': {
      text: 'I\'m here to help! You can ask me about yoga, AI teachers, SweatShare community, features, or anything else about SehatSarthi! 💙',
      action: null,
      suggestions: ['Start yoga', 'Show features', 'Open community', 'Meet AI teachers']
    },

    // Default responses
    'default': {
      text: 'I can help you with yoga sessions, AI teachers, SweatShare community, or show you all features! What interests you most? 🤔',
      action: null,
      suggestions: ['Start yoga', 'Meet AI teachers', 'Show features', 'Join community']
    }
  }

  const findBestResponse = (userInput) => {
    const input = userInput.toLowerCase()
    
    // Check for exact matches first
    for (const [key, response] of Object.entries(botResponses)) {
      if (input.includes(key)) {
        return response
      }
    }
    
    // Check for partial matches
    if (input.includes('yoga') || input.includes('pose')) return botResponses['yoga']
    if (input.includes('teacher') || input.includes('instructor')) return botResponses['teachers']
    if (input.includes('community') || input.includes('social')) return botResponses['community']
    if (input.includes('feature') || input.includes('what can')) return botResponses['features']
    if (input.includes('home') || input.includes('main')) return botResponses['home']
    if (input.includes('help') || input.includes('assist')) return botResponses['help']
    
    return botResponses['default']
  }

  const handleSendMessage = () => {
    if (!inputText.trim()) return

    // Add user message
    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: inputText,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setIsTyping(true)

    // Simulate bot typing and respond
    setTimeout(() => {
      const response = findBestResponse(inputText)
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        text: response.text,
        timestamp: new Date(),
        suggestions: response.suggestions
      }

      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)

      // Execute action if available
      if (response.action) {
        setTimeout(() => response.action(), 1000)
      }
    }, 1500)
  }

  const handleSuggestionClick = (suggestion) => {
    setInputText(suggestion)
    setTimeout(() => handleSendMessage(), 100)
  }

  const handleQuickAction = (actionText) => {
    setInputText(actionText)
    setTimeout(() => handleSendMessage(), 100)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center z-40 animate-bounce"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div 
          className="fixed bottom-6 right-6 w-80 h-96 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col animate-scale-up"
          style={{ 
            zIndex: 9999,
            pointerEvents: 'auto'
          }}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold">SehatSarthi Assistant</h3>
                <p className="text-xs opacity-90">Online • Here to help!</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Actions */}
          <div className="p-3 border-b border-gray-100">
            <p className="text-xs text-gray-600 mb-2">Quick actions:</p>
            <div className="grid grid-cols-2 gap-2">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.action}
                  className={`flex items-center space-x-2 p-2 rounded-lg bg-gradient-to-r ${action.color} text-white text-xs hover:scale-105 transition-transform`}
                >
                  <action.icon className="w-3 h-3" />
                  <span>{action.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start space-x-2 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${message.type === 'user' ? 'bg-blue-100' : 'bg-purple-100'}`}>
                    {message.type === 'user' ? (
                      <User className="w-3 h-3 text-blue-600" />
                    ) : (
                      <Bot className="w-3 h-3 text-purple-600" />
                    )}
                  </div>
                  <div>
                    <div className={`p-3 rounded-2xl ${message.type === 'user' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-800'
                    }`}>
                      <p className="text-sm">{message.text}</p>
                    </div>
                    {message.suggestions && (
                      <div className="mt-2 space-y-1">
                        {message.suggestions.map((suggestion, index) => (
                          <button
                            key={index}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="block text-xs text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-2 py-1 rounded-lg transition-colors"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-2">
                  <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center">
                    <Bot className="w-3 h-3 text-purple-600" />
                  </div>
                  <div className="bg-gray-100 p-3 rounded-2xl">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-100">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about SehatSarthi..."
                className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
                className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default ChatBot
