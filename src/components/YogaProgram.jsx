import React, { useState, useRef, useEffect } from 'react'
import { Play, Pause, RotateCcw, Camera, CameraOff } from 'lucide-react'
import YogaPoseVideo from './YogaPoseVideo'
import { WorkingPoseDetector } from '../utils/workingPoseDetection'
import { drawDynamicSkeleton } from '../utils/dynamicPoseDrawing'
import { SmoothPoseTracker } from '../utils/smoothPoseTracking'
import { testCanvasOverlay, drawSimpleSkeleton } from '../utils/debugCanvas'

const YogaProgram = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentPose, setCurrentPose] = useState(0)
  const [cameraEnabled, setCameraEnabled] = useState(false)
  const [feedback, setFeedback] = useState('Position yourself in front of the camera')
  const [feedbackType, setFeedbackType] = useState('neutral') // 'perfect', 'almost', 'adjust', 'neutral'
  const [poseAccuracy, setPoseAccuracy] = useState(0)
  const [detectedKeypoints, setDetectedKeypoints] = useState([])
  
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const overlayCanvasRef = useRef(null)
  const streamRef = useRef(null)
  const poseDetectorRef = useRef(null)
  const detectionIntervalRef = useRef(null)
  const smoothTrackerRef = useRef(new SmoothPoseTracker())

  // Yoga poses data
  const yogaPoses = [
    {
      name: "Mountain Pose (Tadasana)",
      duration: "30 seconds",
      instruction: "Stand tall with feet hip-width apart, arms at your sides",
      keyPoints: ["Straight spine", "Relaxed shoulders", "Even weight distribution"],
      videoSrc: "/videos/mountain-pose.mp4" // You would add actual video files
    },
    {
      name: "Downward Dog (Adho Mukha Svanasana)",
      duration: "45 seconds", 
      instruction: "Form an inverted V-shape with your body",
      keyPoints: ["Straight arms", "Long spine", "Heels reaching toward floor"],
      videoSrc: "/videos/downward-dog.mp4"
    },
    {
      name: "Warrior I (Virabhadrasana I)",
      duration: "30 seconds each side",
      instruction: "Step one foot back, bend front knee, arms up",
      keyPoints: ["Front knee over ankle", "Back leg straight", "Arms reaching up"],
      videoSrc: "/videos/warrior-one.mp4"
    },
    {
      name: "Tree Pose (Vrikshasana)",
      duration: "30 seconds each side",
      instruction: "Balance on one foot, other foot on inner thigh",
      keyPoints: ["Steady balance", "Foot placement", "Hands at heart center"],
      videoSrc: "/videos/tree-pose.mp4"
    }
  ]

  // Clear canvas (no visual overlay)
  const clearCanvas = () => {
    console.log('🧹 CLEARING CANVAS OVERLAY...')
    if (overlayCanvasRef.current) {
      const ctx = overlayCanvasRef.current.getContext('2d')
      ctx.clearRect(0, 0, overlayCanvasRef.current.width, overlayCanvasRef.current.height)
      console.log('✅ Canvas cleared')
    } else {
      console.log('❌ No overlay canvas ref')
    }
  }

  // Start camera access
  const startCamera = async () => {
    try {
      console.log('📷 STEP 1: Requesting camera access...')
      
      // Clear canvas (no visual overlay)
      clearCanvas()
      
      // Check if getUserMedia is supported
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('getUserMedia not supported in this browser')
      }
      
      const constraints = { 
        video: { 
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user' // Front camera
        },
        audio: false 
      }
      
      console.log('📷 STEP 2: Getting user media with constraints:', constraints)
      const stream = await navigator.mediaDevices.getUserMedia(constraints)
      console.log('📷 STEP 3: Camera stream obtained:', stream)
      
      streamRef.current = stream
      
      if (videoRef.current) {
        console.log('📷 STEP 4: Setting video source...')
        videoRef.current.srcObject = stream
        
        // Wait for video to load
        videoRef.current.onloadedmetadata = () => {
          console.log('📷 STEP 5: Video metadata loaded, playing...')
          videoRef.current.play().catch(e => console.error('Play error:', e))
        }
        
        videoRef.current.onplay = () => {
          console.log('📷 STEP 6: Video is now playing!')
          console.log('📷 Setting camera enabled to TRUE...')
          setCameraEnabled(true)
          setFeedback('🎥 Camera active! Starting AI pose detection...')
          setFeedbackType('neutral')
          
          console.log('📷 STEP 7: About to start pose detection in 2 seconds...')
          console.log('📷 Checking pose detector ref:', !!poseDetectorRef.current)
          console.log('📷 Checking if model is loaded:', poseDetectorRef.current?.isLoaded)
          
          setTimeout(() => {
            console.log('🚀 STEP 8: Starting pose detection NOW!')
            // Check the ACTUAL current state, not the old closure value
            console.log('🚀 Video ref exists:', !!videoRef.current)
            console.log('🚀 Pose detector exists:', !!poseDetectorRef.current)
            console.log('🚀 Model loaded:', poseDetectorRef.current?.isLoaded)
            
            // Force camera enabled state for pose detection
            console.log('🚀 FORCING camera enabled for pose detection...')
            startPoseDetection()
            setFeedback('🤖 AI is watching! Strike a pose!')
          }, 2000) // Wait 2s for camera to stabilize
        }
        
        videoRef.current.onerror = (error) => {
          console.error('❌ Video element error:', error)
          setFeedback('Video playback error')
          setFeedbackType('adjust')
        }
      } else {
        console.error('❌ Video ref is null!')
      }
      
    } catch (error) {
      console.error('Camera access error:', error)
      let errorMessage = 'Unable to access camera.'
      
      if (error.name === 'NotAllowedError') {
        errorMessage = 'Camera permission denied. Please allow camera access and try again.'
      } else if (error.name === 'NotFoundError') {
        errorMessage = 'No camera found. Please connect a camera and try again.'
      } else if (error.name === 'NotSupportedError') {
        errorMessage = 'Camera not supported in this browser.'
      }
      
      setFeedback(errorMessage)
      setFeedbackType('adjust')
      setCameraEnabled(false)
    }
  }

  // Stop camera
  const stopCamera = () => {
    console.log('📷 STOPPING CAMERA...')
    
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => {
        console.log('📷 Stopping track:', track.kind)
        track.stop()
      })
      streamRef.current = null
    }
    
    if (videoRef.current) {
      videoRef.current.srcObject = null
      videoRef.current.onloadedmetadata = null
      videoRef.current.onplay = null
      videoRef.current.onerror = null
    }
    
    console.log('📷 Setting camera enabled to FALSE...')
    setCameraEnabled(false)
    setFeedback('Camera stopped')
    setFeedbackType('neutral')
    setPoseAccuracy(0)
    setDetectedKeypoints([]) // Clear pose overlay
    stopPoseDetection()
    
    // Clear the pose overlay canvas
    if (overlayCanvasRef.current) {
      const ctx = overlayCanvasRef.current.getContext('2d')
      ctx.clearRect(0, 0, overlayCanvasRef.current.width, overlayCanvasRef.current.height)
    }
  }

  // Initialize pose detector
  useEffect(() => {
    console.log('🚀 YOGA PROGRAM COMPONENT MOUNTED!')
    
    const initializePoseDetector = async () => {
      try {
        console.log('🔄 Step 1: Starting pose detector initialization...')
        poseDetectorRef.current = new WorkingPoseDetector()
        console.log('🔄 Step 2: WorkingPoseDetector created')
        
        console.log('🔄 Step 3: Loading model...')
        const success = await poseDetectorRef.current.loadModel()
        console.log('🔄 Step 4: Model load result:', success)
        
        if (success) {
          console.log('✅ SUCCESS: Real TensorFlow.js PoseNet ready!')
          setFeedback('🤖 TensorFlow.js PoseNet loaded! Start your camera to begin real joint tracking.')
        } else {
          console.log('❌ FAILED: PoseNet failed to load')
          setFeedback('❌ Real pose detection unavailable. You can still follow the video instructions.')
        }
      } catch (error) {
        console.error('❌ CRITICAL ERROR in pose detector initialization:', error)
        setFeedback('❌ Pose detection error. You can still follow the video instructions.')
      }
    }
    
    console.log('🔄 About to call initializePoseDetector...')
    initializePoseDetector()
  }, [])

  // Real pose detection using TensorFlow.js PoseNet
  const startPoseDetection = () => {
    if (detectionIntervalRef.current) {
      clearInterval(detectionIntervalRef.current)
    }

    console.log('🎯 Pose detection interval started!')
    let detectionCount = 0
    
    detectionIntervalRef.current = setInterval(async () => {
      detectionCount++
      console.log(`🔄 Detection cycle #${detectionCount}`)
      
      // Check if camera stream is actually active instead of relying on state
      const hasActiveStream = videoRef.current && 
                             videoRef.current.srcObject && 
                             videoRef.current.readyState >= 3 // HAVE_FUTURE_DATA
      
      console.log('🔍 Camera state check:')
      console.log('   - cameraEnabled state:', cameraEnabled)
      console.log('   - videoRef.current exists:', !!videoRef.current)
      console.log('   - videoRef.current.srcObject:', !!videoRef.current?.srcObject)
      console.log('   - videoRef.current.readyState:', videoRef.current?.readyState)
      console.log('   - videoRef.current.videoWidth:', videoRef.current?.videoWidth)
      console.log('   - videoRef.current.videoHeight:', videoRef.current?.videoHeight)
      console.log('   - hasActiveStream:', hasActiveStream)
      
      if (!hasActiveStream) {
        console.log('❌ No active camera stream, skipping detection')
        // Clear pose overlay when no camera
        if (overlayCanvasRef.current) {
          const ctx = overlayCanvasRef.current.getContext('2d')
          ctx.clearRect(0, 0, overlayCanvasRef.current.width, overlayCanvasRef.current.height)
        }
        return
      }
      
      if (!poseDetectorRef.current?.isLoaded) {
        console.log('❌ Pose detector not loaded, skipping detection')
        return
      }

      try {
        console.log('🔍 Detecting pose...')
        // Detect pose from video
        const detectedPose = await poseDetectorRef.current.detectPose(videoRef.current)
        
        // Get current pose name for analysis
        const currentPoseName = yogaPoses[currentPose].name.toLowerCase()
        let targetPose = 'mountain'
        
        if (currentPoseName.includes('downward dog')) {
          targetPose = 'downward-dog'
        } else if (currentPoseName.includes('warrior')) {
          targetPose = 'warrior'
        } else if (currentPoseName.includes('tree')) {
          targetPose = 'tree'
        }

        console.log(`🎯 Analyzing ${targetPose} pose...`)
        
        // Analyze pose accuracy
        const analysis = poseDetectorRef.current.analyzePose(detectedPose, targetPose)
        
        // Apply smooth tracking for fluid movement
        const smoothedPose = smoothTrackerRef.current.smoothPose(
          { keypoints: analysis.keypoints }, 
          targetPose
        )
        
        console.log(`📊 Pose analysis: ${targetPose}, Accuracy: ${analysis.accuracy}%`)
        
        setPoseAccuracy(analysis.accuracy)
        setFeedback(`🤖 AI: ${analysis.feedback}`)
        
        // Update keypoints for visualization immediately with smoothing
        if (smoothedPose && smoothedPose.keypoints && smoothedPose.keypoints.length > 0) {
          setDetectedKeypoints(smoothedPose.keypoints)
          
          // Clear any existing overlay (no skeleton drawing)
          if (overlayCanvasRef.current) {
            const ctx = overlayCanvasRef.current.getContext('2d')
            ctx.clearRect(0, 0, overlayCanvasRef.current.width, overlayCanvasRef.current.height)
          }
        }
        
        if (analysis.accuracy >= 85) {
          setFeedbackType('perfect')
          console.log('🌟 PERFECT pose detected!')
        } else if (analysis.accuracy >= 70) {
          setFeedbackType('almost')
          console.log('⚡ ALMOST there!')
        } else if (analysis.accuracy >= 50) {
          setFeedbackType('adjust')
          console.log('🎯 ADJUST needed')
        } else {
          setFeedbackType('adjust')
          console.log('🔄 REPOSITION required')
        }

      } catch (error) {
        console.error('❌ Pose detection error:', error)
        setFeedback('🚫 Pose detection temporarily unavailable')
        setFeedbackType('neutral')
      }
    }, 150) // Analyze every 150ms for real-time joint tracking
  }

  // Stop pose detection
  const stopPoseDetection = () => {
    if (detectionIntervalRef.current) {
      clearInterval(detectionIntervalRef.current)
      detectionIntervalRef.current = null
    }
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
      }
      stopPoseDetection()
    }
  }, [])

  const getFeedbackColor = () => {
    switch (feedbackType) {
      case 'perfect': return 'text-green-400 bg-green-500/20 border-green-500/30'
      case 'almost': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30'
      case 'adjust': return 'text-orange-400 bg-orange-500/20 border-orange-500/30'
      default: return 'text-blue-400 bg-blue-500/20 border-blue-500/30'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-white mb-4">
            🧘 Yoga Session with Unni
          </h1>
          <p className="text-xl text-white/80 font-body">
            Follow along and get real-time pose corrections
          </p>
        </div>
      </div>

      {/* Main Content */}
          <div className="max-w-7xl mx-auto">
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-4">
          
          {/* Left Side - Instruction Video */}
          <div className="space-y-6">
            {/* Video Player */}
            <div className="relative bg-black rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-video">
                <YogaPoseVideo 
                  pose={yogaPoses[currentPose].name} 
                  isPlaying={isPlaying}
                />
              </div>
              
              {/* Video Controls */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg text-white hover:bg-white/30 transition-colors clickable"
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                
                <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-lg text-white text-sm">
                  {yogaPoses[currentPose].duration}
                </div>
              </div>
            </div>

            {/* Pose Information */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4 font-heading">
                Current Pose: {yogaPoses[currentPose].name}
              </h3>
              <div className="space-y-3">
                <p className="text-white/90 font-body text-lg">
                  {yogaPoses[currentPose].instruction}
                </p>
                <div>
                  <h4 className="text-white font-semibold mb-2">Key Points:</h4>
                  <ul className="space-y-1">
                    {yogaPoses[currentPose].keyPoints.map((point, index) => (
                      <li key={index} className="text-white/80 flex items-center space-x-2">
                        <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Pose Navigation */}
            <div className="flex space-x-4">
              <button
                onClick={() => setCurrentPose(Math.max(0, currentPose - 1))}
                disabled={currentPose === 0}
                className="flex-1 bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 rounded-xl transition-colors clickable"
              >
                Previous Pose
              </button>
              <button
                onClick={() => setCurrentPose(Math.min(yogaPoses.length - 1, currentPose + 1))}
                disabled={currentPose === yogaPoses.length - 1}
                className="flex-1 bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 rounded-xl transition-colors clickable"
              >
                Next Pose
              </button>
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
                        
                        {/* Hidden Pose Overlay Canvas (for future use) */}
                        <canvas
                          ref={overlayCanvasRef}
                          className="absolute inset-0 w-full h-full pointer-events-none opacity-0"
                          style={{ 
                            zIndex: 10,
                            transform: 'scaleX(-1)',
                            backgroundColor: 'transparent',
                            display: 'none'
                          }}
                          width={640}
                          height={480}
                        />
                
                {!cameraEnabled && (
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                    <div className="text-center text-white">
                      <CameraOff className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <p className="text-lg">Camera is off</p>
                      <p className="text-sm opacity-70">Enable camera to start pose detection</p>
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
                        : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                    }`}
                  >
                    {cameraEnabled ? <CameraOff className="w-5 h-5" /> : <Camera className="w-5 h-5" />}
                    <span>{cameraEnabled ? 'Stop Camera' : 'Start Camera'}</span>
                  </button>

                  {/* Clear Canvas Button */}
                  <button
                    onClick={clearCanvas}
                    className="px-3 py-1 bg-gray-500/20 text-gray-400 hover:bg-gray-500/30 rounded-lg transition-colors clickable text-sm"
                  >
                    Clear
                  </button>

                  {cameraEnabled && (
                    <div className="bg-black/50 backdrop-blur-sm px-3 py-1 rounded-lg text-white text-sm">
                      Live Feed
                    </div>
                  )}
                </div>
            </div>

            {/* Real-time Feedback */}
            <div className={`rounded-2xl p-6 border-2 transition-all duration-500 ${getFeedbackColor()}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold font-heading">Unni's Feedback</h3>
                {cameraEnabled && (
                  <div className="text-right">
                    <div className="text-2xl font-bold">{Math.round(poseAccuracy)}%</div>
                    <div className="text-sm opacity-80">Accuracy</div>
                  </div>
                )}
              </div>
              
              <p className="text-lg font-body mb-4">{feedback}</p>
              
              {cameraEnabled && (
                <div className="space-y-3">
                  {/* Accuracy Bar */}
                  <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        poseAccuracy >= 85 ? 'bg-green-400' :
                        poseAccuracy >= 70 ? 'bg-yellow-400' :
                        'bg-orange-400'
                      }`}
                      style={{ width: `${poseAccuracy}%` }}
                    ></div>
                  </div>
                  
                  {/* Tips */}
                  <div className="text-sm opacity-90">
                    💡 <strong>Tip:</strong> Make sure you're well-lit and fully visible in the camera frame
                  </div>
                </div>
              )}
            </div>

            {/* Session Info */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold text-white mb-4 font-heading">Session Progress</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-white">
                  <span>Current Pose:</span>
                  <span>{currentPose + 1} of {yogaPoses.length}</span>
                </div>
                <div className="flex justify-between text-white">
                  <span>Session Time:</span>
                  <span>5:30 / 15:00</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div className="bg-purple-400 h-2 rounded-full" style={{ width: '37%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default YogaProgram
