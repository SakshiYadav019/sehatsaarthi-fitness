// Pose visualization utilities
export const POSE_CONNECTIONS = [
  // Head to shoulders
  ['nose', 'leftEye'],
  ['nose', 'rightEye'],
  ['leftEye', 'leftEar'],
  ['rightEye', 'rightEar'],
  
  // Torso
  ['leftShoulder', 'rightShoulder'],
  ['leftShoulder', 'leftElbow'],
  ['rightShoulder', 'rightElbow'],
  ['leftElbow', 'leftWrist'],
  ['rightElbow', 'rightWrist'],
  ['leftShoulder', 'leftHip'],
  ['rightShoulder', 'rightHip'],
  ['leftHip', 'rightHip'],
  
  // Legs
  ['leftHip', 'leftKnee'],
  ['rightHip', 'rightKnee'],
  ['leftKnee', 'leftAnkle'],
  ['rightKnee', 'rightAnkle']
]

export const KEYPOINT_COLORS = {
  // Head
  nose: '#ff6b6b',
  leftEye: '#4ecdc4',
  rightEye: '#4ecdc4',
  leftEar: '#45b7d1',
  rightEar: '#45b7d1',
  
  // Arms
  leftShoulder: '#96ceb4',
  rightShoulder: '#96ceb4',
  leftElbow: '#ffeaa7',
  rightElbow: '#ffeaa7',
  leftWrist: '#fd79a8',
  rightWrist: '#fd79a8',
  
  // Torso
  leftHip: '#a29bfe',
  rightHip: '#a29bfe',
  
  // Legs
  leftKnee: '#fd79a8',
  rightKnee: '#fd79a8',
  leftAnkle: '#fdcb6e',
  rightAnkle: '#fdcb6e'
}

// Target pose templates for correction
export const TARGET_POSES = {
  mountain: {
    // Ideal mountain pose keypoint positions (normalized 0-1)
    nose: { x: 0.5, y: 0.15 },
    leftShoulder: { x: 0.42, y: 0.35 },
    rightShoulder: { x: 0.58, y: 0.35 },
    leftElbow: { x: 0.38, y: 0.55 },
    rightElbow: { x: 0.62, y: 0.55 },
    leftWrist: { x: 0.35, y: 0.75 },
    rightWrist: { x: 0.65, y: 0.75 },
    leftHip: { x: 0.45, y: 0.68 },
    rightHip: { x: 0.55, y: 0.68 },
    leftKnee: { x: 0.45, y: 0.85 },
    rightKnee: { x: 0.55, y: 0.85 },
    leftAnkle: { x: 0.45, y: 0.95 },
    rightAnkle: { x: 0.55, y: 0.95 }
  },
  'downward-dog': {
    nose: { x: 0.5, y: 0.7 },
    leftShoulder: { x: 0.35, y: 0.4 },
    rightShoulder: { x: 0.65, y: 0.4 },
    leftWrist: { x: 0.25, y: 0.6 },
    rightWrist: { x: 0.75, y: 0.6 },
    leftHip: { x: 0.4, y: 0.2 },
    rightHip: { x: 0.6, y: 0.2 },
    leftKnee: { x: 0.35, y: 0.4 },
    rightKnee: { x: 0.65, y: 0.4 },
    leftAnkle: { x: 0.3, y: 0.8 },
    rightAnkle: { x: 0.7, y: 0.8 }
  },
  warrior: {
    nose: { x: 0.5, y: 0.1 },
    leftShoulder: { x: 0.42, y: 0.25 },
    rightShoulder: { x: 0.58, y: 0.25 },
    leftWrist: { x: 0.35, y: 0.05 }, // Arms up
    rightWrist: { x: 0.65, y: 0.05 },
    leftHip: { x: 0.4, y: 0.55 },
    rightHip: { x: 0.6, y: 0.55 },
    leftKnee: { x: 0.35, y: 0.75 }, // Front leg bent
    rightKnee: { x: 0.65, y: 0.85 }, // Back leg straight
    leftAnkle: { x: 0.3, y: 0.95 },
    rightAnkle: { x: 0.7, y: 0.95 }
  },
  tree: {
    nose: { x: 0.5, y: 0.1 },
    leftShoulder: { x: 0.42, y: 0.25 },
    rightShoulder: { x: 0.58, y: 0.25 },
    leftWrist: { x: 0.45, y: 0.15 }, // Prayer position
    rightWrist: { x: 0.55, y: 0.15 },
    leftHip: { x: 0.45, y: 0.55 },
    rightHip: { x: 0.55, y: 0.55 },
    leftKnee: { x: 0.3, y: 0.7 }, // Lifted leg
    rightKnee: { x: 0.5, y: 0.85 }, // Standing leg
    leftAnkle: { x: 0.45, y: 0.65 }, // Foot on thigh
    rightAnkle: { x: 0.5, y: 0.95 }
  }
}

