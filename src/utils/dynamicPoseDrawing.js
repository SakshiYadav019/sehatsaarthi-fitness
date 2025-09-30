// Dynamic pose visualization - draws skeleton lines ONLY between detected joints
// No templates, no static poses - just real-time joint tracking

// Define anatomical connections between joints
export const DYNAMIC_POSE_CONNECTIONS = [
  // Head connections
  ['nose', 'leftEye'],
  ['nose', 'rightEye'],
  ['leftEye', 'leftEar'],
  ['rightEye', 'rightEar'],
  
  // Shoulder line
  ['leftShoulder', 'rightShoulder'],
  
  // Left arm chain
  ['leftShoulder', 'leftElbow'],
  ['leftElbow', 'leftWrist'],
  
  // Right arm chain
  ['rightShoulder', 'rightElbow'],
  ['rightElbow', 'rightWrist'],
  
  // Torso connections
  ['leftShoulder', 'leftHip'],
  ['rightShoulder', 'rightHip'],
  ['leftHip', 'rightHip'],
  
  // Left leg chain
  ['leftHip', 'leftKnee'],
  ['leftKnee', 'leftAnkle'],
  
  // Right leg chain
  ['rightHip', 'rightKnee'],
  ['rightKnee', 'rightAnkle']
]

// Joint colors for visual distinction
export const JOINT_COLORS = {
  // Head - Blue tones
  nose: '#3B82F6',
  leftEye: '#1D4ED8',
  rightEye: '#1D4ED8',
  leftEar: '#1E40AF',
  rightEar: '#1E40AF',
  
  // Arms - Green tones
  leftShoulder: '#10B981',
  rightShoulder: '#10B981',
  leftElbow: '#059669',
  rightElbow: '#059669',
  leftWrist: '#047857',
  rightWrist: '#047857',
  
  // Torso - Purple tones
  leftHip: '#8B5CF6',
  rightHip: '#8B5CF6',
  
  // Legs - Orange/Red tones
  leftKnee: '#F97316',
  rightKnee: '#F97316',
  leftAnkle: '#EA580C',
  rightAnkle: '#EA580C'
}

// Line colors for different body parts
export const CONNECTION_COLORS = {
  // Head connections - Light blue
  head: 'rgba(59, 130, 246, 0.8)',
  
  // Arm connections - Green
  leftArm: 'rgba(16, 185, 129, 0.9)',
  rightArm: 'rgba(16, 185, 129, 0.9)',
  
  // Torso connections - Purple
  torso: 'rgba(139, 92, 246, 0.9)',
  
  // Leg connections - Orange
  leftLeg: 'rgba(249, 115, 22, 0.9)',
  rightLeg: 'rgba(249, 115, 22, 0.9)'
}

// Get connection color based on joint pair
const getConnectionColor = (startPart, endPart) => {
  // Head connections
  if (['nose', 'leftEye', 'rightEye', 'leftEar', 'rightEar'].includes(startPart) && 
      ['nose', 'leftEye', 'rightEye', 'leftEar', 'rightEar'].includes(endPart)) {
    return CONNECTION_COLORS.head
  }
  
  // Left arm connections
  if (['leftShoulder', 'leftElbow', 'leftWrist'].includes(startPart) && 
      ['leftShoulder', 'leftElbow', 'leftWrist'].includes(endPart)) {
    return CONNECTION_COLORS.leftArm
  }
  
  // Right arm connections
  if (['rightShoulder', 'rightElbow', 'rightWrist'].includes(startPart) && 
      ['rightShoulder', 'rightElbow', 'rightWrist'].includes(endPart)) {
    return CONNECTION_COLORS.rightArm
  }
  
  // Torso connections
  if (['leftShoulder', 'rightShoulder', 'leftHip', 'rightHip'].includes(startPart) && 
      ['leftShoulder', 'rightShoulder', 'leftHip', 'rightHip'].includes(endPart)) {
    return CONNECTION_COLORS.torso
  }
  
  // Left leg connections
  if (['leftHip', 'leftKnee', 'leftAnkle'].includes(startPart) && 
      ['leftHip', 'leftKnee', 'leftAnkle'].includes(endPart)) {
    return CONNECTION_COLORS.leftLeg
  }
  
  // Right leg connections
  if (['rightHip', 'rightKnee', 'rightAnkle'].includes(startPart) && 
      ['rightHip', 'rightKnee', 'rightAnkle'].includes(endPart)) {
    return CONNECTION_COLORS.rightLeg
  }
  
  // Default color for any other connections
  return 'rgba(255, 255, 255, 0.7)'
}

