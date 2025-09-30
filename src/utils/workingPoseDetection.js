// Working pose detection with actual TensorFlow.js implementation
import * as tf from '@tensorflow/tfjs'

export class WorkingPoseDetector {
  constructor() {
    this.isLoaded = false
    this.net = null
    this.modelLoadPromise = null
  }

  async loadModel() {
    if (this.modelLoadPromise) {
      return this.modelLoadPromise
    }

    this.modelLoadPromise = new Promise(async (resolve) => {
      try {
        console.log('🤖 Loading TensorFlow.js and PoseNet model...')
        
        // Ensure TensorFlow.js is ready
        await tf.ready()
        console.log('✅ TensorFlow.js ready')
        
        // Try to load PoseNet from the window object (CDN)
        if (window.posenet) {
          console.log('📦 Loading PoseNet from CDN...')
          this.net = await window.posenet.load({
            architecture: 'MobileNetV1',
            outputStride: 16,
            inputResolution: { width: 640, height: 480 },
            multiplier: 0.75
          })
          
          this.isLoaded = true
          console.log('✅ PoseNet model loaded successfully from CDN!')
          resolve(true)
        } else {
          // Fallback to npm package
          console.log('📦 Loading PoseNet from npm package...')
          const posenet = await import('@tensorflow-models/posenet')
          
          this.net = await posenet.load({
            architecture: 'MobileNetV1',
            outputStride: 16,
            inputResolution: { width: 640, height: 480 },
            multiplier: 0.75
          })
          
          this.isLoaded = true
          console.log('✅ PoseNet model loaded successfully from npm!')
          resolve(true)
        }
      } catch (error) {
        console.error('❌ Failed to load PoseNet:', error)
        this.isLoaded = false
        resolve(false)
      }
    })

    return this.modelLoadPromise
  }

  async detectPose(videoElement) {
    if (!this.isLoaded || !this.net || !videoElement) {
      console.log('❌ Cannot detect pose: model not loaded or no video element')
      return null
    }

    // Check if video is ready and playing
    if (videoElement.readyState < 2 || videoElement.paused) {
      console.log('⏳ Video not ready for analysis yet')
      return null
    }

    try {
      console.log('🔍 Detecting pose from video...')
      
      // Detect pose using PoseNet
      const pose = await this.net.estimateSinglePose(videoElement, {
        flipHorizontal: true, // Mirror the video
        decodingMethod: 'single-person'
      })

      if (!pose || !pose.keypoints || pose.keypoints.length === 0) {
        console.log('❌ No pose detected')
        return null
      }

      console.log(`🎯 Detected ${pose.keypoints.length} keypoints with score: ${pose.score.toFixed(2)}`)
      
      // Log some sample keypoints for debugging
      const sampleKeypoints = pose.keypoints.slice(0, 3).map(kp => ({
        part: kp.part,
        x: Math.round(kp.position.x),
        y: Math.round(kp.position.y),
        score: kp.score.toFixed(2)
      }))
      console.log('📍 Sample keypoints:', sampleKeypoints)
      
      // Convert PoseNet format to our format
      const convertedKeypoints = this.convertPoseNetKeypoints(pose.keypoints)
      
      return {
        confidence: pose.score,
        keypoints: convertedKeypoints,
        score: pose.score,
        rawPose: pose
      }

    } catch (error) {
      console.error('❌ Pose detection error:', error)
      return null
    }
  }

  convertPoseNetKeypoints(poseNetKeypoints) {
    // Map PoseNet keypoint names to our format
    const keypointMapping = {
      'nose': 'nose',
      'leftEye': 'leftEye',
      'rightEye': 'rightEye',
      'leftEar': 'leftEar',
      'rightEar': 'rightEar',
      'leftShoulder': 'leftShoulder',
      'rightShoulder': 'rightShoulder',
      'leftElbow': 'leftElbow',
      'rightElbow': 'rightElbow',
      'leftWrist': 'leftWrist',
      'rightWrist': 'rightWrist',
      'leftHip': 'leftHip',
      'rightHip': 'rightHip',
      'leftKnee': 'leftKnee',
      'rightKnee': 'rightKnee',
      'leftAnkle': 'leftAnkle',
      'rightAnkle': 'rightAnkle'
    }

    const convertedKeypoints = []

    poseNetKeypoints.forEach(keypoint => {
      const mappedName = keypointMapping[keypoint.part]
      if (mappedName && keypoint.score > 0.1) { // Even lower threshold for body parts
        convertedKeypoints.push({
          part: mappedName,
          position: {
            x: keypoint.position.x,
            y: keypoint.position.y
          },
          score: keypoint.score
        })
      }
    })

    console.log(`✅ Converted ${convertedKeypoints.length} keypoints (threshold: >0.2)`)
    return convertedKeypoints
  }

  analyzePose(detectedPose, targetPose) {
    if (!detectedPose || !detectedPose.keypoints) {
      return { 
        accuracy: 0, 
        feedback: 'Position yourself in front of the camera',
        keypoints: []
      }
    }

    const { confidence, keypoints } = detectedPose
    let baseAccuracy = confidence * 100

    // Analyze pose quality based on keypoint confidence
    let highConfidenceCount = 0
    keypoints.forEach(kp => {
      if (kp.score > 0.5) highConfidenceCount++
    })

    const keypointQuality = (highConfidenceCount / Math.max(keypoints.length, 1)) * 100
    const finalAccuracy = Math.min(100, (baseAccuracy + keypointQuality) / 2)

    // Simple feedback based on detection quality
    let specificFeedback = ''
    if (keypoints.length >= 10 && finalAccuracy >= 70) {
      specificFeedback = 'Great! I can see your pose clearly.'
    } else if (keypoints.length >= 5) {
      specificFeedback = 'Good detection. Try to be fully in frame.'
    } else {
      specificFeedback = 'Move closer to camera for better detection.'
    }

    return {
      accuracy: Math.round(finalAccuracy),
      feedback: specificFeedback,
      keypoints: keypoints
    }
  }
}
