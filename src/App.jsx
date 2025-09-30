import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { LanguageProvider } from './context/LanguageContext'
import AuthPage from './pages/AuthPage'
import HomePage from './pages/HomePage'
import FeaturesPage from './pages/FeaturesPage'
import TeachersPage from './pages/TeachersPage'
import YogaProgramPage from './pages/YogaProgramPage'
import MeditationProgramPage from './pages/MeditationProgramPage'
import DailyJournalPage from './pages/DailyJournalPage'
import CustomCursor from './components/CustomCursor'
import CursorToggle from './components/CursorToggle'
import ChatBot from './components/ChatBot'

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth()
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white font-body">Loading SehatSarthi...</p>
        </div>
      </div>
    )
  }
  
  return isAuthenticated ? children : <Navigate to="/auth" replace />
}

// Public Route Component (redirect to home if authenticated)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth()
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white font-body">Loading SehatSarthi...</p>
        </div>
      </div>
    )
  }
  
  return isAuthenticated ? <Navigate to="/" replace /> : children
}

// App Routes Component
const AppRoutes = () => {
  return (
    <div className="min-h-screen relative">
      {/* Custom Cursor */}
      <CustomCursor />
      
      {/* Cursor Toggle Button */}
      <CursorToggle />
      
      {/* ChatBot */}
      <ChatBot />
      
      {/* Routes */}
      <Routes>
        {/* Public Route - Auth Page */}
        <Route 
          path="/auth" 
          element={
            <PublicRoute>
              <AuthPage />
            </PublicRoute>
          } 
        />
        
        {/* Protected Routes - Main App */}
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/features" 
          element={
            <ProtectedRoute>
              <FeaturesPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/teachers" 
          element={
            <ProtectedRoute>
              <TeachersPage />
            </ProtectedRoute>
          } 
        />
                <Route 
                  path="/yoga" 
                  element={
                    <ProtectedRoute>
                      <YogaProgramPage />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/meditation" 
                  element={
                    <ProtectedRoute>
                      <MeditationProgramPage />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/journal" 
                  element={
                    <ProtectedRoute>
                      <DailyJournalPage />
                    </ProtectedRoute>
                  } 
                />
        
        {/* Redirect any unknown routes to auth */}
        <Route path="*" element={<Navigate to="/auth" replace />} />
      </Routes>
    </div>
  )
}

function App() {
  return (
    <Router>
      <LanguageProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </LanguageProvider>
    </Router>
  )
}

export default App