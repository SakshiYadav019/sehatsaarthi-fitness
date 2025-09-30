// Real pose detection using TensorFlow.js PoseNet
import * as tf from '@tensorflow/tfjs'

export class RealPoseDetector {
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
        console.log('🤖 Loading TensorFlow.js PoseNet model...')
        
        // Load PoseNet model
        const { PoseNet } = await import('@tensorflow-models/posenet')
        
        console.log('📦 Loading PoseNet with optimal config...')
        this.net = await PoseNet.load({
          architecture: 'MobileNetV1',
          outputStride: 16,
          inputResolution: { width: 640, height: 480 },
          multiplier: 0.75
        })
        
        this.isLoaded = true
        console.log('✅ PoseNet model loaded successfully!')
        resolve(true)
      } catch (error) {
        console.error('❌ Failed to load PoseNet:', error)
        
        // Fallback to CDN version if import fails
        try {
          console.log('🔄 Trying CDN fallback...')
          if (window.posenet) {
            this.net = await window.posenet.load({
              architecture: 'MobileNetV1',
              outputStride: 16,
              inputResolution: { width: 640, height: 480 },
              multiplier: 0.75
            })
            this.isLoaded = true
            console.log('✅ PoseNet loaded from CDN!')
            resolve(true)
          } else {
            throw new Error('PoseNet not available')
          }
        } catch (fallbackError) {
          console.error('❌ CDN fallback failed:', fallbackError)
          this.isLoaded = false
          resolve(false)
        }
      }
    })

    return this.modelLoadPromise
  }

  async detectPose(videoElement) {
    if (!this.isLoaded || !this.net || !videoElement) {
      console.log('❌ Cannot detect pose: model not loaded or no video element')
      return null
    }

    // Check if video is ready
    if (videoElement.readyState < 2) {
      console.log('⏳ Video not ready for analysis yet')
      return null
    }

    try {
      console.log('🔍 Detecting real pose from video...')
      
      // Detect pose using PoseNet
      const pose = await this.net.estimateSinglePose(videoElement, {
        flipHorizontal: true, // Mirror the video
        decodingMethod: 'single-person'
      })

      if (!pose || !pose.keypoints) {
        console.log('❌ No pose detected')
        return null
      }

      console.log(`🎯 Detected ${pose.keypoints.length} keypoints with score: ${pose.score.toFixed(2)}`)
      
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
      if (mappedName && keypoint.score > 0.3) { // Only include confident keypoints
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

    console.log(`✅ Converted ${convertedKeypoints.length} high-confidence keypoints`)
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
      if (kp.score > 0.7) highConfidenceCount++
    })

    const keypointQuality = (highConfidenceCount / keypoints.length) * 100
    const finalAccuracy = Math.min(100, (baseAccuracy + keypointQuality) / 2)

    // Pose-specific feedback based on detected keypoints
    let specificFeedback = ''
    const hasKey = (partName) => keypoints.some(kp => kp.part === partName && kp.score > 0.5)
    
    switch (targetPose) {
      case 'mountain':
        if (hasKey('leftShoulder') && hasKey('rightShoulder') && hasKey('leftHip') && hasKey('rightHip')) {
          if (finalAccuracy >= 85) {
            specificFeedback = 'Perfect mountain pose! Great posture.'
          } else if (finalAccuracy >= 70) {
            specificFeedback = 'Good posture! Stand a bit taller.'
          } else {
            specificFeedback = 'Stand straight with feet hip-width apart.'
          }
        } else {
          specificFeedback = 'Position yourself fully in the camera view.'
        }
        break
      case 'downward-dog':
        if (hasKey('leftWrist') && hasKey('rightWrist') && hasKey('leftAnkle') && hasKey('rightAnkle')) {
          specificFeedback = 'Good downward dog form! Keep that inverted V.'
        } else {
          specificFeedback = 'Get into downward dog position - hands and feet visible.'
        }
        break
      case 'warrior':
        if (hasKey('leftWrist') && hasKey('rightWrist')) {
          specificFeedback = 'Great warrior pose! Arms are up.'
        } else {
          specificFeedback = 'Raise your arms up for warrior pose.'
        }
        break
      case 'tree':
        if (hasKey('leftAnkle') || hasKey('rightAnkle')) {
          specificFeedback = 'Good balance! Hold that tree pose.'
        } else {
          specificFeedback = 'Stand on one foot for tree pose.'
        }
        break
      default:
        specificFeedback = 'Follow the pose demonstration.'
    }

    return {
      accuracy: Math.round(finalAccuracy),
      feedback: specificFeedback,
      keypoints: keypoints
    }
  }
}
