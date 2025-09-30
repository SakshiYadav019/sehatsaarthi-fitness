import React, { useEffect } from 'react'
import SimplePoseDetector from '../utils/simplePoseDetection'

// Simple test component to verify ML model works
const TestML = () => {
  useEffect(() => {
    const testModel = async () => {
      console.log('🧪 TESTING ML MODEL DIRECTLY...')
      
      try {
        console.log('🧪 Step 1: Creating SimplePoseDetector...')
        const detector = new SimplePoseDetector()
        
        console.log('🧪 Step 2: Loading model...')
        const success = await detector.loadModel()
        
        console.log('🧪 Step 3: Model load result:', success)
        console.log('🧪 Step 4: Detector.isLoaded:', detector.isLoaded)
        
        if (success) {
          console.log('🧪 Step 5: Testing pose detection...')
          const mockVideo = { width: 640, height: 480 }
          const pose = await detector.detectPose(mockVideo)
          
          console.log('🧪 Step 6: Detected pose:', pose)
          
          if (pose) {
            console.log('🧪 Step 7: Testing pose analysis...')
            const analysis = detector.analyzePose(pose, 'mountain')
            console.log('🧪 Step 8: Analysis result:', analysis)
            console.log('🧪 ✅ ML MODEL TEST COMPLETE - SUCCESS!')
          }
        } else {
          console.log('🧪 ❌ ML MODEL TEST FAILED - Model did not load')
        }
      } catch (error) {
        console.error('🧪 ❌ ML MODEL TEST ERROR:', error)
      }
    }
    
    testModel()
  }, [])

  return (
    <div className="p-4 bg-yellow-100 border border-yellow-400 rounded">
      <p className="text-sm text-yellow-800">
        🧪 ML Model Test Component - Check console for results
      </p>
    </div>
  )
}

export default TestML