// Main drawing function - draws ONLY detected joints and connections
export const drawDynamicSkeleton = (canvas, detectedKeypoints, videoWidth, videoHeight) => {
  if (!canvas) {
    console.log('❌ No canvas provided')
    return
  }
  
  if (!detectedKeypoints || detectedKeypoints.length === 0) {
    console.log('❌ No keypoints provided')
    // Still clear the canvas
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    return
  }
  
  const ctx = canvas.getContext('2d')
  
  // Set canvas size to match video FIRST
  if (canvas.width !== videoWidth || canvas.height !== videoHeight) {
    canvas.width = videoWidth
    canvas.height = videoHeight
    console.log(`📐 Canvas resized to ${videoWidth}x${videoHeight}`)
  }
  
  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  
  // Filter keypoints with lower threshold for more visibility
  const validKeypoints = detectedKeypoints.filter(kp => kp.score > 0.1)
  
  console.log(`🎯 Drawing dynamic skeleton with ${validKeypoints.length}/${detectedKeypoints.length} valid keypoints`)
  
  if (validKeypoints.length === 0) {
    console.log('❌ No valid keypoints to draw (threshold: >0.3)')
    // Draw a message on canvas
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'
    ctx.font = '16px Arial'
    ctx.fillText('No pose detected - move into camera view', 20, 40)
    return
  }
  
  // Log some keypoints for debugging
  const samplePoints = validKeypoints.slice(0, 3).map(kp => ({
    part: kp.part,
    x: Math.round(kp.position.x),
    y: Math.round(kp.position.y),
    score: kp.score.toFixed(2)
  }))
  console.log('📍 Sample keypoints for drawing:', samplePoints)
  
  // Create keypoint lookup for fast access
  const keypointMap = new Map()
  validKeypoints.forEach(kp => {
    keypointMap.set(kp.part, kp)
  })
  
  // Draw skeleton connections first (lines behind joints)
  drawSkeletonLines(ctx, keypointMap)
  
  // Draw joints on top of lines
  drawJointMarkers(ctx, validKeypoints)
  
  // Draw info overlay
  drawSkeletonInfo(ctx, validKeypoints, videoWidth, videoHeight)
}

// Draw lines between connected joints
const drawSkeletonLines = (ctx, keypointMap) => {
  console.log('🔗 Drawing skeleton connections...')
  
  DYNAMIC_POSE_CONNECTIONS.forEach(([startPart, endPart]) => {
    const startPoint = keypointMap.get(startPart)
    const endPoint = keypointMap.get(endPart)
    
    // Only draw line if BOTH joints are detected with lower confidence threshold
    if (startPoint && endPoint && 
        startPoint.score > 0.2 && endPoint.score > 0.2) {
      
      const color = getConnectionColor(startPart, endPart)
      
      // Set line style
      ctx.strokeStyle = color
      ctx.lineWidth = 4
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      
      // Draw the connection line
      ctx.beginPath()
      ctx.moveTo(startPoint.position.x, startPoint.position.y)
      ctx.lineTo(endPoint.position.x, endPoint.position.y)
      ctx.stroke()
      
      // Add glow effect for better visibility
      ctx.shadowColor = color
      ctx.shadowBlur = 8
      ctx.stroke()
      ctx.shadowBlur = 0 // Reset shadow
      
      console.log(`✅ Drew line: ${startPart} → ${endPart}`)
    } else {
      // Log skipped connections for debugging
      const startConf = startPoint ? startPoint.score.toFixed(2) : 'N/A'
      const endConf = endPoint ? endPoint.score.toFixed(2) : 'N/A'
      console.log(`⏭️ Skipped line: ${startPart}(${startConf}) → ${endPart}(${endConf})`)
    }
  })
}

