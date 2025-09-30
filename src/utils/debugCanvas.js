// Debug canvas to test if canvas overlay is working at all

export const testCanvasOverlay = (canvas) => {
  if (!canvas) {
    console.log('❌ TEST: No canvas provided')
    return
  }

  const ctx = canvas.getContext('2d')
  console.log('🧪 TEST: Drawing test overlay on canvas')
  
  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  
  // Draw test rectangle
  ctx.fillStyle = 'rgba(255, 0, 0, 0.5)'
  ctx.fillRect(50, 50, 100, 100)
  
  // Draw test circle
  ctx.beginPath()
  ctx.arc(200, 200, 30, 0, 2 * Math.PI)
  ctx.fillStyle = 'rgba(0, 255, 0, 0.7)'
  ctx.fill()
  
  // Draw test text
  ctx.fillStyle = 'white'
  ctx.font = '20px Arial'
  ctx.fillText('TEST OVERLAY', 20, 30)
  
  // Draw test line
  ctx.strokeStyle = 'yellow'
  ctx.lineWidth = 5
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.lineTo(300, 300)
  ctx.stroke()
  
  console.log('✅ TEST: Test overlay drawn successfully')
}

export const drawSimpleSkeleton = (canvas, videoWidth, videoHeight) => {
  if (!canvas) {
    console.log('❌ SIMPLE: No canvas provided')
    return
  }

  const ctx = canvas.getContext('2d')
  console.log('🦴 SIMPLE: Drawing simple test skeleton')
  
  // Set canvas size
  canvas.width = videoWidth
  canvas.height = videoHeight
  
  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  
  // Draw a simple stick figure in center of canvas
  const centerX = videoWidth / 2
  const centerY = videoHeight / 2
  
  // Head
  ctx.beginPath()
  ctx.arc(centerX, centerY - 80, 20, 0, 2 * Math.PI)
  ctx.strokeStyle = 'lime'
  ctx.lineWidth = 3
  ctx.stroke()
  
  // Body
  ctx.beginPath()
  ctx.moveTo(centerX, centerY - 60)
  ctx.lineTo(centerX, centerY + 40)
  ctx.stroke()
  
  // Arms
  ctx.beginPath()
  ctx.moveTo(centerX - 40, centerY - 20)
  ctx.lineTo(centerX + 40, centerY - 20)
  ctx.stroke()
  
  // Left arm
  ctx.beginPath()
  ctx.moveTo(centerX, centerY - 30)
  ctx.lineTo(centerX - 40, centerY - 20)
  ctx.stroke()
  
  // Right arm  
  ctx.beginPath()
  ctx.moveTo(centerX, centerY - 30)
  ctx.lineTo(centerX + 40, centerY - 20)
  ctx.stroke()
  
  // Left leg
  ctx.beginPath()
  ctx.moveTo(centerX, centerY + 40)
  ctx.lineTo(centerX - 30, centerY + 100)
  ctx.stroke()
  
  // Right leg
  ctx.beginPath()
  ctx.moveTo(centerX, centerY + 40)
  ctx.lineTo(centerX + 30, centerY + 100)
  ctx.stroke()
  
  // Add joints as circles
  const joints = [
    {x: centerX, y: centerY - 80}, // head
    {x: centerX, y: centerY - 30}, // neck
    {x: centerX - 40, y: centerY - 20}, // left hand
    {x: centerX + 40, y: centerY - 20}, // right hand
    {x: centerX, y: centerY + 40}, // hip
    {x: centerX - 30, y: centerY + 100}, // left foot
    {x: centerX + 30, y: centerY + 100}, // right foot
  ]
  
  joints.forEach(joint => {
    ctx.beginPath()
    ctx.arc(joint.x, joint.y, 8, 0, 2 * Math.PI)
    ctx.fillStyle = 'red'
    ctx.fill()
    ctx.strokeStyle = 'white'
    ctx.lineWidth = 2
    ctx.stroke()
  })
  
  // Add text
  ctx.fillStyle = 'white'
  ctx.font = 'bold 16px Arial'
  ctx.fillText('SIMPLE SKELETON TEST', 10, 30)
  
  console.log('✅ SIMPLE: Simple skeleton drawn successfully')
}
