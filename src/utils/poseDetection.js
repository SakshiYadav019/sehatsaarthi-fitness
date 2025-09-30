// Real ML Pose Detection Integration Example
// This file shows how to implement actual TensorFlow.js PoseNet for pose detection

import * as tf from '@tensorflow/tfjs'
import * as posenet from '@tensorflow-models/posenet'

class PoseDetector {
  constructor() {
    this.net = null
    this.isLoaded = false
  }

  // Load the PoseNet model
  async loadModel() {
    try {
      console.log('Loading PoseNet model...')
      this.net = await posenet.load({
        architecture: 'MobileNetV1',
        outputStride: 16,
        inputResolution: { width: 640, height: 480 },
        multiplier: 0.75
      })
      this.isLoaded = true
      console.log('PoseNet model loaded successfully!')
    } catch (error) {
      console.error('Failed to load PoseNet model:', error)
    }
  }

  // Detect poses in video frame
  async detectPose(videoElement) {
    if (!this.isLoaded || !this.net) {
      console.warn('PoseNet model not loaded yet')
      return null
    }

    try {
      const pose = await this.net.estimateSinglePose(videoElement, {
        flipHorizontal: true,
        decodingMethod: 'single-person'
      })
      return pose
    } catch (error) {
      console.error('Pose detection error:', error)
      return null
    }
  }

  // Analyze yoga pose accuracy
  analyzePose(detectedPose, targetPose) {
    if (!detectedPose || !detectedPose.keypoints) {
      return { accuracy: 0, feedback: 'No pose detected. Position yourself in front of the camera.' }
    }

    // Get key body points
    const keypoints = detectedPose.keypoints
    const confidence = detectedPose.score

    // Pose-specific analysis
    let accuracy = confidence * 100
    let specificFeedback = ''

    switch (targetPose) {
      case 'mountain':
        const mountainResult = this.analyzeMountainPose(keypoints)
        accuracy = mountainResult.accuracy
        specificFeedback = mountainResult.feedback
        break
      case 'downward-dog':
        const dogResult = this.analyzeDownwardDog(keypoints)
        accuracy = dogResult.accuracy
        specificFeedback = dogResult.feedback
        break
      case 'warrior':
        const warriorResult = this.analyzeWarriorPose(keypoints)
        accuracy = warriorResult.accuracy
        specificFeedback = warriorResult.feedback
        break
      case 'tree':
        const treeResult = this.analyzeTreePose(keypoints)
        accuracy = treeResult.accuracy
        specificFeedback = treeResult.feedback
        break
      default:
        accuracy = confidence * 80
        specificFeedback = 'Follow the instruction video'
    }

    // Generate overall feedback with specific tips
    let feedback = specificFeedback
    if (accuracy >= 85) {
      feedback = `Perfect! ${specificFeedback} 🌟`
    } else if (accuracy >= 70) {
      feedback = `Almost there! ${specificFeedback}`
    } else if (accuracy >= 50) {
      feedback = `Keep trying! ${specificFeedback}`
    } else {
      feedback = `Adjust your position. ${specificFeedback}`
    }

    return {
      accuracy: Math.round(accuracy),
      feedback,
      keypoints: keypoints.filter(kp => kp.score > 0.5) // Only confident detections
    }
  }

  // Specific pose analysis functions
  analyzeMountainPose(keypoints) {
    // Mountain pose: standing straight, arms at sides, feet hip-width apart
    const leftShoulder = keypoints.find(kp => kp.part === 'leftShoulder')
    const rightShoulder = keypoints.find(kp => kp.part === 'rightShoulder')
    const leftHip = keypoints.find(kp => kp.part === 'leftHip')
    const rightHip = keypoints.find(kp => kp.part === 'rightHip')
    const leftAnkle = keypoints.find(kp => kp.part === 'leftAnkle')
    const rightAnkle = keypoints.find(kp => kp.part === 'rightAnkle')
    const nose = keypoints.find(kp => kp.part === 'nose')

    if (!leftShoulder || !rightShoulder || !leftHip || !rightHip) {
      return { accuracy: 30, feedback: 'Stand facing the camera with full body visible' }
    }

    let score = 40 // Base score
    let tips = []

    // Check shoulder alignment (should be level)
    const shoulderDiff = Math.abs(leftShoulder.position.y - rightShoulder.position.y)
    if (shoulderDiff < 20) {
      score += 15
    } else {
      tips.push('Level your shoulders')
    }

    // Check hip alignment
    const hipDiff = Math.abs(leftHip.position.y - rightHip.position.y)
    if (hipDiff < 15) {
      score += 15
    } else {
      tips.push('Align your hips')
    }

    // Check if standing straight (spine alignment)
    if (leftShoulder && leftHip && nose) {
      const spineAlignment = Math.abs(
        (leftShoulder.position.x + rightShoulder.position.x) / 2 - 
        (leftHip.position.x + rightHip.position.x) / 2
      )
      if (spineAlignment < 30) {
        score += 20
      } else {
        tips.push('Stand up straighter')
      }
    }

    // Check feet positioning
    if (leftAnkle && rightAnkle) {
      const feetDistance = Math.abs(leftAnkle.position.x - rightAnkle.position.x)
      if (feetDistance > 50 && feetDistance < 150) { // Hip-width apart
        score += 10
      } else {
        tips.push('Adjust feet to hip-width apart')
      }
    }

    const avgConfidence = keypoints.reduce((sum, kp) => sum + kp.score, 0) / keypoints.length
    score += avgConfidence * 10

    const feedback = tips.length > 0 ? tips[0] : 'Great mountain pose alignment!'
    return { accuracy: Math.min(score, 100), feedback }
  }

