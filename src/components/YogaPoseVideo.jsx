import React, { useRef, useEffect, useState } from 'react'

const YogaPoseVideo = ({ pose, isPlaying }) => {
  const imageRef = useRef(null)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)

  // Yoga pose instruction images
  const poseImages = {
    'Mountain Pose (Tadasana)': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'Downward Dog (Adho Mukha Svanasana)': 'https://images.unsplash.com/photo-1506629905607-79a7f3d4be67?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'Warrior I (Virabhadrasana I)': 'https://images.unsplash.com/photo-1540206395-68808572332f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'Tree Pose (Vrikshasana)': 'https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }

  // Reset image when pose changes
  useEffect(() => {
    setImageLoaded(false)
    setImageError(false)
  }, [pose])

  const handleImageLoaded = () => {
    console.log('Pose image loaded successfully')
    setImageLoaded(true)
    setImageError(false)
  }

  const handleImageError = () => {
    console.log('Pose image failed to load, showing animation fallback')
    setImageError(true)
    setImageLoaded(false)
  }

  const getPoseImage = () => {
    return poseImages[pose] || null
  }

  const poseAnimations = {
    'Mountain Pose (Tadasana)': (
      <div className="relative w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
        <div className="relative">
          {/* Person standing straight */}
          <div className={`transition-all duration-1000 ${isPlaying ? 'animate-pulse' : ''}`}>
            {/* Head */}
            <div className="w-8 h-8 bg-amber-200 rounded-full mx-auto mb-2"></div>
            {/* Body */}
            <div className="w-6 h-16 bg-amber-300 rounded-lg mx-auto mb-2"></div>
            {/* Arms */}
            <div className="flex justify-center mb-2">
              <div className="w-2 h-12 bg-amber-300 rounded-full rotate-12 mr-2"></div>
              <div className="w-2 h-12 bg-amber-300 rounded-full -rotate-12 ml-2"></div>
            </div>
            {/* Legs */}
            <div className="flex justify-center">
              <div className="w-3 h-16 bg-amber-400 rounded-full mr-1"></div>
              <div className="w-3 h-16 bg-amber-400 rounded-full ml-1"></div>
            </div>
          </div>
          
          {/* Instructions overlay */}
          <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 text-center text-white text-sm">
            <div className="bg-black/50 rounded-lg px-3 py-1 mb-2">Stand Tall & Straight</div>
            <div className="flex space-x-2 justify-center">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-ping" style={{animationDelay: '0.3s'}}></div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-ping" style={{animationDelay: '0.6s'}}></div>
            </div>
          </div>
        </div>
      </div>
    ),

    'Downward Dog (Adho Mukha Svanasana)': (
      <div className="relative w-full h-full bg-gradient-to-br from-green-400 to-teal-500 flex items-center justify-center">
        <div className="relative">
          {/* Downward dog position */}
          <div className={`transition-all duration-1000 ${isPlaying ? 'animate-bounce' : ''}`}>
            {/* Head (down) */}
            <div className="w-6 h-6 bg-amber-200 rounded-full mb-4 mx-auto"></div>
            {/* Body angled */}
            <div className="w-8 h-12 bg-amber-300 rounded-lg transform rotate-45 mx-auto mb-4"></div>
            {/* Arms extended */}
            <div className="flex justify-center mb-4">
              <div className="w-12 h-2 bg-amber-300 rounded-full transform -rotate-45"></div>
            </div>
            {/* Legs */}
            <div className="flex justify-center">
              <div className="w-2 h-12 bg-amber-400 rounded-full transform rotate-12 mr-1"></div>
              <div className="w-2 h-12 bg-amber-400 rounded-full transform -rotate-12 ml-1"></div>
            </div>
          </div>
          
          <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-center text-white text-sm">
            <div className="bg-black/50 rounded-lg px-3 py-1">Inverted V-Shape</div>
          </div>
        </div>
      </div>
    ),

    'Warrior I (Virabhadrasana I)': (
      <div className="relative w-full h-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
        <div className="relative">
          <div className={`transition-all duration-1000 ${isPlaying ? 'animate-pulse' : ''}`}>
            {/* Head */}
            <div className="w-8 h-8 bg-amber-200 rounded-full mx-auto mb-2"></div>
            {/* Arms up */}
            <div className="flex justify-center mb-2">
              <div className="w-2 h-12 bg-amber-300 rounded-full -rotate-45 mr-4"></div>
              <div className="w-2 h-12 bg-amber-300 rounded-full rotate-45 ml-4"></div>
            </div>
            {/* Body */}
            <div className="w-6 h-12 bg-amber-300 rounded-lg mx-auto mb-2"></div>
            {/* Legs in lunge */}
            <div className="flex justify-center">
              <div className="w-3 h-12 bg-amber-400 rounded-full transform rotate-12 mr-2"></div>
              <div className="w-3 h-16 bg-amber-400 rounded-full ml-2"></div>
            </div>
          </div>
          
          <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-center text-white text-sm">
            <div className="bg-black/50 rounded-lg px-3 py-1">Warrior Lunge</div>
          </div>
        </div>
      </div>
    ),

    'Tree Pose (Vrikshasana)': (
      <div className="relative w-full h-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center">
        <div className="relative">
          <div className={`transition-all duration-1000 ${isPlaying ? 'animate-sway' : ''}`}>
            {/* Head */}
            <div className="w-8 h-8 bg-amber-200 rounded-full mx-auto mb-2"></div>
            {/* Arms in prayer or up */}
            <div className="flex justify-center mb-2">
              <div className="w-1 h-8 bg-amber-300 rounded-full mr-1"></div>
              <div className="w-1 h-8 bg-amber-300 rounded-full ml-1"></div>
            </div>
            {/* Body */}
            <div className="w-6 h-14 bg-amber-300 rounded-lg mx-auto mb-2"></div>
            {/* Standing leg and bent leg */}
            <div className="flex justify-center">
              <div className="w-3 h-16 bg-amber-400 rounded-full"></div>
              <div className="w-2 h-8 bg-amber-400 rounded-full transform rotate-45 ml-1"></div>
            </div>
          </div>
          
          <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-center text-white text-sm">
            <div className="bg-black/50 rounded-lg px-3 py-1">Balance & Focus</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full h-full relative overflow-hidden rounded-xl">
      {/* Pose Image Layer */}
      {!imageError && getPoseImage() && (
        <img
          ref={imageRef}
          src={getPoseImage()}
          alt={`${pose} demonstration`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={handleImageLoaded}
          onError={handleImageError}
        />
      )}
      
      {/* Loading Overlay */}
      {!imageLoaded && !imageError && getPoseImage() && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20">
          <div className="text-white text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-2"></div>
            <p className="text-sm">Loading pose image...</p>
          </div>
        </div>
      )}
      
      {/* Animation Fallback Layer - only show when image failed or not available */}
      {(imageError || !getPoseImage()) && (
        <div className="absolute inset-0 w-full h-full">
          {poseAnimations[pose] || (
            <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center">
              <div className="text-white text-center">
                <div className="text-4xl mb-2">🧘‍♀️</div>
                <p className="text-sm">Pose: {pose}</p>
                <p className="text-xs mt-2 opacity-70">Animated demonstration</p>
              </div>
            </div>
          )}
        </div>
      )}
      
      {/* Study Overlay - shows when not "playing" */}
      {!isPlaying && imageLoaded && (
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center z-10">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <div className="text-2xl">👁️</div>
          </div>
        </div>
      )}
      
      {/* Pose info overlay */}
      <div className="absolute bottom-4 left-4 right-4 z-10">
        <div className="bg-black/50 backdrop-blur-sm rounded-lg px-3 py-2 text-white text-sm">
          <div className="font-semibold">{pose}</div>
          <div className="text-xs opacity-80 mt-1">
            {!imageLoaded && !imageError && getPoseImage() ? '⏳ Loading...' :
             imageError || !getPoseImage() ? '🎨 Animation' :
             isPlaying ? '👁️ Study the pose' : '📚 Tap to study'}
          </div>
        </div>
      </div>
    </div>
  )
}

export default YogaPoseVideo
