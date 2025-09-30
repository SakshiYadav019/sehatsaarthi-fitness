// Smooth pose tracking utilities for real-time movement
export class SmoothPoseTracker {
  constructor() {
    this.previousPose = null
    this.smoothingFactor = 0.3 // How much to smooth (0 = no smoothing, 1 = no change)
    this.confidenceThreshold = 0.5
  }

  // Smooth pose transitions for fluid movement
  smoothPose(currentPose, targetPose) {
    if (!this.previousPose || !currentPose) {
      this.previousPose = currentPose
      return currentPose
    }

    const smoothedKeypoints = currentPose.keypoints.map((keypoint, index) => {
      const prevKeypoint = this.previousPose.keypoints[index]
      
      if (!prevKeypoint || keypoint.score < this.confidenceThreshold) {
        return keypoint
      }

      // Linear interpolation for smooth movement
      const smoothedX = this.lerp(prevKeypoint.position.x, keypoint.position.x, this.smoothingFactor)
      const smoothedY = this.lerp(prevKeypoint.position.y, keypoint.position.y, this.smoothingFactor)

      return {
        ...keypoint,
        position: {
          x: smoothedX,
          y: smoothedY
        }
      }
    })

    const smoothedPose = {
      ...currentPose,
      keypoints: smoothedKeypoints
    }

    this.previousPose = smoothedPose
    return smoothedPose
  }

  // Linear interpolation helper
  lerp(start, end, factor) {
    return start + (end - start) * factor
  }

  // Reset tracking (call when pose changes or camera restarts)
  reset() {
    this.previousPose = null
  }

  // Predict next position for ultra-smooth tracking
  predictNextPosition(keypoint) {
    if (!this.previousPose) return keypoint.position

    const prevKeypoint = this.previousPose.keypoints.find(kp => kp.part === keypoint.part)
    if (!prevKeypoint) return keypoint.position

    // Calculate velocity
    const velocityX = keypoint.position.x - prevKeypoint.position.x
    const velocityY = keypoint.position.y - prevKeypoint.position.y

    // Predict next position based on current velocity
    return {
      x: keypoint.position.x + velocityX * 0.5,
      y: keypoint.position.y + velocityY * 0.5
    }
  }
}

// High-frequency pose update manager
export class RealTimePoseUpdater {
  constructor(drawCallback) {
    this.drawCallback = drawCallback
    this.isUpdating = false
    this.animationFrame = null
    this.lastUpdateTime = 0
    this.targetFPS = 30 // 30 FPS for smooth visuals
  }

  start() {
    this.isUpdating = true
    this.update()
  }

  stop() {
    this.isUpdating = false
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame)
    }
  }

  update() {
    if (!this.isUpdating) return

    const now = performance.now()
    const deltaTime = now - this.lastUpdateTime

    // Limit to target FPS
    if (deltaTime >= 1000 / this.targetFPS) {
      this.drawCallback()
      this.lastUpdateTime = now
    }

    this.animationFrame = requestAnimationFrame(() => this.update())
  }
}
