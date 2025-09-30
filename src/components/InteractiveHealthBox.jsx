import React, { useState, useEffect } from 'react'
import { X, Calculator, Utensils, TrendingUp } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { 
  HealthEssentialsIcon, 
  BMICalculatorIcon, 
  CalorieCounterIcon, 
  ProgressMonitorIcon,
  HeartbeatDoodle,
  AppleDoodle,
  DumbbellDoodle,
  WaterBottleDoodle
} from './HealthIcons'
import {
  AppleIcon,
  BananaIcon,
  SaladIcon,
  BreadIcon,
  ChocolateIcon,
  ChickenIcon,
  RiceIcon,
  YogurtIcon,
  NutsIcon,
  AvocadoIcon,
  PizzaIcon,
  BurgerIcon,
  FishIcon,
  EggIcon,
  CakeIcon,
  CoffeeIcon
} from './FoodIcons'

const InteractiveHealthBox = ({ isOpen, onClose }) => {
  const { t } = useLanguage()
  const [activeView, setActiveView] = useState('hub') // 'hub', 'bmi', 'calorie', 'progress'
  const [healthTools, setHealthTools] = useState([])

  // Health tools data
  const tools = [
    {
      id: 1,
      title: "BMI Calculator",
      subtitle: "Body Mass Index Analysis",
      icon: BMICalculatorIcon,
      gradient: "from-blue-100 to-cyan-100",
      borderColor: "border-blue-200",
      shadowColor: "shadow-blue-300/50",
      textColor: "text-blue-800",
      type: "bmi"
    },
    {
      id: 2,
      title: "Calorie Counter", 
      subtitle: "Daily Nutrition Tracking",
      icon: CalorieCounterIcon,
      gradient: "from-orange-100 to-red-100",
      borderColor: "border-orange-200",
      shadowColor: "shadow-orange-300/50",
      textColor: "text-orange-800",
      type: "calorie"
    },
    {
      id: 3,
      title: "Progress Monitor",
      subtitle: "Health Metrics Dashboard",
      icon: ProgressMonitorIcon,
      gradient: "from-green-100 to-emerald-100",
      borderColor: "border-green-200",
      shadowColor: "shadow-green-300/50", 
      textColor: "text-green-800",
      type: "progress"
    }
  ]

  // Load tools with animation delay
  useEffect(() => {
    if (isOpen && activeView === 'hub') {
      setHealthTools([])
      tools.forEach((tool, index) => {
        setTimeout(() => {
          setHealthTools(prev => [...prev, tool])
        }, 500 + (index * 200))
      })
    }
  }, [isOpen, activeView])

  // Handle tool click
  const handleToolClick = (toolType) => {
    setActiveView(toolType)
  }

  // Handle close
  const handleClose = () => {
    if (activeView === 'hub') {
      onClose()
    } else {
      setActiveView('hub')
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 overflow-hidden">
      
      {/* Animated Background with Health Doodles */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating health doodles */}
        <div className="absolute top-16 left-16 opacity-15 animate-bounce" style={{animationDelay: '0s'}}>
          <HeartbeatDoodle className="w-8 h-8" />
        </div>
        <div className="absolute top-24 right-20 opacity-20 animate-bounce" style={{animationDelay: '0.7s'}}>
          <AppleDoodle className="w-6 h-6" />
        </div>
        <div className="absolute bottom-20 left-24 opacity-25 animate-bounce" style={{animationDelay: '1.4s'}}>
          <DumbbellDoodle className="w-7 h-7" />
        </div>
        <div className="absolute bottom-28 right-16 opacity-20 animate-bounce" style={{animationDelay: '2.1s'}}>
          <WaterBottleDoodle className="w-6 h-6" />
        </div>
        <div className="absolute top-1/2 left-12 opacity-15 animate-bounce" style={{animationDelay: '2.8s'}}>
          <HeartbeatDoodle className="w-6 h-6" />
        </div>
        <div className="absolute top-1/3 right-12 opacity-20 animate-bounce" style={{animationDelay: '3.5s'}}>
          <AppleDoodle className="w-5 h-5" />
        </div>
        
        {/* Animated gradient waves */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute w-full h-full bg-gradient-to-r from-emerald-200/20 via-transparent to-teal-200/20 animate-pulse"></div>
          <div className="absolute w-full h-full bg-gradient-to-l from-cyan-200/15 via-transparent to-green-200/15 animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
      </div>

      {/* Close Button */}
      <button
        onClick={handleClose}
        className="absolute top-6 right-6 z-60 w-14 h-14 bg-white/80 backdrop-blur-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center group hover:bg-white/90 border border-emerald-200/50"
      >
        <X className="w-7 h-7 text-gray-600 group-hover:text-gray-800 group-hover:scale-110 transition-all duration-200" />
      </button>

      {/* Content Area */}
      <div className="relative h-full flex items-center justify-center p-8">
        
        {activeView === 'hub' ? (
          /* Health Hub Main View */
          <div className="relative transition-all duration-1000 animate-expand-page">
            
            {/* Hub Header */}
            <div className="text-center mb-12 animate-fade-in">
              <div className="flex justify-center mb-6">
                <HealthEssentialsIcon className="w-24 h-24" />
              </div>
              <h1 className="text-5xl font-bold text-emerald-800 mb-4 font-heading">
                Health Essentials
              </h1>
              <p className="text-xl text-emerald-600 font-body max-w-2xl mx-auto">
                Your comprehensive health toolkit for tracking wellness, nutrition, and progress
              </p>
            </div>

            {/* Tools Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {healthTools.map((tool, index) => (
                <div
                  key={tool.id}
                  onClick={() => handleToolClick(tool.type)}
                  className={`group relative bg-gradient-to-br ${tool.gradient} rounded-3xl p-8 border-2 ${tool.borderColor} cursor-pointer transition-all duration-500 hover:scale-105 hover:-translate-y-3 hover:shadow-2xl ${tool.shadowColor} animate-slide-in-up notebook-page-texture`}
                  style={{
                    animationDelay: `${index * 0.2}s`,
                    animationFillMode: 'forwards'
                  }}
                >
                  {/* Glowing border effect */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Tool Icon */}
                  <div className="flex justify-center mb-6">
                    <div className="relative">
                      <div className="absolute inset-0 bg-white/60 blur-xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                      <div className="relative p-4 bg-white/70 backdrop-blur-sm rounded-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg group-hover:shadow-xl">
                        <tool.icon className="w-16 h-16" />
                      </div>
                    </div>
                  </div>

                  {/* Tool Content */}
                  <div className="text-center relative z-10">
                    <h3 className={`text-2xl font-bold font-heading mb-3 ${tool.textColor} group-hover:scale-105 transition-transform duration-300`}>
                      {tool.title}
                    </h3>
                    <p className={`text-sm ${tool.textColor} opacity-80 mb-4 group-hover:opacity-100 transition-opacity duration-300 font-body`}>
                      {tool.subtitle}
                    </p>
                    
                    {/* Action hint */}
                    <div className="text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 font-medium">
                      Click to explore →
                    </div>
                  </div>

                  {/* Corner page fold */}
                  <div className="absolute top-4 right-4 w-8 h-8">
                    <div className="absolute inset-0 bg-white/40 transform rotate-45 rounded-sm group-hover:bg-white/60 transition-colors duration-300"></div>
                    <div className="absolute inset-0 bg-gray-200/20 transform rotate-45 rounded-sm translate-x-1 translate-y-1 group-hover:bg-gray-200/30 transition-colors duration-300"></div>
                  </div>

                  {/* Shimmer effect */}
                  <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-700 bg-gradient-to-tr from-transparent via-white/50 to-transparent group-hover:animate-pulse"></div>
                </div>
              ))}
            </div>

            {/* Hub Footer */}
            {healthTools.length === tools.length && (
              <div className="text-center mt-12 animate-fade-in" style={{animationDelay: '1s'}}>
                <p className="text-emerald-600 font-medium text-lg">
                  Select a tool to begin your wellness journey
                </p>
              </div>
            )}
          </div>
        ) : (
          /* Tool Views */
          <div className="w-full max-w-7xl mx-auto animate-expand-page">
            {activeView === 'bmi' && <BMICalculatorTool />}
            {activeView === 'calorie' && <CalorieCounterTool />}
            {activeView === 'progress' && <ProgressMonitorTool />}
          </div>
        )}
      </div>
    </div>
  )
}

