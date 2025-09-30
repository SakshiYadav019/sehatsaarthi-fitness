import React, { useState, useEffect } from 'react'
import { X, ChevronLeft, Plus, Check, Target, Calendar, TrendingUp } from 'lucide-react'
import { 
  WorkoutPlannerIcon, 
  MealPlannerIcon, 
  GoalTrackerIcon,
  DumbbellIcon,
  TreadmillIcon,
  YogaMatIcon,
  CalendarIcon,
  BarChartIcon,
  LineChartIcon,
  TrophyIcon
} from './FitnessIcons'

const SmartFitnessGuides = ({ isOpen, onClose }) => {
  const [activeFeature, setActiveFeature] = useState(null) // null, 'workout', 'meal', 'goal'
  const [isExpanding, setIsExpanding] = useState(false)

  // Workout Planner State
  const [workoutForm, setWorkoutForm] = useState({
    goal: '',
    timePerDay: '',
    equipment: ''
  })
  const [workoutPlan, setWorkoutPlan] = useState(null)

  // Meal Planner State  
  const [mealForm, setMealForm] = useState({
    calorieGoal: '',
    dietType: '',
    allergies: ''
  })
  const [mealPlan, setMealPlan] = useState(null)

  // Goal Tracker State
  const [goals, setGoals] = useState([
    { id: 1, name: 'Weight Loss', target: 70, current: 75, unit: 'kg', progress: 71 },
    { id: 2, name: 'Daily Steps', target: 10000, current: 7500, unit: 'steps', progress: 75 },
    { id: 3, name: 'Water Intake', target: 2.5, current: 1.8, unit: 'L', progress: 72 },
    { id: 4, name: 'Workouts/Week', target: 5, current: 3, unit: 'sessions', progress: 60 }
  ])

  useEffect(() => {
    if (isOpen) {
      setIsExpanding(true)
      setTimeout(() => setIsExpanding(false), 800)
    }
  }, [isOpen])

  const fitnessFeatures = [
    {
      id: 'workout',
      title: 'AI Workout Planner',
      description: 'Get personalized workout routines based on your goals and available equipment',
      icon: WorkoutPlannerIcon,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'meal', 
      title: 'AI Meal Planner',
      description: 'Smart meal planning with dietary preferences and nutritional balance',
      icon: MealPlannerIcon,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50'
    },
    {
      id: 'goal',
      title: 'Goal Tracker',
      description: 'Track your fitness goals with visual progress and milestone celebrations',
      icon: GoalTrackerIcon,
      color: 'from-purple-500 to-violet-500',
      bgColor: 'bg-purple-50'
    }
  ]

  // Generate AI Workout Plan
  const generateWorkoutPlan = () => {
    const workouts = {
      'weight-loss': {
        monday: { type: 'Cardio + Strength', exercises: ['Running', 'Squats', 'Push-ups'], duration: '45 min' },
        wednesday: { type: 'HIIT Training', exercises: ['Burpees', 'Mountain Climbers', 'Jumping Jacks'], duration: '30 min' },
        friday: { type: 'Full Body Strength', exercises: ['Deadlifts', 'Bench Press', 'Rows'], duration: '50 min' },
        sunday: { type: 'Active Recovery', exercises: ['Yoga', 'Walking', 'Stretching'], duration: '30 min' }
      },
      'muscle-gain': {
        monday: { type: 'Upper Body Strength', exercises: ['Bench Press', 'Pull-ups', 'Rows'], duration: '60 min' },
        tuesday: { type: 'Lower Body Strength', exercises: ['Squats', 'Deadlifts', 'Lunges'], duration: '60 min' },
        thursday: { type: 'Push Day', exercises: ['Shoulder Press', 'Dips', 'Tricep Extensions'], duration: '50 min' },
        saturday: { type: 'Pull Day', exercises: ['Pull-ups', 'Bicep Curls', 'Face Pulls'], duration: '50 min' }
      },
      'general-fitness': {
        monday: { type: 'Cardio', exercises: ['Running', 'Cycling', 'Rowing'], duration: '30 min' },
        wednesday: { type: 'Strength Training', exercises: ['Squats', 'Push-ups', 'Planks'], duration: '40 min' },
        friday: { type: 'Flexibility', exercises: ['Yoga', 'Pilates', 'Stretching'], duration: '35 min' }
      }
    }
    
    setWorkoutPlan(workouts[workoutForm.goal] || workouts['general-fitness'])
  }

  // Generate AI Meal Plan
  const generateMealPlan = () => {
    const meals = {
      'vegetarian': {
        breakfast: { name: 'Oatmeal Bowl', calories: 350, ingredients: ['Oats', 'Banana', 'Nuts', 'Honey'] },
        lunch: { name: 'Quinoa Salad', calories: 450, ingredients: ['Quinoa', 'Vegetables', 'Olive Oil', 'Feta'] },
        dinner: { name: 'Lentil Curry', calories: 400, ingredients: ['Lentils', 'Vegetables', 'Coconut Milk', 'Spices'] },
        snack: { name: 'Fruit Smoothie', calories: 200, ingredients: ['Berries', 'Yogurt', 'Spinach', 'Protein Powder'] }
      },
      'keto': {
        breakfast: { name: 'Avocado Eggs', calories: 400, ingredients: ['Eggs', 'Avocado', 'Bacon', 'Cheese'] },
        lunch: { name: 'Chicken Salad', calories: 500, ingredients: ['Chicken', 'Greens', 'Olive Oil', 'Nuts'] },
        dinner: { name: 'Salmon & Veggies', calories: 550, ingredients: ['Salmon', 'Broccoli', 'Butter', 'Herbs'] },
        snack: { name: 'Nuts & Cheese', calories: 250, ingredients: ['Almonds', 'Cheese', 'Olives'] }
      },
      'balanced': {
        breakfast: { name: 'Greek Yogurt Parfait', calories: 300, ingredients: ['Yogurt', 'Berries', 'Granola', 'Honey'] },
        lunch: { name: 'Grilled Chicken Bowl', calories: 450, ingredients: ['Chicken', 'Rice', 'Vegetables', 'Sauce'] },
        dinner: { name: 'Baked Fish & Sweet Potato', calories: 400, ingredients: ['Fish', 'Sweet Potato', 'Greens', 'Lemon'] },
        snack: { name: 'Apple & Peanut Butter', calories: 200, ingredients: ['Apple', 'Peanut Butter'] }
      }
    }
    
    setMealPlan(meals[mealForm.dietType] || meals['balanced'])
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className={`
        bg-white rounded-3xl shadow-2xl border border-gray-200 w-full max-w-6xl max-h-[90vh] overflow-hidden
        transform transition-all duration-800 ease-out
        ${isExpanding ? 'scale-95 opacity-90' : 'scale-100 opacity-100'}
        ${activeFeature ? 'scale-105' : 'scale-100'}
      `}>
        
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {activeFeature && (
                <button 
                  onClick={() => setActiveFeature(null)}
                  className="p-2 bg-white/20 rounded-xl hover:bg-white/30 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}
              <div>
                <h1 className="text-3xl font-bold font-heading">Smart Fitness Guides</h1>
                <p className="text-orange-100 font-body">AI-powered fitness planning and tracking</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-3 bg-white/20 rounded-xl hover:bg-white/30 transition-colors group"
            >
              <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto" style={{maxHeight: 'calc(90vh - 200px)'}}>
          {!activeFeature ? (
            // Feature Selection
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {fitnessFeatures.map((feature, index) => (
                <div
                  key={feature.id}
                  onClick={() => setActiveFeature(feature.id)}
                  className={`
                    ${feature.bgColor} rounded-2xl p-8 cursor-pointer group
                    hover:scale-105 hover:shadow-2xl hover:shadow-orange-200/50
                    transition-all duration-500 border border-gray-200
                    animate-slide-up relative overflow-hidden
                  `}
                  style={{animationDelay: `${index * 0.2}s`}}
                >
                  {/* Glowing border effect */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`}></div>
                  
                  <div className="relative z-10 text-center">
                    <div className="mb-6">
                      <div className="relative inline-block">
                        <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 scale-125`}></div>
                        <div className="relative transform group-hover:scale-110 transition-transform duration-300 flex justify-center">
                          <feature.icon className="w-16 h-16" />
                        </div>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold font-heading text-gray-900 mb-4 group-hover:text-gray-800 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 font-body text-sm leading-relaxed group-hover:text-gray-700 transition-colors">
                      {feature.description}
                    </p>
                    
                    <div className="mt-6">
                      <span className={`inline-flex items-center px-4 py-2 bg-gradient-to-r ${feature.color} text-white font-semibold rounded-xl text-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105`}>
                        Get Started
                        <Target className="w-4 h-4 ml-2 group-hover:rotate-12 transition-transform duration-300" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : activeFeature === 'workout' ? (
            // AI Workout Planner
            <div className="space-y-8">
              <div className="text-center">
                <WorkoutPlannerIcon className="w-20 h-20 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-gray-900 mb-2">AI Workout Planner</h2>
                <p className="text-gray-600">Get your personalized workout routine</p>
              </div>

              {!workoutPlan ? (
                <div className="bg-blue-50 rounded-2xl p-8 border border-blue-200">
                  <h3 className="text-xl font-bold text-blue-900 mb-6">Tell us about your goals</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-blue-800 mb-2">Fitness Goal</label>
                      <select 
                        value={workoutForm.goal}
                        onChange={(e) => setWorkoutForm({...workoutForm, goal: e.target.value})}
                        className="w-full p-3 rounded-xl border border-blue-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select Goal</option>
                        <option value="weight-loss">Weight Loss</option>
                        <option value="muscle-gain">Muscle Gain</option>
                        <option value="general-fitness">General Fitness</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-blue-800 mb-2">Time per Day</label>
                      <select 
                        value={workoutForm.timePerDay}
                        onChange={(e) => setWorkoutForm({...workoutForm, timePerDay: e.target.value})}
                        className="w-full p-3 rounded-xl border border-blue-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select Time</option>
                        <option value="30">30 minutes</option>
                        <option value="45">45 minutes</option>
                        <option value="60">60 minutes</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-blue-800 mb-2">Equipment</label>
                      <select 
                        value={workoutForm.equipment}
                        onChange={(e) => setWorkoutForm({...workoutForm, equipment: e.target.value})}
                        className="w-full p-3 rounded-xl border border-blue-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select Equipment</option>
                        <option value="gym">Full Gym</option>
                        <option value="home">Home Equipment</option>
                        <option value="bodyweight">Bodyweight Only</option>
                      </select>
                    </div>
                  </div>
                  <button
                    onClick={generateWorkoutPlan}
                    disabled={!workoutForm.goal || !workoutForm.timePerDay || !workoutForm.equipment}
                    className="mt-6 px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    Generate My Workout Plan
                  </button>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-6 text-white">
                    <h3 className="text-xl font-bold">Your Personalized Workout Plan</h3>
                    <p className="text-blue-100">Goal: {workoutForm.goal} • {workoutForm.timePerDay} min/day</p>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {Object.entries(workoutPlan).map(([day, workout], index) => (
                        <div key={day} className="bg-blue-50 rounded-xl p-4 border border-blue-200 animate-slide-up" style={{animationDelay: `${index * 0.1}s`}}>
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-bold text-blue-900 capitalize">{day}</h4>
                            <CalendarIcon className="w-5 h-5 text-blue-600" />
                          </div>
                          <div className="text-sm text-blue-800 font-semibold mb-2">{workout.type}</div>
                          <div className="text-xs text-blue-600 mb-3">{workout.duration}</div>
                          <div className="space-y-1">
                            {workout.exercises.map((exercise, idx) => (
                              <div key={idx} className="flex items-center space-x-2">
                                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                                <span className="text-xs text-gray-700">{exercise}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => setWorkoutPlan(null)}
                      className="mt-6 px-6 py-2 bg-blue-100 text-blue-700 font-semibold rounded-xl hover:bg-blue-200 transition-colors"
                    >
                      Generate New Plan
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : activeFeature === 'meal' ? (
            // AI Meal Planner
            <div className="space-y-8">
              <div className="text-center">
                <MealPlannerIcon className="w-20 h-20 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-gray-900 mb-2">AI Meal Planner</h2>
                <p className="text-gray-600">Smart nutrition planning for your goals</p>
              </div>

              {!mealPlan ? (
                <div className="bg-green-50 rounded-2xl p-8 border border-green-200">
                  <h3 className="text-xl font-bold text-green-900 mb-6">Your dietary preferences</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-green-800 mb-2">Calorie Goal</label>
                      <input 
                        type="number"
                        value={mealForm.calorieGoal}
                        onChange={(e) => setMealForm({...mealForm, calorieGoal: e.target.value})}
                        placeholder="e.g., 2000"
                        className="w-full p-3 rounded-xl border border-green-300 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-green-800 mb-2">Diet Type</label>
                      <select 
                        value={mealForm.dietType}
                        onChange={(e) => setMealForm({...mealForm, dietType: e.target.value})}
                        className="w-full p-3 rounded-xl border border-green-300 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      >
                        <option value="">Select Diet</option>
                        <option value="balanced">Balanced</option>
                        <option value="vegetarian">Vegetarian</option>
                        <option value="keto">Keto</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-green-800 mb-2">Allergies</label>
                      <input 
                        type="text"
                        value={mealForm.allergies}
                        onChange={(e) => setMealForm({...mealForm, allergies: e.target.value})}
                        placeholder="e.g., nuts, dairy"
                        className="w-full p-3 rounded-xl border border-green-300 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <button
                    onClick={generateMealPlan}
                    disabled={!mealForm.calorieGoal || !mealForm.dietType}
                    className="mt-6 px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    Generate My Meal Plan
                  </button>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-6 text-white">
                    <h3 className="text-xl font-bold">Your Personalized Meal Plan</h3>
                    <p className="text-green-100">Diet: {mealForm.dietType} • Target: {mealForm.calorieGoal} calories/day</p>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {Object.entries(mealPlan).map(([mealType, meal], index) => (
                        <div key={mealType} className="bg-green-50 rounded-xl p-4 border border-green-200 animate-slide-up" style={{animationDelay: `${index * 0.1}s`}}>
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-bold text-green-900 capitalize">{mealType}</h4>
                            <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded-full">{meal.calories} cal</span>
                          </div>
                          <div className="text-sm text-green-800 font-semibold mb-3">{meal.name}</div>
                          <div className="space-y-1">
                            {meal.ingredients.map((ingredient, idx) => (
                              <div key={idx} className="flex items-center space-x-2">
                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                                <span className="text-xs text-gray-700">{ingredient}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => setMealPlan(null)}
                      className="mt-6 px-6 py-2 bg-green-100 text-green-700 font-semibold rounded-xl hover:bg-green-200 transition-colors"
                    >
                      Generate New Plan
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : activeFeature === 'goal' ? (
            // Goal Tracker
            <div className="space-y-8">
              <div className="text-center">
                <GoalTrackerIcon className="w-20 h-20 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Goal Tracker</h2>
                <p className="text-gray-600">Track your fitness milestones and celebrate progress</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {goals.map((goal, index) => (
                  <div key={goal.id} className="bg-purple-50 rounded-2xl p-6 border border-purple-200 animate-slide-up" style={{animationDelay: `${index * 0.1}s`}}>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-purple-900">{goal.name}</h3>
                      <TrophyIcon className="w-6 h-6 text-purple-600" />
                    </div>
                    
                    {/* Progress Circle */}
                    <div className="relative w-24 h-24 mx-auto mb-4">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="40" fill="none" stroke="#E5E7EB" strokeWidth="8"/>
                        <circle 
                          cx="50" cy="50" r="40" fill="none" 
                          stroke="#8B5CF6" strokeWidth="8"
                          strokeDasharray={`${goal.progress * 2.51} 251`}
                          className="animate-gauge-fill"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-sm font-bold text-purple-900">{goal.progress}%</span>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-900">
                        {goal.current} / {goal.target} {goal.unit}
                      </div>
                      <div className="text-sm text-purple-600 mt-2">
                        {goal.target - goal.current > 0 ? 
                          `${goal.target - goal.current} ${goal.unit} to go!` : 
                          'Goal achieved! 🎉'
                        }
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-6 border border-gray-200">
                  <div className="flex items-center space-x-3 mb-4">
                    <LineChartIcon className="w-6 h-6 text-blue-500" />
                    <h3 className="font-bold text-gray-900">Weight Progress</h3>
                  </div>
                  <div className="h-32 bg-blue-50 rounded-xl flex items-end justify-center p-4">
                    <div className="text-center text-blue-600">
                      <LineChartIcon className="w-16 h-16 mx-auto mb-2" />
                      <p className="text-sm">Weight trending down 📉</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-6 border border-gray-200">
                  <div className="flex items-center space-x-3 mb-4">
                    <BarChartIcon className="w-6 h-6 text-green-500" />
                    <h3 className="font-bold text-gray-900">Weekly Activity</h3>
                  </div>
                  <div className="h-32 bg-green-50 rounded-xl flex items-end justify-center p-4">
                    <div className="text-center text-green-600">
                      <BarChartIcon className="w-16 h-16 mx-auto mb-2" />
                      <p className="text-sm">Great week! 5/5 workouts ✅</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Motivational Quote */}
              <div className="bg-gradient-to-r from-purple-500 to-violet-500 rounded-2xl p-6 text-white text-center animate-fade-in">
                <p className="text-lg font-semibold italic">
                  "The groundwork for all happiness is good health."
                </p>
                <p className="text-purple-200 text-sm mt-2">— Leigh Hunt</p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default SmartFitnessGuides