  analyzeDownwardDog(keypoints) {
    // Downward dog: inverted V shape, hands and feet on ground
    const nose = keypoints.find(kp => kp.part === 'nose')
    const leftWrist = keypoints.find(kp => kp.part === 'leftWrist')
    const rightWrist = keypoints.find(kp => kp.part === 'rightWrist')
    const leftAnkle = keypoints.find(kp => kp.part === 'leftAnkle')
    const rightAnkle = keypoints.find(kp => kp.part === 'rightAnkle')
    const leftShoulder = keypoints.find(kp => kp.part === 'leftShoulder')
    const rightShoulder = keypoints.find(kp => kp.part === 'rightShoulder')
    const leftHip = keypoints.find(kp => kp.part === 'leftHip')
    const rightHip = keypoints.find(kp => kp.part === 'rightHip')

    if (!nose || !leftWrist || !rightWrist || !leftAnkle || !rightAnkle) {
      return { accuracy: 25, feedback: 'Get into downward dog position - hands and feet on ground' }
    }

    let score = 30
    let tips = []

    // Check inverted V shape - head should be lower than hips
    const avgHipY = (leftHip?.position.y + rightHip?.position.y) / 2 || 0
    if (nose.position.y > avgHipY) {
      score += 25
    } else {
      tips.push('Lower your head below hip level')
    }

    // Check hand placement (shoulder-width apart)
    const wristDistance = Math.abs(leftWrist.position.x - rightWrist.position.x)
    if (wristDistance > 80 && wristDistance < 200) {
      score += 20
    } else {
      tips.push('Adjust hand placement to shoulder-width')
    }

    // Check if hands are forward of shoulders (proper downward dog alignment)
    const avgShoulderY = (leftShoulder?.position.y + rightShoulder?.position.y) / 2 || 0
    const avgWristY = (leftWrist.position.y + rightWrist.position.y) / 2
    if (avgWristY > avgShoulderY - 50) {
      score += 15
    } else {
      tips.push('Press hands firmly into the ground')
    }

    // Check leg positioning (feet should be hip-width apart)
    const ankleDistance = Math.abs(leftAnkle.position.x - rightAnkle.position.x)
    if (ankleDistance > 50 && ankleDistance < 150) {
      score += 10
    } else {
      tips.push('Adjust feet to hip-width apart')
    }

    const avgConfidence = keypoints.reduce((sum, kp) => sum + kp.score, 0) / keypoints.length
    score += avgConfidence * 10

    const feedback = tips.length > 0 ? tips[0] : 'Excellent downward dog form!'
    return { accuracy: Math.min(score, 100), feedback }
  }

  analyzeWarriorPose(keypoints) {
    // Warrior I: lunge position with arms up, front knee bent, back leg straight
    const leftShoulder = keypoints.find(kp => kp.part === 'leftShoulder')
    const rightShoulder = keypoints.find(kp => kp.part === 'rightShoulder')
    const leftElbow = keypoints.find(kp => kp.part === 'leftElbow')
    const rightElbow = keypoints.find(kp => kp.part === 'rightElbow')
    const leftWrist = keypoints.find(kp => kp.part === 'leftWrist')
    const rightWrist = keypoints.find(kp => kp.part === 'rightWrist')
    const leftKnee = keypoints.find(kp => kp.part === 'leftKnee')
    const rightKnee = keypoints.find(kp => kp.part === 'rightKnee')
    const leftAnkle = keypoints.find(kp => kp.part === 'leftAnkle')
    const rightAnkle = keypoints.find(kp => kp.part === 'rightAnkle')

    if (!leftShoulder || !rightShoulder || !leftKnee || !rightKnee) {
      return { accuracy: 25, feedback: 'Step into warrior lunge position' }
    }

    let score = 35
    let tips = []

    // Check if arms are raised (wrists should be above shoulders)
    const avgShoulderY = (leftShoulder.position.y + rightShoulder.position.y) / 2
    const avgWristY = leftWrist && rightWrist ? 
      (leftWrist.position.y + rightWrist.position.y) / 2 : avgShoulderY + 50

    if (avgWristY < avgShoulderY - 50) {
      score += 25
    } else {
      tips.push('Raise your arms up overhead')
    }

    // Check lunge position - knees should be at different heights (one bent, one straight)
    const kneeDiff = Math.abs(leftKnee.position.y - rightKnee.position.y)
    if (kneeDiff > 30) {
      score += 20
    } else {
      tips.push('Bend your front knee more, keep back leg straight')
    }

    // Check stance width (feet should be wide apart)
    if (leftAnkle && rightAnkle) {
      const stanceWidth = Math.abs(leftAnkle.position.x - rightAnkle.position.x)
      if (stanceWidth > 100) {
        score += 15
      } else {
        tips.push('Widen your stance')
      }
    }

    const avgConfidence = keypoints.reduce((sum, kp) => sum + kp.score, 0) / keypoints.length
    score += avgConfidence * 5

    const feedback = tips.length > 0 ? tips[0] : 'Strong warrior pose!'
    return { accuracy: Math.min(score, 100), feedback }
  }

