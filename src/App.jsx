import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import FeaturesPage from './pages/FeaturesPage'
import CustomCursor from './components/CustomCursor'
import CursorToggle from './components/CursorToggle'

function App() {
  return (
    <Router>
      <div className="min-h-screen relative">
        {/* Custom Cursor */}
        <CustomCursor />
        
        {/* Cursor Toggle Button */}
        <CursorToggle />
        
        {/* Routes */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/features" element={<FeaturesPage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App