// Draw joint markers (circles) at detected positions
const drawJointMarkers = (ctx, validKeypoints) => {
  console.log('🎯 Drawing joint markers...')
  
  validKeypoints.forEach(keypoint => {
    const { position, part, score } = keypoint
    
    if (score < 0.4) return
    
    const color = JOINT_COLORS[part] || '#FFFFFF'
    
    // Joint size based on confidence
    const baseRadius = 6
    const radius = baseRadius + (score * 4) // 6-10px radius based on confidence
    
    // Draw outer glow circle
    ctx.beginPath()
    ctx.arc(position.x, position.y, radius + 3, 0, 2 * Math.PI)
    ctx.fillStyle = `${color}33` // 20% opacity
    ctx.fill()
    
    // Draw main joint circle
    ctx.beginPath()
    ctx.arc(position.x, position.y, radius, 0, 2 * Math.PI)
    ctx.fillStyle = color
    ctx.fill()
    
    // Draw white border for contrast
    ctx.beginPath()
    ctx.arc(position.x, position.y, radius, 0, 2 * Math.PI)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)'
    ctx.lineWidth = 2
    ctx.stroke()
    
    // Draw confidence indicator (inner dot)
    if (score > 0.8) {
      ctx.beginPath()
      ctx.arc(position.x, position.y, radius * 0.4, 0, 2 * Math.PI)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'
      ctx.fill()
    }
  })
}

// Draw info overlay with joint count and confidence stats
const drawSkeletonInfo = (ctx, validKeypoints, width, height) => {
  const jointCount = validKeypoints.length
  const avgConfidence = validKeypoints.reduce((sum, kp) => sum + kp.score, 0) / jointCount
  const highConfJoints = validKeypoints.filter(kp => kp.score > 0.8).length
  
  // Background for info panel
  const panelX = 10
  const panelY = 10
  const panelWidth = 220
  const panelHeight = 80
  
  ctx.fillStyle = 'rgba(0, 0, 0, 0.8)'
  ctx.fillRect(panelX, panelY, panelWidth, panelHeight)
  
  // Border
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)'
  ctx.lineWidth = 1
  ctx.strokeRect(panelX, panelY, panelWidth, panelHeight)
  
  // Text
  ctx.font = 'bold 14px Arial'
  ctx.fillStyle = '#FFFFFF'
  ctx.fillText('🎯 Live Joint Tracking', panelX + 10, panelY + 20)
  
  ctx.font = '12px Arial'
  ctx.fillStyle = '#10B981'
  ctx.fillText(`Joints Detected: ${jointCount}/17`, panelX + 10, panelY + 40)
  
  ctx.fillStyle = '#3B82F6'
  ctx.fillText(`Avg Confidence: ${(avgConfidence * 100).toFixed(0)}%`, panelX + 10, panelY + 55)
  
  ctx.fillStyle = '#F97316'
  ctx.fillText(`High Quality: ${highConfJoints} joints`, panelX + 10, panelY + 70)
  
  // Status indicator
  const statusX = width - 100
  const statusY = 20
  const statusText = jointCount >= 10 ? '🟢 TRACKING' : jointCount >= 5 ? '🟡 PARTIAL' : '🔴 SEARCHING'
  
  ctx.font = 'bold 16px Arial'
  ctx.fillStyle = '#FFFFFF'
  ctx.fillText(statusText, statusX, statusY)
}