// BMI Calculator Tool Component
const BMICalculatorTool = () => {
  const [formData, setFormData] = useState({
    height: '',
    weight: '',
    age: '',
    gender: 'male'
  })
  const [bmiResult, setBmiResult] = useState(null)
  const [showGauge, setShowGauge] = useState(false)

  const handleCalculate = () => {
    const heightInM = parseFloat(formData.height) / 100
    const weightInKg = parseFloat(formData.weight)
    const bmi = (weightInKg / (heightInM * heightInM)).toFixed(1)
    
    let category, color, icon, description, badgeColor
    if (bmi < 18.5) {
      category = "Underweight"
      color = "text-blue-600"
      badgeColor = "bg-blue-500"
      icon = "🪶"
      description = "Consider gaining healthy weight through balanced nutrition"
    } else if (bmi >= 18.5 && bmi < 25) {
      category = "Healthy"
      color = "text-green-600"
      badgeColor = "bg-green-500"
      icon = "🌿"
      description = "Excellent! Keep maintaining your healthy lifestyle"
    } else if (bmi >= 25 && bmi < 30) {
      category = "Overweight"
      color = "text-orange-600"
      badgeColor = "bg-orange-500"
      icon = "⚡"
      description = "Consider healthy lifestyle changes and regular exercise"
    } else {
      category = "Obese"
      color = "text-red-600"
      badgeColor = "bg-red-500"
      icon = "⚠️"
      description = "Consult with healthcare professional for guidance"
    }

    setBmiResult({ bmi, category, color, icon, description, badgeColor })
    setShowGauge(true)
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl shadow-2xl p-8 min-h-[700px] border border-blue-200">
      <div className="text-center mb-8">
        <BMICalculatorIcon className="w-24 h-24 mx-auto mb-6" />
        <h1 className="text-4xl font-bold text-blue-800 mb-3 font-heading">BMI Calculator</h1>
        <p className="text-blue-600 text-lg font-body">Calculate your Body Mass Index and get personalized health insights</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Input Form */}
        <div className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Height (cm)</label>
              <input
                type="number"
                value={formData.height}
                onChange={(e) => setFormData({...formData, height: e.target.value})}
                className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:ring-4 focus:ring-blue-300/50 focus:border-blue-400 focus:outline-none transition-all duration-300 text-lg font-medium"
                placeholder="e.g., 170"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Weight (kg)</label>
              <input
                type="number"
                value={formData.weight}
                onChange={(e) => setFormData({...formData, weight: e.target.value})}
                className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:ring-4 focus:ring-blue-300/50 focus:border-blue-400 focus:outline-none transition-all duration-300 text-lg font-medium"
                placeholder="e.g., 70"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Age</label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({...formData, age: e.target.value})}
                className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:ring-4 focus:ring-blue-300/50 focus:border-blue-400 focus:outline-none transition-all duration-300 text-lg font-medium"
                placeholder="e.g., 25"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Gender</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({...formData, gender: e.target.value})}
                className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:ring-4 focus:ring-blue-300/50 focus:border-blue-400 focus:outline-none transition-all duration-300 text-lg font-medium"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleCalculate}
            disabled={!formData.height || !formData.weight}
            className="w-full px-8 py-5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            Calculate BMI
          </button>
        </div>

        {/* Results */}
        <div className="flex items-center justify-center">
          {bmiResult && showGauge ? (
            <div className="text-center animate-fade-in">
              {/* Animated Circular Gauge */}
              <div className="relative w-56 h-56 mx-auto mb-8">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  {/* Background circle */}
                  <circle cx="50" cy="50" r="40" stroke="#E5E7EB" strokeWidth="8" fill="none"/>
                  {/* Progress circle */}
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="40" 
                    stroke={bmiResult.badgeColor.replace('bg-', '').includes('blue') ? '#3B82F6' : 
                           bmiResult.badgeColor.replace('bg-', '').includes('green') ? '#10B981' :
                           bmiResult.badgeColor.replace('bg-', '').includes('orange') ? '#F59E0B' : '#EF4444'}
                    strokeWidth="8" 
                    fill="none"
                    strokeDasharray={`${Math.min((bmiResult.bmi / 40) * 251, 251)} 251`}
                    strokeLinecap="round"
                    className="animate-gauge-fill"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-gray-800 mb-1">{bmiResult.bmi}</div>
                    <div className="text-sm text-gray-500 font-medium">BMI</div>
                  </div>
                </div>
              </div>

              {/* Category Badge */}
              <div className={`inline-flex items-center space-x-3 px-8 py-4 rounded-full ${bmiResult.badgeColor} text-white shadow-xl mb-6 animate-bounce`}>
                <span className="text-3xl">{bmiResult.icon}</span>
                <span className="font-bold text-xl">{bmiResult.category}</span>
              </div>

              <div className="max-w-sm mx-auto">
                <p className="text-gray-600 text-center leading-relaxed font-medium">{bmiResult.description}</p>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-400">
              <Calculator className="w-20 h-20 mx-auto mb-6 opacity-50" />
              <p className="text-lg font-medium">Enter your details to calculate BMI</p>
              <p className="text-sm mt-2 opacity-70">Get personalized health insights</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Calorie Counter Tool Component
const CalorieCounterTool = () => {
  const [meals, setMeals] = useState({
    breakfast: [],
    lunch: [],
    dinner: [],
    snacks: []
  })
  const [dailyGoal] = useState(2000)
  const [totalCalories, setTotalCalories] = useState(0)

  // Food items with calories and custom animated icons
  const foodItems = [
    { id: 1, name: 'Apple', calories: 95, icon: AppleIcon, color: 'bg-red-100', category: 'fruit' },
    { id: 2, name: 'Banana', calories: 105, icon: BananaIcon, color: 'bg-yellow-100', category: 'fruit' },
    { id: 3, name: 'Salad Bowl', calories: 150, icon: SaladIcon, color: 'bg-green-100', category: 'vegetable' },
    { id: 4, name: 'Bread Slice', calories: 80, icon: BreadIcon, color: 'bg-amber-100', category: 'grain' },
    { id: 5, name: 'Chocolate Bar', calories: 250, icon: ChocolateIcon, color: 'bg-orange-100', category: 'sweet' },
    { id: 6, name: 'Chicken Breast', calories: 185, icon: ChickenIcon, color: 'bg-orange-200', category: 'protein' },
    { id: 7, name: 'Rice Bowl', calories: 205, icon: RiceIcon, color: 'bg-gray-100', category: 'grain' },
    { id: 8, name: 'Yogurt Cup', calories: 100, icon: YogurtIcon, color: 'bg-blue-100', category: 'dairy' },
    { id: 9, name: 'Mixed Nuts', calories: 160, icon: NutsIcon, color: 'bg-yellow-200', category: 'protein' },
    { id: 10, name: 'Avocado', calories: 234, icon: AvocadoIcon, color: 'bg-green-200', category: 'fruit' },
    { id: 11, name: 'Pizza Slice', calories: 285, icon: PizzaIcon, color: 'bg-red-200', category: 'fast-food' },
    { id: 12, name: 'Burger', calories: 540, icon: BurgerIcon, color: 'bg-orange-300', category: 'fast-food' },
    { id: 13, name: 'Grilled Fish', calories: 140, icon: FishIcon, color: 'bg-cyan-100', category: 'protein' },
    { id: 14, name: 'Boiled Egg', calories: 70, icon: EggIcon, color: 'bg-yellow-100', category: 'protein' },
    { id: 15, name: 'Cake Slice', calories: 365, icon: CakeIcon, color: 'bg-pink-100', category: 'sweet' },
    { id: 16, name: 'Coffee', calories: 5, icon: CoffeeIcon, color: 'bg-amber-200', category: 'beverage' }
  ]

  // Calculate total calories
  React.useEffect(() => {
    const total = Object.values(meals).flat().reduce((sum, item) => sum + item.calories, 0)
    setTotalCalories(total)
  }, [meals])

  // Handle food drop
  const handleDrop = (e, mealType) => {
    e.preventDefault()
    const foodData = JSON.parse(e.dataTransfer.getData('text/plain'))
    
    setMeals(prev => ({
      ...prev,
      [mealType]: [...prev[mealType], { ...foodData, id: Date.now() }]
    }))
  }

  // Handle drag over
  const handleDragOver = (e) => {
    e.preventDefault()
  }

  // Handle food drag start
  const handleDragStart = (e, food) => {
    e.dataTransfer.setData('text/plain', JSON.stringify(food))
  }

  // Remove food item
  const removeFoodItem = (mealType, itemId) => {
    setMeals(prev => ({
      ...prev,
      [mealType]: prev[mealType].filter(item => item.id !== itemId)
    }))
  }

  // Calculate progress percentage
  const progressPercentage = Math.min((totalCalories / dailyGoal) * 100, 100)
  const isOverGoal = totalCalories > dailyGoal

  return (
    <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl shadow-2xl p-8 max-h-[90vh] overflow-hidden border border-orange-200">
      <div className="text-center mb-8">
        <CalorieCounterIcon className="w-24 h-24 mx-auto mb-6" />
        <h1 className="text-4xl font-bold text-orange-800 mb-3 font-heading">Calorie Counter</h1>
        <p className="text-orange-600 text-lg font-body">Track your daily nutrition intake and reach your goals</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full overflow-hidden">
        {/* Food Items Panel */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-orange-200 flex flex-col">
          <h3 className="text-xl font-bold text-orange-800 mb-4 text-center">Food Items</h3>
          <p className="text-sm text-orange-600 mb-4 text-center">Drag items to meal slots</p>
          
          <div className="grid grid-cols-2 gap-3 overflow-y-auto flex-1 pr-2" style={{maxHeight: 'calc(90vh - 300px)'}}>
            {foodItems.map(food => {
              const IconComponent = food.icon;
              // Debug: Check if icon component exists
              if (!IconComponent) {
                console.error('Missing icon for food:', food.name, food);
                return null;
              }
              return (
                <div
                  key={food.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, food)}
                  className={`${food.color} p-3 rounded-xl border border-gray-200 cursor-grab hover:cursor-grabbing hover:scale-105 hover:shadow-lg transition-all duration-200 text-center flex-shrink-0`}
                >
                  <div className="flex justify-center mb-2">
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <div className="text-xs font-semibold text-gray-700 mb-1">{food.name}</div>
                  <div className="text-xs text-gray-500">{food.calories} cal</div>
                  <div className="text-xs text-gray-400 capitalize">{food.category}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Meal Slots */}
        <div className="space-y-4 overflow-y-auto" style={{maxHeight: 'calc(90vh - 300px)'}}>
          {Object.entries(meals).map(([mealType, items]) => (
            <div
              key={mealType}
              onDrop={(e) => handleDrop(e, mealType)}
              onDragOver={handleDragOver}
              className="bg-white rounded-2xl p-4 border-2 border-dashed border-orange-300 hover:border-orange-400 transition-colors duration-200 min-h-[120px] flex-shrink-0"
            >
              <h4 className="font-bold text-orange-800 mb-3 capitalize text-center">
                {mealType}
              </h4>
              
              {items.length === 0 ? (
                <div className="text-center text-gray-400 py-4">
                  <Utensils className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Drop food items here</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {items.map(item => {
                    const ItemIconComponent = item.icon;
                    // Debug: Check if icon component exists
                    if (!ItemIconComponent) {
                      console.error('Missing icon for item:', item.name, item);
                      return null;
                    }
                    return (
                      <div key={item.id} className="flex items-center justify-between bg-orange-50 p-2 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <ItemIconComponent className="w-6 h-6" />
                          <span className="text-sm font-medium">{item.name}</span>
                          <span className="text-xs text-gray-500">{item.calories} cal</span>
                        </div>
                        <button
                          onClick={() => removeFoodItem(mealType, item.id)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                  <div className="text-right text-sm font-bold text-orange-700">
                    Total: {items.reduce((sum, item) => sum + item.calories, 0)} cal
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Progress Panel */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-orange-200 flex flex-col">
          <h3 className="text-xl font-bold text-orange-800 mb-6 text-center">Daily Progress</h3>
          
          {/* Circular Progress Ring */}
          <div className="relative w-48 h-48 mx-auto mb-6">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle cx="50" cy="50" r="40" stroke="#FED7AA" strokeWidth="8" fill="none"/>
              {/* Progress circle */}
              <circle 
                cx="50" 
                cy="50" 
                r="40" 
                stroke={isOverGoal ? "#EF4444" : "#F59E0B"}
                strokeWidth="8" 
                fill="none"
                strokeDasharray={`${progressPercentage * 2.51} 251`}
                strokeLinecap="round"
                className={`transition-all duration-1000 ${isOverGoal ? 'animate-pulse' : ''}`}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className={`text-3xl font-bold ${isOverGoal ? 'text-red-600' : 'text-orange-800'}`}>
                  {totalCalories}
                </div>
                <div className="text-sm text-gray-500">/ {dailyGoal} cal</div>
                <div className={`text-xs mt-1 font-medium ${isOverGoal ? 'text-red-600' : 'text-orange-600'}`}>
                  {Math.round(progressPercentage)}%
                </div>
              </div>
            </div>
          </div>

          {/* Goal Status */}
          <div className="text-center">
            {isOverGoal ? (
              <div className="bg-red-100 border border-red-300 rounded-lg p-3 mb-4 animate-pulse">
                <div className="text-red-700 font-bold">⚠️ Over Goal!</div>
                <div className="text-red-600 text-sm">
                  +{totalCalories - dailyGoal} calories over limit
                </div>
              </div>
            ) : (
              <div className="bg-green-100 border border-green-300 rounded-lg p-3 mb-4">
                <div className="text-green-700 font-bold">✅ On Track!</div>
                <div className="text-green-600 text-sm">
                  {dailyGoal - totalCalories} calories remaining
                </div>
              </div>
            )}

            {/* Recommended Intake Bar */}
            <div className="bg-gray-200 rounded-full h-3 mb-2">
              <div 
                className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(progressPercentage, 100)}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-500">Recommended Daily Intake</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// Progress Monitor Tool Component
const ProgressMonitorTool = () => {
  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl shadow-2xl p-8 min-h-[700px] border border-green-200">
      <div className="text-center">
        <ProgressMonitorIcon className="w-24 h-24 mx-auto mb-6" />
        <h1 className="text-4xl font-bold text-green-800 mb-3 font-heading">Progress Monitor</h1>
        <p className="text-green-600 text-lg mb-12 font-body">Track your health metrics and celebrate achievements</p>
        <div className="text-gray-500">
          <TrendingUp className="w-20 h-20 mx-auto mb-6 opacity-50" />
          <p className="text-xl font-medium">Comprehensive progress tracking</p>
          <p className="text-lg mt-2 opacity-70">Interactive charts and milestone badges coming soon!</p>
        </div>
      </div>
    </div>
  )
}

export default InteractiveHealthBox
