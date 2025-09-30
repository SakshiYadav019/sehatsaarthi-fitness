import React, { createContext, useContext, useState, useEffect } from 'react'

const LanguageContext = createContext()

const translations = {
  en: {
    // Navigation & Common
    home: 'Home',
    features: 'Features',
    teachers: 'Teachers',
    community: 'Community',
    sweatshare: 'SweatShare',
    profile: 'Profile',
    logout: 'Sign Out',
    login: 'Sign In',
    signup: 'Sign Up',
    back: 'Back',
    edit: 'Edit',
    save: 'Save',
    cancel: 'Cancel',

    // Homepage
    heroTitle: 'Train Your Body, Calm Your Mind, Elevate Your Life',
    heroButton: 'Explore Journey',
    loading: 'Loading SehatSarthi...',

    // Features
    aiTeachersTitle: 'Meet Your AI Teachers',
    aiTeachersDesc: 'Discover your personal AI fitness mentors including a Yoga Corrector that perfects your poses in real-time and a Meditation Guru that guides your breathing with live counters to achieve inner peace and focus.',
    
    trainSmarterTitle: 'Train Smarter, Not Harder',
    trainSmarterDesc: 'Tell us your goals, and we\'ll build a workout plan with the right exercises and reps. Our AI tracks your posture in real time, giving instant corrections so every rep counts.',
    
    smartGuidesTitle: 'Smart Fitness Guides',
    smartGuidesDesc: 'Intelligent workout and nutrition planning powered by AI. Get personalized workout routines based on your fitness level and custom meal plans that fuel your transformation journey.',
    
    healthEssentialsTitle: 'Health Essentials',
    healthEssentialsDesc: 'Essential health tracking tools including BMI calculator and AI-powered calorie burn estimation to monitor your physical wellness and progress.',
    
    dailyJournalTitle: 'Daily Journal',
    dailyJournalDesc: 'Your personal wellness diary to track workouts, meals, emotions, and mindful reflections. Document your fitness journey and celebrate daily victories.',

    exploreFeatures: 'Explore Features',
    comingSoon: 'coming soon! 🚀',

    // Teachers
    meetTeachers: 'Meet Your AI Teachers',
    unniRole: 'Your AI Yoga Instructor',
    unniDesc: 'Unni is your personal AI yoga mentor, guiding you through correct postures, balance, and breathing alignment for a healthier body.',
    nobiRole: 'Your AI Meditation Instructor', 
    nobiDesc: 'Nobi is your AI meditation coach, helping you master calm breathing, mindfulness, and stress relief.',
    startTraining: 'Start Training with',

    // Yoga Program
    yogaSession: 'Yoga Session with Unni',
    yogaDesc: 'Follow along and get real-time pose corrections',
    unnisFeedback: 'Unni\'s Feedback',
    liveFeedback: 'Live Feedback',
    accuracy: 'Accuracy',
    startCamera: 'Start Camera',
    stopCamera: 'Stop Camera',

    // SweatShare
    sweatshareTitle: 'SweatShare',
    demoPreview: 'Demo preview — not a live social feed',
    likes: 'likes',
    comments: 'comments',
    posts: 'Posts',
    followers: 'Followers',
    following: 'Following',
    follow: 'Follow',
    editProfile: 'Edit Profile',

    // Auth
    welcomeBack: 'Welcome back to your fitness journey',
    startTransformation: 'Start your wellness transformation',
    fullName: 'Full Name',
    emailAddress: 'Email Address',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    forgotPassword: 'Forgot your password?',
    dontHaveAccount: 'Don\'t have an account?',
    alreadyHaveAccount: 'Already have an account?',
    signingIn: 'Signing in...',
    createAccount: 'Create Account',
    demoAccount: 'Demo: Use any email and password to continue',

    // Chatbot
    chatbotGreeting: 'Hi! I\'m your SehatSarthi assistant! 🤖 How can I help you navigate our platform today?',
    quickActions: 'Quick actions:',
    startYoga: 'Start Yoga',
    askAnything: 'Ask me anything about SehatSarthi...'
  },
  hi: {
    // Navigation & Common  
    home: 'होम',
    features: 'फीचर्स',
    teachers: 'शिक्षक',
    community: 'समुदाय',
    sweatshare: 'स्वेटशेयर',
    profile: 'प्रोफाइल',
    logout: 'साइन आउट',
    login: 'साइन इन',
    signup: 'साइन अप',
    back: 'वापस',
    edit: 'संपादित करें',
    cancel: 'रद्द करें',
    close: 'बंद करें',
    next: 'अगला',
    previous: 'पिछला',
    clear: 'साफ़ करें',

    // Homepage
    heroTitle: 'अपने शरीर को प्रशिक्षित करें, अपने मन को शांत करें, अपने जीवन को ऊंचा उठाएं',
    heroButton: 'यात्रा की खोज करें',
    loading: 'सेहतसार्थी लोड हो रहा है...',

    // Features - Complete translations
    aiTeachersTitle: 'अपने AI शिक्षकों से मिलें',
    aiTeachersDesc: 'अपने व्यक्तिगत AI फिटनेस गुरुओं की खोज करें जिनमें योग सुधारक शामिल है जो वास्तविक समय में आपके आसनों को सही करता है और ध्यान गुरु जो आपकी सांस को लाइव काउंटर्स के साथ गाइड करता है ताकि आप आंतरिक शांति और फोकस प्राप्त कर सकें।',
    aiTeachersFeatures: ['योग सुधारक', 'ध्यान गुरु', 'मुद्रा ट्रैकर'],
    
    trainSmarterTitle: 'चतुराई से प्रशिक्षण लें, कठिन नहीं',
    trainSmarterDesc: 'हमें अपने लक्ष्य बताएं, और हम सही व्यायाम और रेप्स के साथ एक वर्कआउट प्लान बनाएंगे। हमारा AI वास्तविक समय में आपकी मुद्रा को ट्रैक करता है, तत्काल सुधार देता है ताकि हर रेप का फायदा हो।',
    trainSmarterFeatures: ['कस्टम वर्कआउट प्लान', 'रियल-टाइम सुधार', 'लक्ष्य-आधारित प्रशिक्षण', 'रेप काउंटर'],
    
    smartGuidesTitle: 'स्मार्ट फिटनेस गाइड्स',
    smartGuidesDesc: 'AI द्वारा संचालित बुद्धिमान वर्कआउट और पोषण योजना। अपने फिटनेस स्तर के आधार पर व्यक्तिगत वर्कआउट रूटीन प्राप्त करें और कस्टम भोजन योजनाएं जो आपकी परिवर्तन यात्रा को ईंधन देती हैं।',
    smartGuidesFeatures: ['AI वर्कआउट प्लानर', 'भोजन योजनाकार', 'लक्ष्य ट्रैकर'],
    
    healthEssentialsTitle: 'स्वास्थ्य आवश्यकताएं',
    healthEssentialsDesc: 'BMI कैलकुलेटर और AI-संचालित कैलोरी बर्न अनुमान सहित आवश्यक स्वास्थ्य ट्रैकिंग टूल्स जो आपकी शारीरिक तंदुरस्ती और प्रगति की निगरानी करने के लिए।',
    healthEssentialsFeatures: ['BMI कैलकुलेटर', 'कैलोरी ट्रैकर', 'प्रगति मॉनिटर'],
    
    dailyJournalTitle: 'दैनिक डायरी',
    dailyJournalDesc: 'वर्कआउट, भोजन, भावनाओं और दिमागी प्रतिबिंबों को ट्रैक करने के लिए आपकी व्यक्तिगत कल्याण डायरी। अपनी फिटनेस यात्रा का दस्तावेजीकरण करें और दैनिक जीत का जश्न मनाएं।',
    dailyJournalFeatures: ['वर्कआउट लॉग', 'भोजन ट्रैकर', 'मूड मॉनिटर', 'प्रगति नोट्स'],

    exploreFeatures: 'फीचर्स देखें',
    comingSoon: 'जल्द आ रहा है! 🚀',
    joinNow: 'अभी शामिल हों',
    startTransformationToday: 'आज अपना परिवर्तन शुरू करें!',
    unlockPotential: 'सेहतसार्थी के साथ जुड़ें और AI-संचालित फिटनेस के साथ अपनी पूर्ण क्षमता को अनलॉक करें।',

    // Teachers - Complete translations
    meetTeachers: 'अपने AI शिक्षकों से मिलें',
    teachersSubtitle: 'आपके व्यक्तिगत AI गुरु आपकी कल्याण यात्रा का मार्गदर्शन करने के लिए यहां हैं',
    unniRole: 'आपका AI योग प्रशिक्षक',
    unniDesc: 'उन्नी आपका व्यक्तिगत AI योग गुरु है, जो सही आसन, संतुलन और सांस की संरेखा के लिए आपका मार्गदर्शन करता है ताकि आप एक स्वस्थ शरीर प्राप्त कर सकें।',
    nobiRole: 'आपका AI ध्यान प्रशिक्षक',
    nobiDesc: 'नोबी आपका AI ध्यान कोच है, जो आपको शांत सांस, माइंडफुलनेस और तनाव राहत में महारत हासिल करने में मदद करता है।',
    startTraining: 'प्रशिक्षण शुरू करें',
    backToFeatures: 'फीचर्स पर वापस',

    // Yoga Program - Complete translations
    yogaSession: 'उन्नी के साथ योग सत्र',
    yogaDesc: 'साथ-साथ करें और वास्तविक समय में आसन सुधार प्राप्त करें',
    backToTeachers: 'शिक्षकों पर वापस',
    yogaWithUnni: 'उन्नी के साथ योग',
    unnisFeedback: 'उन्नी की प्रतिक्रिया',
    liveFeedback: 'लाइव फीडबैक',
    accuracy: 'सटीकता',
    startCamera: 'कैमरा चालू करें',
    stopCamera: 'कैमरा बंद करें',
    liveFeed: 'लाइव फीड',
    cameraActive: '🎥 कैमरा सक्रिय! AI आसन पहचान शुरू हो रहा है...',
    aiWatching: '🤖 AI देख रहा है! एक आसन करें!',
    positionYourself: 'खुद को कैमरे के सामने स्थितिगत करें',
    cameraOff: 'कैमरा बंद है',
    enableCamera: 'आसन पहचान शुरू करने के लिए कैमरा चालू करें',
    loadingCamera: 'कैमरा लोड हो रहा है...',
    cameraPermissionDenied: 'कैमरा अनुमति अस्वीकृत। कृपया कैमरा एक्सेस की अनुमति दें और फिर कोशिश करें।',
    noCameraFound: 'कोई कैमरा नहीं मिला। कृपया एक कैमरा कनेक्ट करें और फिर कोशिश करें।',
    cameraNotSupported: 'इस ब्राउज़र में कैमरा समर्थित नहीं है।',
    cameraError: 'कैमरा एक्सेस करने में असमर्थ।',
    cameraStopped: 'कैमरा बंद',
    
    // Yoga Poses
    mountainPose: 'पर्वतासन (ताड़ासन)',
    mountainPoseInstruction: 'पैरों को कूल्हे की चौड़ाई के बराबर रखकर सीधे खड़े हों, हाथ साइड में',
    mountainPosePoints: ['सीधी रीढ़', 'आराम से कंधे', 'समान वजन वितरण'],
    
    downwardDog: 'अधो मुख श्वानासन',
    downwardDogInstruction: 'अपने शरीर के साथ एक उल्टा V आकार बनाएं',
    downwardDogPoints: ['सीधी बांहें', 'लंबी रीढ़', 'एड़ियां फर्श की ओर पहुंचते हुए'],
    
    warriorOne: 'वीरभद्रासन I',
    warriorOneInstruction: 'एक पैर पीछे करें, आगे का घुटना मोड़ें, हाथ ऊपर',
    warriorOnePoints: ['आगे का घुटना टखने के ऊपर', 'पिछली टांग सीधी', 'हाथ ऊपर की ओर पहुंचते हुए'],
    
    treePose: 'वृक्षासन',
    treePoseInstruction: 'एक पैर पर संतुलन, दूसरा पैर भीतरी जांघ पर',
    treePosePoints: ['स्थिर संतुलन', 'पैर की स्थिति', 'हाथ हृदय केंद्र में'],
    
    duration: 'अवधि',
    instruction: 'निर्देश',
    keyPoints: 'मुख्य बिंदु',

    // SweatShare - Complete translations
    sweatshareTitle: 'स्वेटशेयर',
    demoPreview: 'डेमो पूर्वावलोकन — यह लाइव सोशल फीड नहीं है',
    likes: 'लाइक्स',
    comments: 'टिप्पणियां',
    posts: 'पोस्ट्स',
    followers: 'फॉलोअर्स',
    following: 'फॉलो कर रहे हैं',
    follow: 'फॉलो करें',
    editProfile: 'प्रोफाइल संपादित करें',
    share: 'शेयर करें',
    save: 'सेव करें',
    like: 'लाइक',
    comment: 'कमेंट',
    timeAgo: 'पहले',
    hoursAgo: 'घंटे पहले',
    minutesAgo: 'मिनट पहले',
    justNow: 'अभी अभी',

    // Auth - Complete translations
    welcomeBack: 'अपनी फिटनेस यात्रा में वापस स्वागत है',
    startTransformation: 'अपना कल्याण परिवर्तन शुरू करें',
    fullName: 'पूरा नाम',
    emailAddress: 'ईमेल पता',
    password: 'पासवर्ड',
    confirmPassword: 'पासवर्ड की पुष्टि करें',
    forgotPassword: 'अपना पासवर्ड भूल गए?',
    dontHaveAccount: 'खाता नहीं है?',
    alreadyHaveAccount: 'पहले से खाता है?',
    signingIn: 'साइन इन हो रहा है...',
    createAccount: 'खाता बनाएं',
    demoAccount: 'डेमो: जारी रखने के लिए कोई भी ईमेल और पासवर्ड उपयोग करें',
    enterFullName: 'अपना पूरा नाम दर्ज करें',
    enterEmail: 'अपना ईमेल दर्ज करें',
    enterPassword: 'अपना पासवर्ड दर्ज करें',
    confirmYourPassword: 'अपना पासवर्ड कन्फर्म करें',
    nameRequired: 'नाम आवश्यक है',
    emailRequired: 'ईमेल आवश्यक है',
    emailInvalid: 'ईमेल अमान्य है',
    passwordRequired: 'पासवर्ड आवश्यक है',
    passwordTooShort: 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए',
    passwordsDontMatch: 'पासवर्ड मेल नहीं खाते',
    authenticationFailed: 'प्रमाणीकरण विफल। कृपया पुनः प्रयास करें।',

    // Chatbot - Complete translations
    chatbotTitle: 'सेहतसार्थी असिस्टेंट',
    chatbotGreeting: 'नमस्ते! मैं आपका सेहतसार्थी सहायक हूं! 🤖 मैं आज आपको हमारे प्लेटफॉर्म में नेविगेट करने में कैसे मदद कर सकता हूं?',
    quickActions: 'त्वरित क्रियाएं:',
    startYoga: 'योग शुरू करें',
    aiTeachers: 'AI शिक्षक',
    sweatshareText: 'स्वेटशेयर',
    featuresText: 'फीचर्स',
    askAnything: 'सेहतसार्थी के बारे में मुझसे कुछ भी पूछें...',
    typeMessage: 'संदेश टाइप करें...',
    send: 'भेजें',
    typing: 'टाइप कर रहा है...',
    
    // Chatbot responses
    yogaResponse: 'बढ़िया! मैं आपको हमारे AI योग प्रशिक्षक उन्नी के पास ले चलूंगा। वह आपके आसनों को वास्तविक समय में सही करेगी! 🧘‍♀️',
    teachersResponse: 'आइए आपसे हमारे अद्भुत AI शिक्षकों से मिलवाते हैं - उन्नी (योग) और नोबी (ध्यान)। वे आपकी कल्याण यात्रा का मार्गदर्शन करने के लिए तैयार हैं! 👨‍🏫',
    sweatshareResponse: 'स्वेटशेयर खोल रहा है - आपका फिटनेस सोशल हब! अपनी प्रगति साझा करें और फिटनेस समुदाय से जुड़ें। 📱✨',
    featuresResponse: 'आइए सेहतसार्थी के सभी शानदार फीचर्स को एक्सप्लोर करते हैं! AI शिक्षकों से लेकर स्मार्ट वर्कआउट तक। 🚀',
    helpResponse: 'मैं यहां आपकी मदद करने के लिए हूं! सेहतसार्थी के बारे में कुछ भी पूछें - योग, ध्यान, फिटनेस ट्रैकिंग, या हमारे AI फीचर्स। 💪',
    defaultResponse: 'यह एक बहुत अच्छा सवाल है! मैं आपकी मदद के लिए यहां हूं। क्या आप योग शुरू करना चाहते हैं, हमारे AI शिक्षकों से मिलना चाहते हैं, या स्वेटशेयर कम्युनिटी को एक्सप्लोर करना चाहते हैं? 😊',

    // Error messages
    error: 'त्रुटि',
    success: 'सफलता',
    warning: 'चेतावनी',
    info: 'जानकारी',
    tryAgain: 'फिर से कोशिश करें',
    somethingWentWrong: 'कुछ गलत हुआ',
    pleaseWait: 'कृपया प्रतीक्षा करें',
    
    // UI Elements
    menu: 'मेन्यू',
    search: 'खोजें',
    settings: 'सेटिंग्स',
    help: 'मदद',
    about: 'के बारे में',
    contact: 'संपर्क',
    privacy: 'गोपनीयता',
    terms: 'नियम',
    
    // Time and dates
    today: 'आज',
    yesterday: 'कल',
    thisWeek: 'इस सप्ताह',
    thisMonth: 'इस महीने',
    seconds: 'सेकंड',
    minutes: 'मिनट',
    hours: 'घंटे',
    days: 'दिन',
    weeks: 'सप्ताह',
    months: 'महीने',
    years: 'साल'
  },
  es: {
    // Navigation & Common
    home: 'Inicio',
    features: 'Características',
    teachers: 'Profesores',
    community: 'Comunidad',
    sweatshare: 'SweatShare',
    profile: 'Perfil',
    logout: 'Cerrar Sesión',
    login: 'Iniciar Sesión',
    signup: 'Registrarse',
    back: 'Atrás',
    edit: 'Editar',
    save: 'Guardar',
    cancel: 'Cancelar',

    // Homepage
    heroTitle: 'Entrena Tu Cuerpo, Calma Tu Mente, Eleva Tu Vida',
    heroButton: 'Explorar Viaje',
    loading: 'Cargando SehatSarthi...',

    // Features
    aiTeachersTitle: 'Conoce a Tus Profesores de IA',
    aiTeachersDesc: 'Descubre tus mentores personales de fitness con IA, incluyendo un Corrector de Yoga que perfecciona tus posturas en tiempo real y un Gurú de Meditación que guía tu respiración.',
    
    trainSmarterTitle: 'Entrena Inteligentemente, No Más Difícil',
    trainSmarterDesc: 'Cuéntanos tus objetivos, y construiremos un plan de entrenamiento con los ejercicios y repeticiones correctas. Nuestra IA rastrea tu postura en tiempo real.',
    
    smartGuidesTitle: 'Guías de Fitness Inteligentes',
    smartGuidesDesc: 'Planificación inteligente de entrenamientos y nutrición impulsada por IA. Obtén rutinas de entrenamiento personalizadas basadas en tu nivel de fitness.',
    
    healthEssentialsTitle: 'Esenciales de Salud',
    healthEssentialsDesc: 'Herramientas esenciales de seguimiento de salud incluyendo calculadora de IMC y estimación de quema de calorías impulsada por IA.',
    
    dailyJournalTitle: 'Diario Diario',
    dailyJournalDesc: 'Tu diario personal de bienestar para rastrear entrenamientos, comidas, emociones y reflexiones mindful.',

    exploreFeatures: 'Explorar Características',
    comingSoon: '¡próximamente! 🚀',

    // Teachers
    meetTeachers: 'Conoce a Tus Profesores de IA',
    unniRole: 'Tu Instructor de Yoga con IA',
    unniDesc: 'Unni es tu mentor personal de yoga con IA, guiándote a través de posturas correctas, equilibrio y alineación respiratoria para un cuerpo más saludable.',
    nobiRole: 'Tu Instructor de Meditación con IA',
    nobiDesc: 'Nobi es tu entrenador de meditación con IA, ayudándote a dominar la respiración calmada, mindfulness y alivio del estrés.',
    startTraining: 'Comenzar Entrenamiento con',

    // Yoga Program
    yogaSession: 'Sesión de Yoga con Unni',
    yogaDesc: 'Sigue junto y obtén correcciones de postura en tiempo real',
    unnisFeedback: 'Comentarios de Unni',
    liveFeedback: 'Comentarios en Vivo',
    accuracy: 'Precisión',
    startCamera: 'Iniciar Cámara',
    stopCamera: 'Detener Cámara',

    // SweatShare
    sweatshareTitle: 'SweatShare',
    demoPreview: 'Vista previa de demo — no es un feed social en vivo',
    likes: 'me gusta',
    comments: 'comentarios',
    posts: 'Publicaciones',
    followers: 'Seguidores',
    following: 'Siguiendo',
    follow: 'Seguir',
    editProfile: 'Editar Perfil',

    // Auth
    welcomeBack: 'Bienvenido de vuelta a tu viaje de fitness',
    startTransformation: 'Comienza tu transformación de bienestar',
    fullName: 'Nombre Completo',
    emailAddress: 'Dirección de Email',
    password: 'Contraseña',
    confirmPassword: 'Confirmar Contraseña',
    forgotPassword: '¿Olvidaste tu contraseña?',
    dontHaveAccount: '¿No tienes una cuenta?',
    alreadyHaveAccount: '¿Ya tienes una cuenta?',
    signingIn: 'Iniciando sesión...',
    createAccount: 'Crear Cuenta',
    demoAccount: 'Demo: Usa cualquier email y contraseña para continuar',

    // Chatbot
    chatbotGreeting: '¡Hola! ¡Soy tu asistente de SehatSarthi! 🤖 ¿Cómo puedo ayudarte a navegar nuestra plataforma hoy?',
    quickActions: 'Acciones rápidas:',
    startYoga: 'Comenzar Yoga',
    askAnything: 'Pregúntame cualquier cosa sobre SehatSarthi...'
  },
  ta: {
    // Tamil
    home: 'முகப்பு',
    features: 'அம்சங்கள்',
    teachers: 'ஆசிரியர்கள்',
    community: 'சமூகம்',
    sweatshare: 'ஸ்வெட்ஷேர்',
    profile: 'சுயவிவரம்',
    logout: 'வெளியேறு',
    login: 'உள்நுழை',
    signup: 'பதிவு செய்',
    back: 'பின்',
    
    heroTitle: 'உங்கள் உடலை பயிற்றுவி, மனதை அமைதிப்படுத்து, வாழ்க்கையை உயர்த்து',
    heroButton: 'பயணத்தை ஆராய்',
    loading: 'சேஹத்சார்த்தி ஏற்றுகிறது...',
    
    aiTeachersTitle: 'உங்கள் AI ஆசிரியர்களை சந்திக்கவும்',
    exploreFeatures: 'அம்சங்களை ஆராய்',
    comingSoon: 'விரைவில் வருகிறது! 🚀',
    
    unniRole: 'உங்கள் AI யோகா பயிற்சியாளர்',
    nobiRole: 'உங்கள் AI தியான பயிற்சியாளர்',
    startTraining: 'பயிற்சி தொடங்கு',
    
    sweatshareTitle: 'ஸ்வெட்ஷேர்',
    likes: 'விருப்பங்கள்',
    comments: 'கருத்துகள்'
  },
  te: {
    // Telugu
    home: 'హోమ్',
    features: 'ఫీచర్లు',
    teachers: 'ఉపాధ్యాయులు',
    community: 'కమ్యూనిటీ',
    sweatshare: 'స్వెట్‌షేర్',
    profile: 'ప్రొఫైల్',
    logout: 'లాగ్ అవుట్',
    login: 'లాగిన్',
    signup: 'సైన్ అప్',
    back: 'వెనుక',
    
    heroTitle: 'మీ శరీరాన్ని శిక్షించండి, మనస్సును శాంతపరచండి, జీవితాన్ని మెరుగుపరచండి',
    heroButton: 'ప్రయాణాన్ని అన్వేషించండి',
    loading: 'సేహత్‌సార్థి లోడ్ అవుతోంది...',
    
    aiTeachersTitle: 'మీ AI ఉపాధ్యాయులను కలవండి',
    exploreFeatures: 'ఫీచర్లను అన్వేషించండి',
    comingSoon: 'త్వరలో వస్తోంది! 🚀',
    
    unniRole: 'మీ AI యోగా శిక్షకుడు',
    nobiRole: 'మీ AI ధ్యాన శిక్షకుడు',
    startTraining: 'శిక్షణ ప్రారంభించండి',
    
    sweatshareTitle: 'స్వెట్‌షేర్',
    likes: 'లైక్‌లు',
    comments: 'వ్యాఖ్యలు'
  },
  bn: {
    // Bengali
    home: 'হোম',
    features: 'বৈশিষ্ট্য',
    teachers: 'শিক্ষক',
    community: 'কমিউনিটি',
    sweatshare: 'সোয়েটশেয়ার',
    profile: 'প্রোফাইল',
    logout: 'লগআউট',
    login: 'লগইন',
    signup: 'সাইন আপ',
    back: 'ফিরে',
    
    heroTitle: 'আপনার শরীরকে প্রশিক্ষণ দিন, মনকে শান্ত করুন, জীবনকে উন্নত করুন',
    heroButton: 'যাত্রা অন্বেষণ করুন',
    loading: 'সেহতসার্থি লোড হচ্ছে...',
    
    aiTeachersTitle: 'আপনার AI শিক্ষকদের সাথে পরিচিত হন',
    exploreFeatures: 'বৈশিষ্ট্য অন্বেষণ করুন',
    comingSoon: 'শীঘ্রই আসছে! 🚀',
    
    unniRole: 'আপনার AI যোগ প্রশিক্ষক',
    nobiRole: 'আপনার AI ধ্যান প্রশিক্ষক',
    startTraining: 'প্রশিক্ষণ শুরু করুন',
    
    sweatshareTitle: 'সোয়েটশেয়ার',
    likes: 'লাইক',
    comments: 'মন্তব্য'
  },
  mr: {
    // Marathi
    home: 'होम',
    features: 'वैशिष्ट्ये',
    teachers: 'शिक्षक',
    community: 'समुदाय',
    sweatshare: 'स्वेटशेअर',
    profile: 'प्रोफाइल',
    logout: 'लॉगआउट',
    login: 'लॉगिन',
    signup: 'साइन अप',
    back: 'मागे',
    
    heroTitle: 'तुमच्या शरीराला प्रशिक्षण द्या, मन शांत करा, जीवन उन्नत करा',
    heroButton: 'प्रवास एक्सप्लोर करा',
    loading: 'सेहतसार्थी लोड होत आहे...',
    
    aiTeachersTitle: 'तुमच्या AI शिक्षकांना भेटा',
    exploreFeatures: 'वैशिष्ट्ये एक्सप्लोर करा',
    comingSoon: 'लवकरच येत आहे! 🚀',
    
    unniRole: 'तुमचा AI योगा प्रशिक्षक',
    nobiRole: 'तुमचा AI ध्यान प्रशिक्षक',
    startTraining: 'प्रशिक्षण सुरू करा',
    
    sweatshareTitle: 'स्वेटशेअर',
    likes: 'लाइक्स',
    comments: 'टिप्पण्या'
  },
  gu: {
    // Gujarati
    home: 'હોમ',
    features: 'લક્ષણો',
    teachers: 'શિક્ષકો',
    community: 'સમુદાય',
    sweatshare: 'સ્વેટશેર',
    profile: 'પ્રોફાઇલ',
    logout: 'લૉગઆઉટ',
    login: 'લૉગિન',
    signup: 'સાઇન અપ',
    back: 'પાછળ',
    
    heroTitle: 'તમારા શરીરને તાલીમ આપો, મનને શાંત કરો, જીવનને ઉન્નત કરો',
    heroButton: 'પ્રવાસ અન્વેષણ કરો',
    loading: 'સેહતસાર્થી લોડ થઈ રહ્યું છે...',
    
    aiTeachersTitle: 'તમારા AI શિક્ષકોને મળો',
    exploreFeatures: 'લક્ષણો અન્વેષણ કરો',
    comingSoon: 'જલ્દી આવી રહ્યું છે! 🚀',
    
    unniRole: 'તમારા AI યોગા પ્રશિક્ષક',
    nobiRole: 'તમારા AI ધ્યાન પ્રશિક્ષક',
    startTraining: 'તાલીમ શરૂ કરો',
    
    sweatshareTitle: 'સ્વેટશેર',
    likes: 'લાઇક્સ',
    comments: 'ટિપ્પણીઓ'
  },
  kn: {
    // Kannada
    home: 'ಹೋಮ್',
    features: 'ವೈಶಿಷ್ಟ್ಯಗಳು',
    teachers: 'ಶಿಕ್ಷಕರು',
    community: 'ಸಮುದಾಯ',
    sweatshare: 'ಸ್ವೆಟ್‌ಶೇರ್',
    profile: 'ಪ್ರೊಫೈಲ್',
    logout: 'ಲಾಗ್‌ಔಟ್',
    login: 'ಲಾಗಿನ್',
    signup: 'ಸೈನ್ ಅಪ್',
    back: 'ಹಿಂದೆ',
    
    heroTitle: 'ನಿಮ್ಮ ದೇಹವನ್ನು ತರಬೇತಿ ಮಾಡಿ, ಮನಸ್ಸನ್ನು ಶಾಂತಗೊಳಿಸಿ, ಜೀವನವನ್ನು ಉನ್ನತಗೊಳಿಸಿ',
    heroButton: 'ಪ್ರಯಾಣವನ್ನು ಅನ್ವೇಷಿಸಿ',
    loading: 'ಸೇಹತ್‌ಸಾರ್ಥಿ ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    
    aiTeachersTitle: 'ನಿಮ್ಮ AI ಶಿಕ್ಷಕರನ್ನು ಭೇಟಿಯಾಗಿ',
    exploreFeatures: 'ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಅನ್ವೇಷಿಸಿ',
    comingSoon: 'ಶೀಘ್ರದಲ್ಲೇ ಬರುತ್ತಿದೆ! 🚀',
    
    unniRole: 'ನಿಮ್ಮ AI ಯೋಗ ತರಬೇತುದಾರ',
    nobiRole: 'ನಿಮ್ಮ AI ಧ್ಯಾನ ತರಬೇತುದಾರ',
    startTraining: 'ತರಬೇತಿ ಪ್ರಾರಂಭಿಸಿ',
    
    sweatshareTitle: 'ಸ್ವೆಟ್‌ಶೇರ್',
    likes: 'ಲೈಕ್‌ಗಳು',
    comments: 'ಕಾಮೆಂಟ್‌ಗಳು'
  },
  ml: {
    // Malayalam
    home: 'ഹോം',
    features: 'ഫീച്ചറുകൾ',
    teachers: 'അധ്യാപകർ',
    community: 'കമ്മ്യൂണിറ്റി',
    sweatshare: 'സ്വെറ്റ്‌ഷെയർ',
    profile: 'പ്രൊഫൈൽ',
    logout: 'ലോഗൌട്ട്',
    login: 'ലോഗിൻ',
    signup: 'സൈൻ അപ്പ്',
    back: 'തിരികെ',
    
    heroTitle: 'നിങ്ങളുടെ ശരീരത്തെ പരിശീലിപ്പിക്കുക, മനസ്സിനെ ശാന്തമാക്കുക, ജീവിതം ഉയർത്തുക',
    heroButton: 'യാത്ര പര്യവേക്ഷണം ചെയ്യുക',
    loading: 'സേഹത്‌സാർത്ഥി ലോഡ് ചെയ്യുന്നു...',
    
    aiTeachersTitle: 'നിങ്ങളുടെ AI അധ്യാപകരെ കാണുക',
    exploreFeatures: 'ഫീച്ചറുകൾ പര്യവേക്ഷണം ചെയ്യുക',
    comingSoon: 'ഉടൻ വരുന്നു! 🚀',
    
    unniRole: 'നിങ്ങളുടെ AI യോഗ പരിശീലകൻ',
    nobiRole: 'നിങ്ങളുടെ AI ധ്യാന പരിശീലകൻ',
    startTraining: 'പരിശീലനം ആരംഭിക്കുക',
    
    sweatshareTitle: 'സ്വെറ്റ്‌ഷെയർ',
    likes: 'ലൈക്കുകൾ',
    comments: 'കമന്റുകൾ'
  },
  pa: {
    // Punjabi
    home: 'ਘਰ',
    features: 'ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ',
    teachers: 'ਅਧਿਆਪਕ',
    community: 'ਕਮਿਉਨਿਟੀ',
    sweatshare: 'ਸਵੇਟਸ਼ੇਅਰ',
    profile: 'ਪ੍ਰੋਫਾਈਲ',
    logout: 'ਲਾਗਆਊਟ',
    login: 'ਲਾਗਇਨ',
    signup: 'ਸਾਈਨ ਅਪ',
    back: 'ਵਾਪਸ',
    
    heroTitle: 'ਆਪਣੇ ਸਰੀਰ ਨੂੰ ਸਿਖਲਾਈ ਦਿਓ, ਮਨ ਨੂੰ ਸ਼ਾਂਤ ਕਰੋ, ਜੀਵਨ ਨੂੰ ਉੱਚਾ ਚੁੱਕੋ',
    heroButton: 'ਯਾਤਰਾ ਦੀ ਖੋਜ ਕਰੋ',
    loading: 'ਸਹਤ ਸਾਰਥੀ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...',
    
    aiTeachersTitle: 'ਆਪਣੇ AI ਅਧਿਆਪਕਾਂ ਨੂੰ ਮਿਲੋ',
    exploreFeatures: 'ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਦੀ ਖੋਜ ਕਰੋ',
    comingSoon: 'ਜਲਦੀ ਆ ਰਿਹਾ ਹੈ! 🚀',
    
    unniRole: 'ਤੁਹਾਡਾ AI ਯੋਗਾ ਪ੍ਰਸਿਖਕ',
    nobiRole: 'ਤੁਹਾਡਾ AI ਮੈਡੀਟੇਸ਼ਨ ਪ੍ਰਸਿਖਕ',
    startTraining: 'ਸਿਖਲਾਈ ਸ਼ੁਰੂ ਕਰੋ',
    
    sweatshareTitle: 'ਸਵੇਟਸ਼ੇਅਰ',
    likes: 'ਪਸੰਦਾਂ',
    comments: 'ਟਿੱਪਣੀਆਂ'
  }
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en')

  useEffect(() => {
    const savedLanguage = localStorage.getItem('sehatSarthi_language')
    if (savedLanguage && translations[savedLanguage]) {
      setLanguage(savedLanguage)
    }
  }, [])

  const changeLanguage = (newLanguage) => {
    if (translations[newLanguage]) {
      setLanguage(newLanguage)
      localStorage.setItem('sehatSarthi_language', newLanguage)
    }
  }

  const t = (key) => {
    return translations[language][key] || translations.en[key] || key
  }

  const value = {
    language,
    changeLanguage,
    t,
    availableLanguages: [
      { code: 'en', name: 'English', flag: '🇺🇸' },
      { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
      { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
      { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
      { code: 'bn', name: 'বাংলা', flag: '🇮🇳' },
      { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
      { code: 'gu', name: 'ગુજરાતી', flag: '🇮🇳' },
      { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' },
      { code: 'ml', name: 'മലയാളം', flag: '🇮🇳' },
      { code: 'pa', name: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
      { code: 'es', name: 'Español', flag: '🇪🇸' }
    ]
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