export const drawPoseOverlay = (canvas, keypoints, videoWidth, videoHeight, targetPose = 'mountain') => {
  if (!canvas) return
  
  const ctx = canvas.getContext('2d')
  
  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  
  // Set canvas size to match video
  canvas.width = videoWidth
  canvas.height = videoHeight
  
  // Draw target pose first (as reference)
  drawTargetPose(ctx, targetPose, videoWidth, videoHeight)
  
  // Draw detected pose and corrections
  if (keypoints && keypoints.length > 0) {
    const validKeypoints = keypoints.filter(kp => kp.score > 0.3)
    drawDetectedPose(ctx, validKeypoints, videoWidth, videoHeight)
    drawCorrections(ctx, validKeypoints, targetPose, videoWidth, videoHeight)
  }
  
  // Draw legend
  drawLegend(ctx, videoWidth, videoHeight)
}

const drawTargetPose = (ctx, targetPose, width, height) => {
  const template = TARGET_POSES[targetPose]
  if (!template) return
  
  // Draw target pose skeleton in green
  ctx.strokeStyle = 'rgba(0, 255, 0, 0.4)'
  ctx.lineWidth = 2
  ctx.setLineDash([5, 5]) // Dashed lines for target
  
  // Draw target connections
  POSE_CONNECTIONS.forEach(([startPart, endPart]) => {
    const startPoint = template[startPart]
    const endPoint = template[endPart]
    
    if (startPoint && endPoint) {
      ctx.beginPath()
      ctx.moveTo(startPoint.x * width, startPoint.y * height)
      ctx.lineTo(endPoint.x * width, endPoint.y * height)
      ctx.stroke()
    }
  })
  
  // Draw target keypoints
  Object.entries(template).forEach(([part, position]) => {
    ctx.beginPath()
    ctx.arc(position.x * width, position.y * height, 4, 0, 2 * Math.PI)
    ctx.fillStyle = 'rgba(0, 255, 0, 0.6)'
    ctx.fill()
    ctx.strokeStyle = 'rgba(0, 255, 0, 0.8)'
    ctx.lineWidth = 1
    ctx.setLineDash([])
    ctx.stroke()
  })
  
  // Reset line dash
  ctx.setLineDash([])
}

