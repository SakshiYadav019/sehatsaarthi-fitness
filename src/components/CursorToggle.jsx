import React, { useState, useEffect } from 'react'
import { Eye, EyeOff } from 'lucide-react'

const CursorToggle = () => {
  const [isCustomCursor, setIsCustomCursor] = useState(true)

  useEffect(() => {
    // Toggle custom cursor styles
    if (isCustomCursor) {
      document.body.style.cursor = 'none'
      document.documentElement.style.setProperty('--cursor-display', 'block')
    } else {
      document.body.style.cursor = 'auto'
      document.documentElement.style.setProperty('--cursor-display', 'none')
    }
  }, [isCustomCursor])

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