  analyzeTreePose(keypoints) {
    // Tree pose: balance on one leg, other foot on inner thigh, hands in prayer or up
    const leftShoulder = keypoints.find(kp => kp.part === 'leftShoulder')
    const rightShoulder = keypoints.find(kp => kp.part === 'rightShoulder')
    const leftKnee = keypoints.find(kp => kp.part === 'leftKnee')
    const rightKnee = keypoints.find(kp => kp.part === 'rightKnee')
    const leftAnkle = keypoints.find(kp => kp.part === 'leftAnkle')
    const rightAnkle = keypoints.find(kp => kp.part === 'rightAnkle')
    const leftHip = keypoints.find(kp => kp.part === 'leftHip')
    const rightHip = keypoints.find(kp => kp.part === 'rightHip')

    if (!leftKnee || !rightKnee || !leftAnkle || !rightAnkle) {
      return { accuracy: 25, feedback: 'Stand on one leg for tree pose' }
    }

    let score = 40
    let tips = []

    // Check if one leg is raised (balance position)
    const kneeDiff = Math.abs(leftKnee.position.y - rightKnee.position.y)
    const ankleDiff = Math.abs(leftAnkle.position.y - rightAnkle.position.y)
    
    if (kneeDiff > 50 || ankleDiff > 50) {
      score += 30
    } else {
      tips.push('Lift one foot and place on inner thigh')
    }

    // Check balance stability (shoulders should be level)
    if (leftShoulder && rightShoulder) {
      const shoulderDiff = Math.abs(leftShoulder.position.y - rightShoulder.position.y)
      if (shoulderDiff < 25) {
        score += 20
      } else {
        tips.push('Keep your shoulders level for better balance')
      }
    }

    // Check hip alignment
    if (leftHip && rightHip) {
      const hipDiff = Math.abs(leftHip.position.y - rightHip.position.y)
      if (hipDiff < 20) {
        score += 10
      } else {
        tips.push('Keep hips square and level')
      }
    }

    const avgConfidence = keypoints.reduce((sum, kp) => sum + kp.score, 0) / keypoints.length
    score += avgConfidence * 5

    const feedback = tips.length > 0 ? tips[0] : 'Excellent balance in tree pose!'
    return { accuracy: Math.min(score, 100), feedback }
  }

  // Helper function to calculate angle between three points
  calculateAngle(pointA, pointB, pointC) {
    const vectorBA = {
      x: pointA.x - pointB.x,
      y: pointA.y - pointB.y
    }
    const vectorBC = {
      x: pointC.x - pointB.x,
      y: pointC.y - pointB.y
    }

    const dotProduct = vectorBA.x * vectorBC.x + vectorBA.y * vectorBC.y
    const magnitudeBA = Math.sqrt(vectorBA.x ** 2 + vectorBA.y ** 2)
    const magnitudeBC = Math.sqrt(vectorBC.x ** 2 + vectorBC.y ** 2)

    const cosAngle = dotProduct / (magnitudeBA * magnitudeBC)
    const angle = Math.acos(Math.max(-1, Math.min(1, cosAngle)))
    
    return (angle * 180) / Math.PI // Convert to degrees
  }

  // Draw pose skeleton on canvas (optional visualization)
  drawPose(pose, canvas) {
    if (!pose || !canvas) return

    const ctx = canvas.getContext('2d')
    const keypoints = pose.keypoints

    // Draw keypoints
    keypoints.forEach(keypoint => {
      if (keypoint.score > 0.5) {
        ctx.beginPath()
        ctx.arc(keypoint.position.x, keypoint.position.y, 5, 0, 2 * Math.PI)
        ctx.fillStyle = 'red'
        ctx.fill()
      }
    })

    // Draw skeleton connections
    const adjacentKeyPoints = posenet.getAdjacentKeyPoints(keypoints, 0.5)
    adjacentKeyPoints.forEach(keypoints => {
      const [from, to] = keypoints
      ctx.beginPath()
      ctx.moveTo(from.position.x, from.position.y)
      ctx.lineTo(to.position.x, to.position.y)
      ctx.strokeStyle = 'blue'
      ctx.lineWidth = 2
      ctx.stroke()
    })
  }
}

// Usage example:
/*
const poseDetector = new PoseDetector()
await poseDetector.loadModel()

// In your video loop:
const pose = await poseDetector.detectPose(videoElement)
const analysis = poseDetector.analyzePose(pose, 'mountain')
console.log(`Accuracy: ${analysis.accuracy}%`)
console.log(`Feedback: ${analysis.feedback}`)
*/

export default PoseDetector