const drawDetectedPose = (ctx, validKeypoints, width, height) => {
  if (validKeypoints.length === 0) return
  
  // Draw detected connections
  ctx.lineWidth = 3
  ctx.strokeStyle = 'rgba(0, 255, 255, 0.8)'
  
  POSE_CONNECTIONS.forEach(([startPart, endPart]) => {
    const startPoint = validKeypoints.find(kp => kp.part === startPart)
    const endPoint = validKeypoints.find(kp => kp.part === endPart)
    
    if (startPoint && endPoint && startPoint.score > 0.5 && endPoint.score > 0.5) {
      ctx.beginPath()
      ctx.moveTo(startPoint.position.x, startPoint.position.y)
      ctx.lineTo(endPoint.position.x, endPoint.position.y)
      ctx.stroke()
    }
  })
  
  // Draw detected keypoints
  validKeypoints.forEach(keypoint => {
    const { position, part, score } = keypoint
    
    if (score < 0.4) return
    
    const color = KEYPOINT_COLORS[part] || '#ffffff'
    const radius = Math.max(4, 8 * score)
    
    // Draw keypoint circle
    ctx.beginPath()
    ctx.arc(position.x, position.y, radius, 0, 2 * Math.PI)
    ctx.fillStyle = color
    ctx.fill()
    
    // Draw keypoint border
    ctx.beginPath()
    ctx.arc(position.x, position.y, radius, 0, 2 * Math.PI)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)'
    ctx.lineWidth = 2
    ctx.stroke()
  })
}

const drawCorrections = (ctx, validKeypoints, targetPose, width, height) => {
  const template = TARGET_POSES[targetPose]
  if (!template) return
  
  // Draw joint-to-joint correction lines for all body parts
  validKeypoints.forEach(keypoint => {
    const { position, part, score } = keypoint
    const targetPos = template[part]
    
    if (!targetPos || score < 0.4) return
    
    const targetX = targetPos.x * width
    const targetY = targetPos.y * height
    const currentX = position.x
    const currentY = position.y
    
    // Calculate distance from target
    const distance = Math.sqrt((targetX - currentX) ** 2 + (targetY - currentY) ** 2)
    const threshold = 30 // pixels - more sensitive threshold
    
    if (distance > threshold) {
      // Draw correction line connecting current to target position
      drawCorrectionLine(ctx, currentX, currentY, targetX, targetY, distance, part)
      
      // Draw joint labels for major corrections
      if (distance > 60 && ['leftShoulder', 'rightShoulder', 'leftHip', 'rightHip', 'leftKnee', 'rightKnee'].includes(part)) {
        drawJointLabel(ctx, currentX, currentY, targetX, targetY, part, distance)
      }
    } else {
      // Draw "perfect alignment" indicator
      drawPerfectIndicator(ctx, currentX, currentY, part)
    }
  })
  
  // Draw overall alignment score
  drawAlignmentScore(ctx, validKeypoints, template, width, height)
}

const drawCorrectionLine = (ctx, currentX, currentY, targetX, targetY, distance, part) => {
  // Line color based on distance and body part importance
  const isImportantJoint = ['leftShoulder', 'rightShoulder', 'leftHip', 'rightHip', 'nose'].includes(part)
  const intensity = Math.min(1, distance / 100)
  
  if (isImportantJoint) {
    // Important joints get bright red/orange lines
    const red = 255
    const green = Math.round(100 * (1 - intensity))
    ctx.strokeStyle = `rgba(${red}, ${green}, 0, 0.9)`
    ctx.lineWidth = 4
  } else {
    // Other joints get yellow/orange lines
    const red = Math.round(255 * intensity)
    const green = Math.round(200 * (1 - intensity * 0.3))
    ctx.strokeStyle = `rgba(${red}, ${green}, 50, 0.7)`
    ctx.lineWidth = 3
  }
  
  // Draw dashed correction line
  ctx.setLineDash([8, 4])
  ctx.beginPath()
  ctx.moveTo(currentX, currentY)
  ctx.lineTo(targetX, targetY)
  ctx.stroke()
  ctx.setLineDash([]) // Reset dash
  
  // Draw current position marker (your joint)
  ctx.beginPath()
  ctx.arc(currentX, currentY, 6, 0, 2 * Math.PI)
  ctx.fillStyle = 'rgba(255, 100, 100, 0.8)' // Red = current position
  ctx.fill()
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)'
  ctx.lineWidth = 2
  ctx.stroke()
  
  // Draw target position marker (where you should be)
  ctx.beginPath()
  ctx.arc(targetX, targetY, 6, 0, 2 * Math.PI)
  ctx.fillStyle = 'rgba(100, 255, 100, 0.8)' // Green = target position
  ctx.fill()
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)'
  ctx.lineWidth = 2
  ctx.stroke()
  
  // Draw arrow pointing to target
  drawDirectionArrow(ctx, currentX, currentY, targetX, targetY)
}

