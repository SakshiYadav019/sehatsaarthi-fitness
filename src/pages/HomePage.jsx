import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import AnimatedBackground from '../components/AnimatedBackground'

const HomePage = () => {
  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Header */}
      <Header />
      
      {/* Hero Section */}
      <Hero />
    </div>
  )
}

export default HomePage
