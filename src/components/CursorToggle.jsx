import React, { useState, useEffect } from 'react'
import { Eye, EyeOff } from 'lucide-react'

const CursorToggle = () => {
  const [isCustomCursor, setIsCustomCursor] = useState(true)

  useEffect(() => {
    // Toggle custom cursor styles
    if (isCustomCursor) {
      // Enable custom cursor
      document.body.style.cursor = 'none'
      document.documentElement.style.setProperty('--cursor-display', 'block')
      // Also hide cursor on all elements
      const style = document.getElementById('cursor-style')
      if (style) {
        style.textContent = '* { cursor: none !important; }'
      } else {
        const newStyle = document.createElement('style')
        newStyle.id = 'cursor-style'
        newStyle.textContent = '* { cursor: none !important; }'
        document.head.appendChild(newStyle)
      }
    } else {
      // Disable custom cursor and restore default
      document.body.style.cursor = 'auto'
      document.documentElement.style.setProperty('--cursor-display', 'none')
      // Remove the cursor hiding style
      const style = document.getElementById('cursor-style')
      if (style) {
        style.remove()
      }
    }
  }, [isCustomCursor])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      const style = document.getElementById('cursor-style')
      if (style) {
        style.remove()
      }
    }
  }, [])

  return (
    <button
      onClick={() => setIsCustomCursor(!isCustomCursor)}
      className="fixed bottom-6 right-6 z-50 p-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300 group clickable"
      title={isCustomCursor ? 'Disable Custom Cursor' : 'Enable Custom Cursor'}
    >
      {isCustomCursor ? (
        <Eye className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300" />
      ) : (
        <EyeOff className="w-5 h-5 text-white/70 group-hover:scale-110 transition-transform duration-300" />
      )}
    </button>
  )
}

export default CursorToggle