const drawDirectionArrow = (ctx, fromX, fromY, toX, toY) => {
  const angle = Math.atan2(toY - fromY, toX - fromX)
  const distance = Math.sqrt((toX - fromX) ** 2 + (toY - fromY) ** 2)
  const arrowSize = Math.min(12, distance * 0.15)
  
  // Position arrow at 70% along the line
  const arrowX = fromX + (toX - fromX) * 0.7
  const arrowY = fromY + (toY - fromY) * 0.7
  
  ctx.fillStyle = 'rgba(255, 255, 0, 0.9)' // Bright yellow arrow
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.5)'
  ctx.lineWidth = 1
  
  ctx.beginPath()
  ctx.moveTo(arrowX, arrowY)
  ctx.lineTo(
    arrowX - arrowSize * Math.cos(angle - Math.PI / 6),
    arrowY - arrowSize * Math.sin(angle - Math.PI / 6)
  )
  ctx.lineTo(
    arrowX - arrowSize * Math.cos(angle + Math.PI / 6),
    arrowY - arrowSize * Math.sin(angle + Math.PI / 6)
  )
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
}

const drawJointLabel = (ctx, currentX, currentY, targetX, targetY, part, distance) => {
  const midX = (currentX + targetX) / 2
  const midY = (currentY + targetY) / 2
  
  // Clean up part name for display
  const displayName = part.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())
  const distanceText = `${displayName}: ${Math.round(distance)}px`
  
  ctx.font = 'bold 12px Arial'
  const textWidth = ctx.measureText(distanceText).width
  
  // Background bubble
  ctx.fillStyle = 'rgba(0, 0, 0, 0.8)'
  ctx.fillRect(midX - textWidth/2 - 4, midY - 20, textWidth + 8, 16)
  
  // Border
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)'
  ctx.lineWidth = 1
  ctx.strokeRect(midX - textWidth/2 - 4, midY - 20, textWidth + 8, 16)
  
  // Text
  ctx.fillStyle = 'rgba(255, 255, 100, 1)'
  ctx.fillText(distanceText, midX - textWidth/2, midY - 8)
}

const drawPerfectIndicator = (ctx, x, y, part) => {
  // Draw larger green circle for perfect alignment
  ctx.beginPath()
  ctx.arc(x, y, 12, 0, 2 * Math.PI)
  ctx.strokeStyle = 'rgba(0, 255, 0, 0.9)'
  ctx.lineWidth = 3
  ctx.stroke()
  
  // Inner fill
  ctx.beginPath()
  ctx.arc(x, y, 8, 0, 2 * Math.PI)
  ctx.fillStyle = 'rgba(0, 255, 0, 0.3)'
  ctx.fill()
  
  // Checkmark
  ctx.strokeStyle = 'rgba(0, 255, 0, 1)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(x - 4, y)
  ctx.lineTo(x - 1, y + 3)
  ctx.lineTo(x + 4, y - 3)
  ctx.stroke()
  
  // Perfect label for important joints
  if (['leftShoulder', 'rightShoulder', 'leftHip', 'rightHip'].includes(part)) {
    ctx.font = 'bold 10px Arial'
    ctx.fillStyle = 'rgba(0, 255, 0, 1)'
    ctx.fillText('✓', x + 15, y + 3)
  }
}

