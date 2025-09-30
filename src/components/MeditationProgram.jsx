import React, { useState, useRef, useEffect } from 'react'
import { Play, Pause, RotateCcw, Camera, CameraOff, Heart, Brain } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const MeditationProgram = () => {
  const { t } = useLanguage()
  const [isActive, setIsActive] = useState(false)
  const [currentStage, setCurrentStage] = useState(0)
  const [cameraEnabled, setCameraEnabled] = useState(false)
  const [feedback, setFeedback] = useState('Position yourself comfortably and start your meditation journey')
  const [feedbackType, setFeedbackType] = useState('neutral')
  const [breathCount, setBreathCount] = useState(0)
  const [isBreathing, setIsBreathing] = useState(false)
  const [breathingPhase, setBreathingPhase] = useState('inhale') // 'inhale' | 'hold' | 'exhale'
  const [relaxationCountdown, setRelaxationCountdown] = useState(0)
  const [breathingTimer, setBreathingTimer] = useState(0)
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const meditationIntervalRef = useRef(null)
  const breathingIntervalRef = useRef(null)

  // Meditation stages
  const meditationStages = [
    {
      name: "Relaxation",
      duration: "2 minutes",
      instruction: "Close your eyes, relax your shoulders, and find a comfortable position",
      guidance: "Let go of all tension in your body. Feel yourself settling into this moment.",
      icon: "🧘‍♀️"
    },
    {
      name: "Deep Breathing",
      duration: "5 breaths",
      instruction: "Follow the breathing guide - Inhale for 5 counts, hold for 4, exhale for 6",
      guidance: "Focus only on your breath. Let each breath bring you deeper into calm.",
      icon: "🌬️"
    },
    {
      name: "Mindfulness",
      duration: "3 minutes", 
      instruction: "Observe your thoughts without judgment, like clouds passing in the sky",
      guidance: "Notice thoughts arising and let them pass. Return gently to your breath.",
      icon: "☁️"
    },
    {
      name: "Gratitude",
      duration: "1 minute",
      instruction: "Think of three things you're grateful for in this moment",
      guidance: "Feel the warmth of gratitude filling your heart and spreading through your body.",
      icon: "💖"
    },
    {
      name: "Completion",
      duration: "30 seconds",
      instruction: "Slowly bring awareness back to your surroundings",
      guidance: "Take a moment to appreciate this peaceful state you've created.",
      icon: "✨"
    }
  ]

  // Text-to-speech function
  const speak = (text, rate = 0.8, pitch = 0.9) => {
    if (!voiceEnabled || !window.speechSynthesis) return
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel()
    
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = rate // Slower for meditation
    utterance.pitch = pitch // Lower pitch for calming effect
    utterance.volume = 0.8
    
    // Try to use a female voice if available (more soothing)
    const voices = window.speechSynthesis.getVoices()
    const femaleVoice = voices.find(voice => 
      voice.name.toLowerCase().includes('female') || 
      voice.name.toLowerCase().includes('samantha') ||
      voice.name.toLowerCase().includes('karen') ||
      voice.name.toLowerCase().includes('veena') ||
      voice.name.toLowerCase().includes('tessa')
    )
    
    if (femaleVoice) {
      utterance.voice = femaleVoice
    } else {
      // Fallback to any available voice
      const availableVoice = voices.find(voice => voice.lang.startsWith('en'))
      if (availableVoice) {
        utterance.voice = availableVoice
      }
    }
    
    window.speechSynthesis.speak(utterance)
  }

  // Start camera access
  const startCamera = async () => {
    try {
      const constraints = { 
        video: { 
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user'
        },
        audio: false 
      }
      
      const stream = await navigator.mediaDevices.getUserMedia(constraints)
      streamRef.current = stream
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        videoRef.current.onloadedmetadata = () => {
          videoRef.current.play().catch(e => console.error('Play error:', e))
        }
        
        videoRef.current.onplay = () => {
          setCameraEnabled(true)
          setFeedback('🎥 Camera active! Nobi is ready to guide your meditation')
          setFeedbackType('neutral')
        }
      }
      
    } catch (error) {
      console.error('Camera access error:', error)
      let errorMessage = 'Unable to access camera.'
      
      if (error.name === 'NotAllowedError') {
        errorMessage = 'Camera permission denied. Please allow camera access and try again.'
      } else if (error.name === 'NotFoundError') {
        errorMessage = 'No camera found. Please connect a camera and try again.'
      }
      
      setFeedback(errorMessage)
      setFeedbackType('adjust')
      setCameraEnabled(false)
    }
  }

  // Stop camera
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    
    setCameraEnabled(false)
    setFeedback('Camera stopped')
    setFeedbackType('neutral')
    stopMeditation()
  }

  // Start meditation session
  const startMeditation = () => {
    setIsActive(true)
    setCurrentStage(0)
    setBreathCount(0)
    
    // Start with 5-second relaxation countdown
    setRelaxationCountdown(5)
    setFeedback('🧘‍♀️ Get comfortable and relax... Starting in 5 seconds')
    setFeedbackType('neutral')
    
    // Initial relaxation voice guidance
    speak("Find a comfortable position and relax your entire body. We will begin in 5 seconds.")
    
    const relaxationInterval = setInterval(() => {
      setRelaxationCountdown(prev => {
        const newCount = prev - 1
        if (newCount > 0) {
          setFeedback(`🧘‍♀️ Get comfortable and relax... Starting in ${newCount} seconds`)
          
          // Voice countdown for last 3 seconds
          if (newCount <= 3) {
            speak(newCount.toString(), 1.0, 1.0)
          }
          
          return newCount
        } else {
          clearInterval(relaxationInterval)
          setFeedback(`🧘‍♀️ Starting ${meditationStages[0].name} - ${meditationStages[0].guidance}`)
          setFeedbackType('perfect')
          
          // Voice guidance for starting relaxation
          speak("Now begin your relaxation. Let go of all tension in your body and settle into this peaceful moment.")
          
          // Auto-progress through stages after relaxation
          meditationIntervalRef.current = setTimeout(() => {
            progressToNextStage()
          }, 120000) // 2 minutes for first stage
          
          return 0
        }
      })
    }, 1000)
  }

  // Progress to next stage
  const progressToNextStage = () => {
    const nextStage = currentStage + 1
    
    if (nextStage < meditationStages.length) {
      setCurrentStage(nextStage)
      setFeedback(`${meditationStages[nextStage].icon} ${meditationStages[nextStage].name} - ${meditationStages[nextStage].guidance}`)
      
      // Special handling for breathing stage
      if (nextStage === 1) {
        speak("Now we will begin the breathing exercise. Follow my guidance for 5 deep breaths.")
        setTimeout(() => {
          startBreathingExercise()
        }, 3000) // Give 3 seconds for voice instruction
      } else {
        // Set timer for other stages
        const duration = nextStage === 2 ? 180000 : nextStage === 3 ? 60000 : 30000 // 3min, 1min, 30sec
        meditationIntervalRef.current = setTimeout(() => {
          progressToNextStage()
        }, duration)
      }
    } else {
      completeMeditation()
    }
  }

  // Start breathing exercise
  const startBreathingExercise = () => {
    setIsBreathing(true)
    setBreathCount(0)
    setBreathingPhase('inhale')
    
    const breathingCycle = () => {
      // Inhale (5 seconds with timer)
      setBreathingPhase('inhale')
      setBreathingTimer(5)
      setFeedback('🌬️ Breathe in slowly...')
      setFeedbackType('almost')
      
      // Voice guidance for inhaling
      speak("Breathe in slowly through your nose", 0.7, 0.8)
      
      const inhaleInterval = setInterval(() => {
        setBreathingTimer(prev => {
          const newTime = prev - 1
          if (newTime > 0) {
            return newTime
          } else {
            clearInterval(inhaleInterval)
            
            // Hold (4 seconds)
            setBreathingPhase('hold')
            setBreathingTimer(4)
            setFeedback('⏸️ Hold your breath...')
            setFeedbackType('neutral')
            
            // Voice guidance for holding
            speak("Hold your breath", 0.6, 0.8)
            
            const holdInterval = setInterval(() => {
              setBreathingTimer(prev => {
                const newTime = prev - 1
                if (newTime > 0) {
                  return newTime
                } else {
                  clearInterval(holdInterval)
                  
                  // Exhale (6 seconds)
                  setBreathingPhase('exhale')
                  setBreathingTimer(6)
                  setFeedback('💨 Breathe out slowly...')
                  setFeedbackType('perfect')
                  
                  // Voice guidance for exhaling
                  speak("Now breathe out slowly through your mouth", 0.6, 0.8)
                  
                  const exhaleInterval = setInterval(() => {
                    setBreathingTimer(prev => {
                      const newTime = prev - 1
                      if (newTime > 0) {
                        return newTime
                      } else {
                        clearInterval(exhaleInterval)
                        
                        setBreathCount(prev => {
                          const newCount = prev + 1
                          if (newCount >= 5) {
                            setIsBreathing(false)
                            setBreathingTimer(0)
                            speak("Excellent. Your breathing exercise is complete. Now we move to mindfulness.", 0.8, 0.9)
                            setTimeout(() => {
                              progressToNextStage() // Move to mindfulness
                            }, 4000) // Wait for voice instruction
                            return 0
                          } else {
                            // Brief pause and continue
                            setTimeout(() => {
                              if (newCount < 5) {
                                speak(`Breath ${newCount + 1}`, 0.8, 1.0)
                              }
                              setTimeout(breathingCycle, 2000) // 2 second pause between breaths
                            }, 1000)
                            return newCount
                          }
                        })
                        return 0
                      }
                    })
                  }, 1000)
                  return 0
                }
              })
            }, 1000)
            return 0
          }
        })
      }, 1000)
    }
    
    breathingCycle()
  }

  // Complete meditation
  const completeMeditation = () => {
    setIsActive(false)
    setIsBreathing(false)
    setFeedback('🙏 Meditation complete! You have successfully found inner peace. Namaste.')
    setFeedbackType('perfect')
    
    // Voice guidance for completion
    speak("Your meditation journey is complete. You have successfully found inner peace. Take a moment to appreciate this calm state. Namaste.", 0.8, 0.9)
    
    if (meditationIntervalRef.current) {
      clearTimeout(meditationIntervalRef.current)
    }
  }

  // Stop meditation
  const stopMeditation = () => {
    // Stop any ongoing speech
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }
    
    setIsActive(false)
    setIsBreathing(false)
    setCurrentStage(0)
    setBreathCount(0)
    setRelaxationCountdown(0)
    setBreathingTimer(0)
    setFeedback('Meditation session ended')
    setFeedbackType('neutral')
    
    if (meditationIntervalRef.current) {
      clearTimeout(meditationIntervalRef.current)
    }
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
      }
      if (meditationIntervalRef.current) {
        clearTimeout(meditationIntervalRef.current)
      }
    }
  }, [])

  const getFeedbackColor = () => {
    switch (feedbackType) {
      case 'perfect': return 'text-green-400 bg-green-500/20 border-green-500/30'
      case 'almost': return 'text-blue-400 bg-blue-500/20 border-blue-500/30'
      case 'adjust': return 'text-orange-400 bg-orange-500/20 border-orange-500/30'
      case 'neutral': return 'text-purple-400 bg-purple-500/20 border-purple-500/30'
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto mb-8">
        <button 
          onClick={() => window.history.back()} 
          className="flex items-center text-purple-300 hover:text-purple-200 transition-colors duration-300 clickable"
        >
          <RotateCcw className="w-5 h-5 mr-2" /> Back to Teachers
        </button>
      </div>

      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-4">
          
          {/* Left Side - Meditation Guide */}
          <div className="space-y-6">
            {/* Current Stage */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/20">
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">{meditationStages[currentStage]?.icon}</div>
                <h2 className="text-3xl font-bold font-heading text-white mb-2">
                  {meditationStages[currentStage]?.name}
                </h2>
                <p className="text-purple-200 text-lg mb-4">
                  {meditationStages[currentStage]?.duration}
                </p>
                <p className="text-white/80 mb-4">
                  {meditationStages[currentStage]?.instruction}
                </p>
              </div>
              
              {/* Meditation Controls */}
              <div className="flex justify-center space-x-4">
                {!isActive ? (
                  <button
                    onClick={startMeditation}
                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl hover:from-purple-500 hover:to-pink-500 transition-all duration-300 clickable"
                  >
                    <Play className="w-5 h-5" />
                    <span>Start Meditation</span>
                  </button>
                ) : (
                  <button
                    onClick={stopMeditation}
                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 rounded-xl hover:from-red-500 hover:to-orange-500 transition-all duration-300 clickable"
                  >
                    <Pause className="w-5 h-5" />
                    <span>Stop Meditation</span>
                  </button>
                )}
              </div>
              
              {/* Voice Control */}
              <div className="flex justify-center mt-4">
                <button
                  onClick={() => setVoiceEnabled(!voiceEnabled)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 clickable text-sm ${
                    voiceEnabled 
                      ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30' 
                      : 'bg-gray-500/20 text-gray-400 hover:bg-gray-500/30'
                  }`}
                >
                  <span className="text-lg">{voiceEnabled ? '🔊' : '🔇'}</span>
                  <span>{voiceEnabled ? 'Voice On' : 'Voice Off'}</span>
                </button>
              </div>
            </div>

            {/* Meditation Progress */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 text-center">Meditation Journey</h3>
              <div className="space-y-3">
                {meditationStages.map((stage, index) => (
                  <div key={index} className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 ${
                    index === currentStage ? 'bg-purple-500/30 border border-purple-400/50' :
                    index < currentStage ? 'bg-green-500/20 border border-green-400/30' :
                    'bg-white/5 border border-white/10'
                  }`}>
                    <span className="text-2xl">{stage.icon}</span>
                    <div>
                      <p className="font-semibold">{stage.name}</p>
                      <p className="text-sm opacity-80">{stage.duration}</p>
                    </div>
                    {index < currentStage && <span className="ml-auto text-green-400">✓</span>}
                    {index === currentStage && isActive && <div className="ml-auto w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>}
                  </div>
                ))}
              </div>
              
              {/* Relaxation Countdown */}
              {relaxationCountdown > 0 && (
                <div className="mt-6 text-center">
                  <div className="text-6xl font-bold mb-4 text-purple-400 animate-pulse">
                    {relaxationCountdown}
                  </div>
                  <div className="text-xl font-semibold text-purple-300">
                    Preparing to start...
                  </div>
                </div>
              )}
              
              {/* Breathing Timer & Counter */}
              {isBreathing && (
                <div className="mt-6 text-center">
                  <div className="text-3xl font-bold mb-4">Breath {breathCount + 1}/5</div>
                  
                  {/* Large Timer Display */}
                  <div className="mb-4">
                    <div className={`text-8xl font-bold transition-all duration-500 ${
                      breathingPhase === 'inhale' ? 'text-blue-400 scale-110' :
                      breathingPhase === 'hold' ? 'text-yellow-400 scale-105' :
                      'text-green-400 scale-95'
                    }`}>
                      {breathingTimer}
                    </div>
                    <div className="text-2xl font-semibold capitalize mt-2 flex items-center justify-center space-x-2">
                      <span className={`text-4xl ${
                        breathingPhase === 'inhale' ? 'animate-bounce' :
                        breathingPhase === 'hold' ? 'animate-pulse' :
                        'animate-pulse'
                      }`}>
                        {breathingPhase === 'inhale' ? '⬆️' : breathingPhase === 'hold' ? '⏸️' : '⬇️'}
                      </span>
                      <span>{breathingPhase}</span>
                    </div>
                  </div>
                  
                  {/* Breathing Progress Bar */}
                  <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden mb-2">
                    <div 
                      className={`h-full transition-all duration-1000 ${
                        breathingPhase === 'inhale' ? 'bg-blue-400' :
                        breathingPhase === 'hold' ? 'bg-yellow-400' :
                        'bg-green-400'
                      }`}
                      style={{ 
                        width: `${((breathingPhase === 'inhale' ? 5 : breathingPhase === 'hold' ? 4 : 6) - breathingTimer) / 
                                 (breathingPhase === 'inhale' ? 5 : breathingPhase === 'hold' ? 4 : 6) * 100}%` 
                      }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Side - User Camera & Feedback */}
          <div className="space-y-6">
            {/* Camera Feed */}
            <div className="relative bg-black rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-video relative">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className={`w-full h-full object-cover scale-x-[-1] transition-opacity duration-300 ${
                    cameraEnabled ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                
                {!cameraEnabled && (
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-purple-800 to-pink-900 flex items-center justify-center">
                    <div className="text-center text-white">
                      <CameraOff className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <p className="text-lg">Camera is off</p>
                      <p className="text-sm opacity-70">Enable camera to start meditation posture detection</p>
                    </div>
                  </div>
                )}
                
                {/* Loading indicator */}
                {cameraEnabled && !videoRef.current?.srcObject && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-2"></div>
                      <p>Loading camera...</p>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Camera Controls */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                <button
                  onClick={cameraEnabled ? stopCamera : startCamera}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors clickable ${
                    cameraEnabled 
                      ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' 
                      : 'bg-purple-500/20 text-purple-400 hover:bg-purple-500/30'
                  }`}
                >
                  {cameraEnabled ? <CameraOff className="w-5 h-5" /> : <Camera className="w-5 h-5" />}
                  <span>{cameraEnabled ? 'Stop Camera' : 'Start Camera'}</span>
                </button>

                {cameraEnabled && (
                  <div className="bg-black/50 backdrop-blur-sm px-3 py-1 rounded-lg text-white text-sm">
                    Meditation Feed
                  </div>
                )}
              </div>
            </div>

            {/* Nobi's Feedback */}
            <div className={`rounded-2xl p-6 border-2 transition-all duration-500 ${getFeedbackColor()}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold font-heading flex items-center space-x-2">
                  <Brain className="w-6 h-6" />
                  <span>Nobi's Guidance</span>
                </h3>
                {isActive && (
                  <div className="text-right">
                    <div className="text-2xl font-bold">{meditationStages[currentStage]?.name}</div>
                    <div className="text-sm opacity-80">Stage {currentStage + 1}/5</div>
                  </div>
                )}
              </div>
              
              <p className="text-lg font-body mb-4">{feedback}</p>
              
              {isActive && (
                <div className="space-y-3">
                  {/* Progress Bar */}
                  <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        feedbackType === 'perfect' ? 'bg-green-400' :
                        feedbackType === 'almost' ? 'bg-blue-400' :
                        feedbackType === 'adjust' ? 'bg-orange-400' :
                        'bg-purple-400'
                      }`}
                      style={{ width: `${((currentStage + 1) / meditationStages.length) * 100}%` }}
                    ></div>
                  </div>
                  
                  {/* Meditation Stats */}
                  <div className="flex justify-between text-sm opacity-80">
                    <span>Stage: {currentStage + 1}/{meditationStages.length}</span>
                    {isBreathing && <span>Breath: {breathCount + 1}/5</span>}
                    <span>Status: {isActive ? 'Active' : 'Inactive'}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MeditationProgram
