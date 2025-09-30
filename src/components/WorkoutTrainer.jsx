import React, { useState, useEffect, useRef } from 'react'
import { X, Play, Pause, RotateCcw, Volume2, VolumeX, Camera, Target, RefreshCw } from 'lucide-react'
import { 
  BicepCurlIcon, 
  HammerCurlIcon, 
  ResistancePullIcon, 
  ConcentrationCurlIcon, 
  BandExtensionIcon,
  CheckmarkIcon,
  RepCounterIcon,
  TheraBandIcon
} from './ExerciseIcons'

const WorkoutTrainer = ({ isOpen, onClose }) => {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const [isExpanding, setIsExpanding] = useState(false)
  const [cameraEnabled, setCameraEnabled] = useState(false)
  const [currentExercise, setCurrentExercise] = useState(0)
  const [isActive, setIsActive] = useState(false)
  const [repCount, setRepCount] = useState(0)
  const [exerciseProgress, setExerciseProgress] = useState({})
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [feedback, setFeedback] = useState('Position yourself in front of the camera to begin')
  const [feedbackType, setFeedbackType] = useState('neutral') // 'correct', 'incorrect', 'neutral'

  const bicepExercises = [
    {
      id: 1,
      name: 'Standard Bicep Curl',
      icon: BicepCurlIcon,
      instructions: 'Hold thera band with both hands, arms at sides. Curl both arms up, squeezing biceps at the top.',
      sets: 3,
      reps: 12,
      targetMuscle: 'Biceps',
      difficulty: 'Beginner',
      tips: 'Keep elbows close to your body'
    },
    {
      id: 2,
      name: 'Hammer Curl',
      icon: HammerCurlIcon,
      instructions: 'Hold band with neutral grip (palms facing each other). Curl up maintaining hand position.',
      sets: 3,
      reps: 10,
      targetMuscle: 'Biceps & Forearms',
      difficulty: 'Beginner',
      tips: 'Focus on controlled movement'
    },
    {
      id: 3,
      name: 'Resistance Band Pull',
      icon: ResistancePullIcon,
      instructions: 'Hold band at chest level, pull apart by extending arms sideways. Return slowly.',
      sets: 3,
      reps: 15,
      targetMuscle: 'Biceps & Rear Delts',
      difficulty: 'Intermediate',
      tips: 'Squeeze shoulder blades together'
    },
    {
      id: 4,
      name: 'Concentration Curl',
      icon: ConcentrationCurlIcon,
      instructions: 'Sit down, step on band with one foot. Curl one arm while supporting with the other.',
      sets: 3,
      reps: 8,
      targetMuscle: 'Biceps',
      difficulty: 'Intermediate',
      tips: 'Keep your core engaged'
    },
    {
      id: 5,
      name: 'Overhead Extension',
      icon: BandExtensionIcon,
      instructions: 'Hold band overhead, pull apart by extending arms. Great for upper bicep isolation.',
      sets: 2,
      reps: 12,
      targetMuscle: 'Upper Biceps',
      difficulty: 'Advanced',
      tips: 'Maintain upright posture'
    }
  ]

  useEffect(() => {
    if (isOpen) {
      setIsExpanding(true)
      setTimeout(() => setIsExpanding(false), 800)
    }
    return () => {
      stopCamera()
    }
  }, [isOpen])

  const startCamera = async () => {
    try {
      console.log('=== CAMERA DEBUG: Starting camera initialization ===')
      console.log('Browser:', navigator.userAgent)
      console.log('Protocol:', window.location.protocol)
      console.log('Host:', window.location.hostname)
      
      // Check if navigator.mediaDevices is available
      if (!navigator.mediaDevices) {
        throw new Error('navigator.mediaDevices not available')
      }
      
      if (!navigator.mediaDevices.getUserMedia) {
        throw new Error('getUserMedia not supported')
      }

      setFeedback('Requesting camera access...')
      setFeedbackType('neutral')
      
      // Check available devices first
      try {
        const devices = await navigator.mediaDevices.enumerateDevices()
        const videoDevices = devices.filter(device => device.kind === 'videoinput')
        console.log('Available video devices:', videoDevices.length)
        videoDevices.forEach((device, i) => {
          console.log(`Device ${i}:`, device.label || 'Unknown Camera', device.deviceId)
        })
        
        if (videoDevices.length === 0) {
          throw new Error('No video input devices found')
        }
      } catch (enumError) {
        console.warn('Could not enumerate devices:', enumError)
      }
      
      // Start with very basic constraints
      const constraints = {
        video: true,
        audio: false
      }
      
      console.log('Requesting camera with basic constraints:', constraints)
      const stream = await navigator.mediaDevices.getUserMedia(constraints)
      console.log('✅ Camera stream obtained successfully!')
      console.log('Stream details:', {
        id: stream.id,
        active: stream.active,
        tracks: stream.getTracks().length
      })
      
      const videoTrack = stream.getVideoTracks()[0]
      if (videoTrack) {
        console.log('Video track settings:', videoTrack.getSettings())
        console.log('Video track capabilities:', videoTrack.getCapabilities())
      }
      
      if (!videoRef.current) {
        console.error('Video element ref is null. Component may not be mounted yet.')
        throw new Error('Video element not available. Please try again.')
      }
      
      if (!stream) {
        throw new Error('Stream is null')
      }

      // Set up video element
      console.log('Setting up video element...')
      videoRef.current.srcObject = stream
      streamRef.current = stream
      
      // Remove any existing event listeners
      videoRef.current.onloadstart = null
      videoRef.current.onloadeddata = null
      videoRef.current.oncanplay = null
      videoRef.current.onplaying = null
      videoRef.current.onloadedmetadata = null
      videoRef.current.onerror = null
      
      // Add comprehensive event listeners
      videoRef.current.addEventListener('loadstart', () => {
        console.log('📹 Video: loadstart')
        setFeedback('Loading video stream...')
      })
      
      videoRef.current.addEventListener('loadeddata', () => {
        console.log('📹 Video: loadeddata')
        setFeedback('Video data loaded...')
      })
      
      videoRef.current.addEventListener('loadedmetadata', () => {
        console.log('📹 Video: loadedmetadata')
        console.log('Video dimensions:', videoRef.current.videoWidth, 'x', videoRef.current.videoHeight)
        setFeedback('Starting video playback...')
        
        // Attempt to play
        const playPromise = videoRef.current.play()
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              console.log('✅ Video playback started successfully!')
              setCameraEnabled(true)
              setFeedback('Camera ready! Select an exercise to begin.')
              setFeedbackType('correct')
              speak('Camera is ready. Choose an exercise to start your workout.')
            })
            .catch(playError => {
              console.error('❌ Video play error:', playError)
              setFeedback('Video loaded but autoplay failed. Click to play manually.')
              setFeedbackType('incorrect')
              
              // Try to enable camera anyway since stream is working
              setCameraEnabled(true)
            })
        }
      })
      
      videoRef.current.addEventListener('canplay', () => {
        console.log('📹 Video: canplay')
        if (!cameraEnabled) {
          console.log('Attempting play from canplay event...')
          videoRef.current.play().catch(e => console.log('Play from canplay failed:', e))
        }
      })
      
      videoRef.current.addEventListener('playing', () => {
        console.log('📹 Video: playing')
        setCameraEnabled(true)
        setFeedback('Camera ready! Select an exercise to begin.')
        setFeedbackType('correct')
      })
      
      videoRef.current.addEventListener('error', (e) => {
        console.error('📹 Video error event:', e)
        setFeedback('Video playback error occurred')
        setFeedbackType('incorrect')
      })
      
      // Set video properties
      videoRef.current.muted = true
      videoRef.current.playsInline = true
      videoRef.current.autoplay = true
      
      // Force load
      videoRef.current.load()
      
      // Timeout fallback
      setTimeout(() => {
        if (!cameraEnabled && streamRef.current) {
          console.log('⏰ Timeout: Force enabling camera with working stream')
          setCameraEnabled(true)
          setFeedback('Camera stream active (manual activation)')
          setFeedbackType('correct')
        }
      }, 5000)
      
    } catch (error) {
      console.error('❌ Camera access error:', error)
      console.log('Error details:', {
        name: error.name,
        message: error.message,
        constraint: error.constraint
      })
      
      let errorMessage = 'Camera failed: '
      
      if (error.name === 'NotAllowedError') {
        errorMessage += 'Permission denied. Please allow camera access and refresh.'
      } else if (error.name === 'NotFoundError') {
        errorMessage += 'No camera found. Check if camera is connected.'
      } else if (error.name === 'NotSupportedError') {
        errorMessage += 'Camera not supported in this browser. Try Chrome/Firefox.'
      } else if (error.name === 'SecurityError') {
        errorMessage += 'Security error. Use HTTPS or localhost.'
      } else if (error.name === 'OverconstrainedError') {
        errorMessage += 'Camera constraints failed. Retrying with basic settings...'
        console.log('Constraint error for:', error.constraint)
        // Don't retry automatically to avoid loops
      } else {
        errorMessage += error.message || 'Unknown error.'
      }
      
      setFeedback(errorMessage)
      setFeedbackType('incorrect')
      speak('Camera access failed. Please check your permissions and try again.')
    }
  }

  const retryBasicCamera = async () => {
    try {
      console.log('Retrying with basic camera constraints...')
      const basicConstraints = { video: true, audio: false }
      const stream = await navigator.mediaDevices.getUserMedia(basicConstraints)
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        streamRef.current = stream
        setCameraEnabled(true)
        setFeedback('Camera ready with basic settings!')
        setFeedbackType('correct')
        speak('Camera connected successfully.')
      }
    } catch (retryError) {
      console.error('Basic camera retry failed:', retryError)
      setFeedback('Camera initialization failed completely. Please refresh and try again.')
      setFeedbackType('incorrect')
    }
  }

  const stopCamera = () => {
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => {
          track.stop()
          console.log('Camera track stopped:', track.kind)
        })
        streamRef.current = null
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null
        videoRef.current.onloadedmetadata = null
      }
      setCameraEnabled(false)
      setIsActive(false)
      setFeedback('Camera stopped')
      setFeedbackType('neutral')
    } catch (error) {
      console.error('Error stopping camera:', error)
    }
  }

  const speak = (text, options = {}) => {
    if (!voiceEnabled || !window.speechSynthesis) {
      console.log('Voice disabled or not supported')
      return
    }
    
    console.log('Speaking:', text)
    
    // Cancel any ongoing speech
    try {
      window.speechSynthesis.cancel()
    } catch (e) {
      console.warn('Could not cancel speech:', e)
    }
    
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = options.rate || 0.9
    utterance.pitch = options.pitch || 1.1
    utterance.volume = options.volume || 0.8
    
    // Load voices if not already loaded
    let voices = window.speechSynthesis.getVoices()
    if (voices.length === 0) {
      // Wait for voices to load
      const voicesChangedHandler = () => {
        voices = window.speechSynthesis.getVoices()
        if (voices.length > 0) {
          setVoice(utterance, voices)
          window.speechSynthesis.removeEventListener('voiceschanged', voicesChangedHandler)
          try {
            window.speechSynthesis.speak(utterance)
          } catch (e) {
            console.error('Speech synthesis error:', e)
          }
        }
      }
      window.speechSynthesis.addEventListener('voiceschanged', voicesChangedHandler)
    } else {
      setVoice(utterance, voices)
      
      utterance.onstart = () => console.log('Speech started')
      utterance.onend = () => console.log('Speech ended')
      utterance.onerror = (e) => {
        console.error('Speech error:', e)
        // Don't throw or fail silently - just log the error
      }
      
      try {
        window.speechSynthesis.speak(utterance)
      } catch (e) {
        console.error('Speech synthesis error:', e)
      }
    }
  }

  const setVoice = (utterance, voices) => {
    const femaleVoice = voices.find(voice => 
      voice.name.includes('Female') || 
      voice.name.includes('Samantha') ||
      voice.name.includes('Karen') ||
      voice.name.includes('Zira') ||
      voice.gender === 'female'
    )
    if (femaleVoice) {
      utterance.voice = femaleVoice
      console.log('Using voice:', femaleVoice.name)
    } else {
      console.log('Using default voice')
    }
  }

  const speakRepCount = (count) => {
    speak(count.toString(), { rate: 1.2, pitch: 1.3 })
  }

  const speakEncouragement = () => {
    const encouragements = [
      'Great job!',
      'Keep it up!',
      'Perfect form!',
      'You got this!',
      'Excellent!',
      'Looking strong!'
    ]
    const randomEncouragement = encouragements[Math.floor(Math.random() * encouragements.length)]
    speak(randomEncouragement, { pitch: 1.4 })
  }

  const startExercise = () => {
    if (!cameraEnabled) {
      setFeedback('Please enable camera first')
      setFeedbackType('incorrect')
      speak('Please enable your camera first')
      return
    }
    
    const exercise = bicepExercises[currentExercise]
    setIsActive(true)
    setRepCount(0)
    setFeedback(`Starting ${exercise.name}`)
    setFeedbackType('correct')
    
    speak(`Starting ${exercise.name}. Get into position.`)
    
    // Countdown before starting
    setTimeout(() => {
      setFeedback('Get ready... 3')
      speak('3')
    }, 2000)
    
    setTimeout(() => {
      setFeedback('Get ready... 2')
      speak('2')
    }, 3000)
    
    setTimeout(() => {
      setFeedback('Get ready... 1')
      speak('1')
    }, 4000)
    
    setTimeout(() => {
      setFeedback('Begin your workout!')
      speak('Start!')
      simulateRepDetection()
    }, 5000)
  }

  const simulateRepDetection = () => {
    if (!isActive) return
    
    const exercise = bicepExercises[currentExercise]
    let currentRep = 0
    const targetReps = exercise.reps
    
    const repInterval = setInterval(() => {
      if (!isActive || currentRep >= targetReps) {
        clearInterval(repInterval)
        if (currentRep >= targetReps) {
          completeExercise()
        }
        return
      }
      
      currentRep++
      setRepCount(currentRep)
      
      // Random feedback for form
      const isCorrectForm = Math.random() > 0.3
      
      if (isCorrectForm) {
        setFeedback(`Rep ${currentRep} - Excellent form!`)
        setFeedbackType('correct')
        
        // Count rep with voice
        speakRepCount(currentRep)
        
        // Add encouragement every 3 reps
        if (currentRep % 3 === 0) {
          setTimeout(() => speakEncouragement(), 800)
        }
      } else {
        setFeedback(`Rep ${currentRep} - Adjust your form`)
        setFeedbackType('incorrect')
        
        // Count rep but add form correction
        speakRepCount(currentRep)
        setTimeout(() => {
          const corrections = [
            'Keep your elbows stable',
            'Control the movement',
            'Squeeze your biceps',
            'Maintain proper posture',
            'Focus on the muscle'
          ]
          const randomCorrection = corrections[Math.floor(Math.random() * corrections.length)]
          speak(randomCorrection)
        }, 1000)
      }
      
      // Update exercise progress
      setExerciseProgress(prev => ({
        ...prev,
        [exercise.id]: {
          completed: currentRep,
          total: targetReps,
          isComplete: currentRep >= targetReps
        }
      }))
      
    }, 2500) // Faster 2.5 seconds per rep
  }

  const completeExercise = () => {
    const exercise = bicepExercises[currentExercise]
    setFeedback(`Outstanding! ${exercise.name} completed!`)
    setFeedbackType('correct')
    setIsActive(false)
    
    // Mark exercise as complete
    setExerciseProgress(prev => ({
      ...prev,
      [exercise.id]: {
        ...prev[exercise.id],
        isComplete: true
      }
    }))

    // Celebration and rest instruction
    speak(`Fantastic! You completed ${exercise.name} with ${exercise.reps} reps!`)
    
    setTimeout(() => {
      speak(`Take a 30 second rest before your next set.`)
      setFeedback('Take a 30 second rest. Great work!')
    }, 2000)

    // Suggest next exercise if available
    setTimeout(() => {
      if (currentExercise < bicepExercises.length - 1) {
        speak('Ready for the next exercise? Select it when you are ready.')
        setFeedback('Ready for the next exercise?')
      } else {
        speak('Congratulations! You completed all exercises!')
        setFeedback('🎉 Workout Complete! Amazing job!')
      }
    }, 6000)
  }

  const resetWorkout = () => {
    setIsActive(false)
    setRepCount(0)
    setCurrentExercise(0)
    setExerciseProgress({})
    setFeedback('Workout reset. Ready to start fresh!')
    setFeedbackType('neutral')
    window.speechSynthesis.cancel()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className={`
        bg-white rounded-3xl shadow-2xl border border-gray-200 w-full max-w-7xl max-h-[95vh] overflow-hidden
        transform transition-all duration-800 ease-out
        ${isExpanding ? 'scale-95 opacity-90' : 'scale-100 opacity-100'}
      `}>
        
        {/* Header */}
        <div className="bg-gradient-to-r from-red-500 to-orange-500 p-6 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <TheraBandIcon className="w-8 h-8" />
              <div>
                <h1 className="text-3xl font-bold font-heading">Smart Training Session</h1>
                <p className="text-orange-100 font-body">AI-powered bicep workout with thera band</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => setVoiceEnabled(!voiceEnabled)}
                className="p-3 bg-white/20 rounded-xl hover:bg-white/30 transition-colors"
              >
                {voiceEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              </button>
              <button 
                onClick={onClose}
                className="p-3 bg-white/20 rounded-xl hover:bg-white/30 transition-colors group"
              >
                <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex h-[calc(95vh-200px)]">
          {/* Left Panel - Exercise List */}
          <div className="w-1/2 bg-gray-50 p-6 overflow-y-auto border-r border-gray-200">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Bicep Exercise Plan</h2>
              <p className="text-gray-600">Complete each exercise with proper form</p>
            </div>

            <div className="space-y-4">
              {bicepExercises.map((exercise, index) => {
                const progress = exerciseProgress[exercise.id]
                const isSelected = currentExercise === index
                const isCompleted = progress?.isComplete
                
                return (
                  <div
                    key={exercise.id}
                    onClick={() => setCurrentExercise(index)}
                    className={`
                      p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 group
                      ${isSelected ? 'border-orange-400 bg-orange-50 shadow-lg scale-102' : 'border-gray-200 bg-white hover:border-orange-300 hover:shadow-md'}
                      ${feedbackType === 'incorrect' && isSelected ? 'border-red-400 bg-red-50' : ''}
                      ${isCompleted ? 'border-green-400 bg-green-50' : ''}
                    `}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="relative">
                        <exercise.icon className="w-12 h-12 flex-shrink-0" />
                        {isCompleted && (
                          <div className="absolute -top-1 -right-1">
                            <CheckmarkIcon className="w-6 h-6" isVisible={true} />
                          </div>
                        )}
                        {isSelected && isActive && (
                          <div className="absolute -top-2 -right-2">
                            <RepCounterIcon className="w-8 h-8" count={repCount} />
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                            {exercise.name}
                          </h3>
                          <span className="text-sm font-medium text-gray-500">
                            {exercise.sets} × {exercise.reps}
                          </span>
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-2">{exercise.instructions}</p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full">
                              {exercise.targetMuscle}
                            </span>
                            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                              {exercise.difficulty}
                            </span>
                          </div>
                          
                          {progress && (
                            <div className="text-xs text-gray-500">
                              {progress.completed}/{progress.total} reps
                            </div>
                          )}
                        </div>
                        
                        {exercise.tips && (
                          <div className="mt-2 text-xs text-gray-500 italic">
                            💡 {exercise.tips}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Panel - Camera Feed */}
          <div className="w-1/2 bg-white p-6 flex flex-col">
            <div className="mb-4">
              <h2 className="text-xl font-bold text-gray-900 mb-2">Live Training View</h2>
              <p className="text-gray-600">Position yourself for optimal tracking</p>
            </div>

            {/* Camera Container */}
            <div className="flex-1 bg-gray-100 rounded-2xl overflow-hidden border-2 border-gray-200 relative">
              {/* Always render video element but control visibility */}
              <div className="relative w-full h-full">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  controls={false}
                  className={`w-full h-full object-cover transition-opacity duration-300 ${cameraEnabled ? 'opacity-100' : 'opacity-0'}`}
                  style={{ transform: 'scaleX(-1)' }} // Mirror effect for better UX
                />
                
                {/* Camera UI Overlays - only show when camera is enabled */}
                {cameraEnabled && (
                  <>
                    {/* Manual play button if autoplay fails */}
                    {streamRef.current && !videoRef.current?.srcObject && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                        <button
                          onClick={() => {
                            if (videoRef.current) {
                              videoRef.current.play().then(() => {
                                setFeedback('Camera ready! Select an exercise to begin.')
                                setFeedbackType('correct')
                              }).catch(e => {
                                console.error('Manual play failed:', e)
                                setFeedback('Manual play failed. Try refreshing.')
                              })
                            }
                          }}
                          className="px-6 py-3 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition-colors flex items-center space-x-2"
                        >
                          <Play className="w-5 h-5" />
                          <span>Start Video</span>
                        </button>
                      </div>
                    )}
                    
                    {/* Feedback Overlay */}
                    <div className="absolute top-4 left-4 right-4">
                      <div className={`
                        p-4 rounded-xl backdrop-blur-sm border
                        ${feedbackType === 'correct' ? 'bg-green-500/90 border-green-400 text-white' : 
                          feedbackType === 'incorrect' ? 'bg-red-500/90 border-red-400 text-white' : 
                          'bg-white/90 border-gray-300 text-gray-900'}
                        transition-all duration-300
                      `}>
                        <div className="flex items-center space-x-3">
                          <Target className="w-5 h-5 flex-shrink-0" />
                          <span className="font-medium">{feedback}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Rep Counter Overlay */}
                    {isActive && (
                      <div className="absolute bottom-4 right-4">
                        <div className="bg-orange-500 text-white p-4 rounded-xl shadow-lg">
                          <div className="text-center">
                            <div className="text-2xl font-bold">{repCount}</div>
                            <div className="text-sm opacity-90">reps</div>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
                
                {/* Camera Setup UI - only show when camera is not enabled */}
                {!cameraEnabled && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                    <div className="text-center">
                      <Camera className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">Camera Access Required</h3>
                      <p className="text-gray-600 mb-4">Enable camera to start your AI-guided workout</p>
                      <div className="space-y-3">
                        <button
                          onClick={startCamera}
                          className="block w-full px-6 py-3 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition-colors flex items-center justify-center space-x-2"
                        >
                          <Camera className="w-5 h-5" />
                          <span>Enable Camera</span>
                        </button>
                        
                        <button
                          onClick={() => window.location.reload()}
                          className="block w-full px-4 py-2 bg-gray-500 text-white font-medium rounded-lg hover:bg-gray-600 transition-colors flex items-center justify-center space-x-2"
                        >
                          <RefreshCw className="w-4 h-4" />
                          <span>Refresh Page</span>
                        </button>
                        
                        <div className="text-xs text-gray-500 text-center space-y-1">
                          <p className="font-medium">Troubleshooting Steps:</p>
                          <p>1. Allow camera permissions when prompted</p>
                          <p>2. Check if another app is using your camera</p>
                          <p>3. Try refreshing the page</p>
                          <p>4. Check browser console (F12) for errors</p>
                          {window.location.protocol !== 'https:' && window.location.hostname !== 'localhost' && 
                            <p className="text-red-500 font-medium">⚠️ Camera requires HTTPS in production</p>
                          }
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Controls */}
            <div className="mt-6 flex items-center justify-center space-x-4">
              {!cameraEnabled ? (
                <button
                  onClick={startCamera}
                  className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 transition-all duration-300 hover:scale-105 flex items-center space-x-2"
                >
                  <Camera className="w-5 h-5" />
                  <span>Enable Camera</span>
                </button>
              ) : (
                <>
                  <button
                    onClick={startExercise}
                    disabled={!cameraEnabled || isActive}
                    className="px-6 py-3 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 flex items-center space-x-2"
                  >
                    <Play className="w-5 h-5" />
                    <span>Start Exercise</span>
                  </button>
                  
                  <button
                    onClick={() => setIsActive(false)}
                    disabled={!isActive}
                    className="px-6 py-3 bg-yellow-500 text-white font-semibold rounded-xl hover:bg-yellow-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 flex items-center space-x-2"
                  >
                    <Pause className="w-5 h-5" />
                    <span>Pause</span>
                  </button>
                  
                  <button
                    onClick={resetWorkout}
                    className="px-6 py-3 bg-gray-500 text-white font-semibold rounded-xl hover:bg-gray-600 transition-all duration-300 hover:scale-105 flex items-center space-x-2"
                  >
                    <RotateCcw className="w-5 h-5" />
                    <span>Reset</span>
                  </button>
                  
                  <button
                    onClick={stopCamera}
                    className="px-6 py-3 bg-red-500 text-white font-semibold rounded-xl hover:bg-red-600 transition-all duration-300 hover:scale-105 flex items-center space-x-2"
                  >
                    <Camera className="w-5 h-5" />
                    <span>Stop Camera</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WorkoutTrainer