const drawAlignmentScore = (ctx, validKeypoints, template, width, height) => {
  let totalDistance = 0
  let scoreCount = 0
  
  validKeypoints.forEach(keypoint => {
    const { position, part, score } = keypoint
    const targetPos = template[part]
    
    if (targetPos && score > 0.4) {
      const distance = Math.sqrt(
        ((targetPos.x * width) - position.x) ** 2 + 
        ((targetPos.y * height) - position.y) ** 2
      )
      totalDistance += distance
      scoreCount++
    }
  })
  
  if (scoreCount > 0) {
    const avgDistance = totalDistance / scoreCount
    const alignmentScore = Math.max(0, 100 - avgDistance * 2) // Convert distance to percentage
    
    // Draw alignment meter in top-right
    const meterX = width - 120
    const meterY = 20
    const meterWidth = 100
    const meterHeight = 15
    
    // Background
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)'
    ctx.fillRect(meterX - 10, meterY - 10, meterWidth + 20, 50)
    
    // Alignment bar
    const color = alignmentScore > 80 ? 'rgba(0, 255, 0, 0.8)' : 
                  alignmentScore > 60 ? 'rgba(255, 255, 0, 0.8)' : 'rgba(255, 100, 100, 0.8)'
    ctx.fillStyle = color
    ctx.fillRect(meterX, meterY, (meterWidth * alignmentScore) / 100, meterHeight)
    
    // Border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)'
    ctx.lineWidth = 1
    ctx.strokeRect(meterX, meterY, meterWidth, meterHeight)
    
    // Text
    ctx.font = 'bold 12px Arial'
    ctx.fillStyle = 'white'
    ctx.fillText(`Alignment: ${Math.round(alignmentScore)}%`, meterX, meterY + 30)
  }
}

const drawLegend = (ctx, width, height) => {
  const legendX = 10
  const legendY = 10
  
  // Background
  ctx.fillStyle = 'rgba(0, 0, 0, 0.9)'
  ctx.fillRect(legendX, legendY, 220, 110)
  
  // Border
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)'
  ctx.lineWidth = 1
  ctx.strokeRect(legendX, legendY, 220, 110)
  
  // Title
  ctx.font = 'bold 12px Arial'
  ctx.fillStyle = 'white'
  ctx.fillText('Joint Alignment Guide:', legendX + 10, legendY + 20)
  
  // Green dashed skeleton (target)
  ctx.strokeStyle = 'rgba(0, 255, 0, 0.6)'
  ctx.setLineDash([5, 5])
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(legendX + 10, legendY + 35)
  ctx.lineTo(legendX + 30, legendY + 35)
  ctx.stroke()
  ctx.setLineDash([])
  ctx.font = '11px Arial'
  ctx.fillText('Target Skeleton', legendX + 35, legendY + 39)
  
  // Cyan solid skeleton (detected)
  ctx.strokeStyle = 'rgba(0, 255, 255, 0.8)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(legendX + 10, legendY + 50)
  ctx.lineTo(legendX + 30, legendY + 50)
  ctx.stroke()
  ctx.fillText('Your Skeleton', legendX + 35, legendY + 54)
  
  // Red correction line
  ctx.strokeStyle = 'rgba(255, 100, 0, 0.8)'
  ctx.setLineDash([8, 4])
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(legendX + 10, legendY + 65)
  ctx.lineTo(legendX + 30, legendY + 65)
  ctx.stroke()
  ctx.setLineDash([])
  ctx.fillText('Move Joint Here', legendX + 35, legendY + 69)
  
  // Joint markers
  ctx.beginPath()
  ctx.arc(legendX + 15, legendY + 80, 4, 0, 2 * Math.PI)
  ctx.fillStyle = 'rgba(255, 100, 100, 0.8)'
  ctx.fill()
  ctx.fillStyle = 'white'
  ctx.fillText('🔴 Your Joint', legendX + 25, legendY + 84)
  
  ctx.beginPath()
  ctx.arc(legendX + 15, legendY + 95, 4, 0, 2 * Math.PI)
  ctx.fillStyle = 'rgba(100, 255, 100, 0.8)'
  ctx.fill()
  ctx.fillStyle = 'white'
  ctx.fillText('🟢 Target Joint', legendX + 25, legendY + 99)
}