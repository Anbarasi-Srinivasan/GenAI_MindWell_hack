"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  BookOpen, 
  Users, 
  Phone, 
  Heart, 
  Brain, 
  Lightbulb, 
  Target, 
  Shield,
  PlayCircle,
  Download,
  ExternalLink,
  Clock,
  Star,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Save,
  ChevronRight,
  Zap,
  Calendar,
  Award,
  User
} from "lucide-react";
import { useState, useEffect, useRef, useMemo } from "react";

interface Resource {
  id: string;
  title: string;
  description: string;
  category: "article" | "video" | "tool" | "helpline" | "guide";
  duration?: string;
  rating?: number;
  icon: React.ComponentType<{ className?: string }>;
  content?: string;
  isExternal?: boolean;
  externalUrl?: string;
}

const ResourcesSection = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [meditationTime, setMeditationTime] = useState(300); // 5 minutes default
  const [timeLeft, setTimeLeft] = useState(meditationTime);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [journalEntry, setJournalEntry] = useState("");
  const [journalHistory, setJournalHistory] = useState<Array<{date: string, entry: string, mood: string}>>([]);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [totalDays, setTotalDays] = useState(0);
  const [moodScore, setMoodScore] = useState<number | null>(null);
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [breathingTimer, setBreathingTimer] = useState(4);
  const [isBreathingActive, setIsBreathingActive] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [appointmentModal, setAppointmentModal] = useState<string | null>(null);
  const [userPhone, setUserPhone] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [appointmentStep, setAppointmentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Generate deterministic background elements to prevent hydration errors
  const backgroundElements = useMemo(() => {
    return Array.from({ length: 15 }, (_, i) => {
      const seed = i * 0.61803; // Golden ratio for good distribution
      return {
        id: i,
        left: ((Math.sin(seed * 2) + 1) * 50),
        top: ((Math.cos(seed * 3) + 1) * 50),
        xRange: Math.sin(seed * 4) * 50,
        yRange: Math.cos(seed * 5) * 50,
        duration: Math.abs(Math.sin(seed * 6)) * 10 + 15,
        delay: Math.abs(Math.cos(seed * 7)) * 2
      };
    });
  }, []);
  
  // Load streak data on component mount
  useEffect(() => {
    const savedStreak = localStorage.getItem('mindwell-streak');
    const savedTotal = localStorage.getItem('mindwell-total-days');
    const savedJournal = localStorage.getItem('mindwell-journal');
    const lastActivity = localStorage.getItem('mindwell-last-activity');
    const lastVisit = localStorage.getItem('mindwell-last-visit');
    const today = new Date().toDateString();
    
    if (savedStreak) setCurrentStreak(parseInt(savedStreak));
    if (savedTotal) setTotalDays(parseInt(savedTotal));
    if (savedJournal) setJournalHistory(JSON.parse(savedJournal));
    
    // Only update visit streak if this is the first visit today
    if (lastVisit !== today) {
      localStorage.setItem('mindwell-last-visit', today);
      
      // Don't auto-increment streak on visit - only on activities
      // Just track that they visited today
    }
  }, []);

  // Meditation Timer Effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Timer finished - play calm music and update streak
      setIsTimerRunning(false);
      if (audioRef.current) {
        audioRef.current.play();
      }
      // Update streak for completing meditation
      updateStreakForActivity();
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft]);

  // Breathing Exercise Timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isBreathingActive) {
      interval = setInterval(() => {
        setBreathingTimer(prev => {
          if (prev <= 1) {
            if (breathingPhase === 'inhale') {
              setBreathingPhase('hold');
              return 7;
            } else if (breathingPhase === 'hold') {
              setBreathingPhase('exhale');
              return 8;
            } else {
              setBreathingPhase('inhale');
              return 4;
            }
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isBreathingActive, breathingPhase]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const resetTimer = () => {
    setTimeLeft(meditationTime);
    setIsTimerRunning(false);
  };

  // Function to update streak for wellness activities
  const updateStreakForActivity = () => {
    const today = new Date().toDateString();
    const lastActivity = localStorage.getItem('mindwell-last-activity');
    const savedStreak = localStorage.getItem('mindwell-streak');
    const savedTotal = localStorage.getItem('mindwell-total-days');
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    
    // Only increment streak once per day when doing wellness activities
    if (lastActivity !== today) {
      const currentStreakValue = parseInt(savedStreak || '0');
      const currentTotalValue = parseInt(savedTotal || '0');
      
      // Check if streak should continue or reset
      let newStreak;
      if (lastActivity === yesterday) {
        // Consecutive day - increment streak
        newStreak = currentStreakValue + 1;
      } else if (lastActivity === null || lastActivity === undefined) {
        // First time or no previous activity - start streak
        newStreak = 1;
      } else {
        // Gap in activity - reset streak but start new one
        newStreak = 1;
      }
      
      const newTotal = currentTotalValue + 1;
      
      // Update state with animation
      setCurrentStreak(newStreak);
      setTotalDays(newTotal);
      
      // Save to localStorage
      localStorage.setItem('mindwell-streak', newStreak.toString());
      localStorage.setItem('mindwell-total-days', newTotal.toString());
      localStorage.setItem('mindwell-last-activity', today);
      
      return true; // Activity counted
    }
    
    return false; // Already did activity today
  };

  const saveJournalEntry = () => {
    if (journalEntry.trim()) {
      const newEntry = {
        date: new Date().toLocaleDateString(),
        entry: journalEntry,
        mood: moodScore ? getMoodLabel(moodScore) : 'Neutral'
      };
      const updated = [...journalHistory, newEntry];
      setJournalHistory(updated);
      localStorage.setItem('mindwell-journal', JSON.stringify(updated));
      setJournalEntry("");
      
      // Update streak for wellness activity (journal entry)
      updateStreakForActivity();
    }
  };

  // Appointment booking functions
  const handleAppointmentSubmit = async () => {
    if (!userPhone || !selectedDate || !selectedTime) return;
    
    setIsSubmitting(true);
    
    try {
      // Format the message (under 300 characters)
      const counselorName = appointmentModal === 'anbarasi' ? 'Anbarasi S' : 'Chandra Prasad S';
      const message = `Hi ${counselorName}! 💚

Appointment Request:
From: +91 ${userPhone}
Date: ${selectedDate}
Time: ${selectedTime}

I'd like to book a mental wellness session. When works best?

Thanks!
- MindWell Platform`;
      
      // Create WhatsApp URL
      const whatsappUrl = appointmentModal === 'anbarasi' 
        ? `https://wa.me/919962755901?text=${encodeURIComponent(message)}`
        : `https://wa.me/919790588408?text=${encodeURIComponent(message)}`;
      
      // Open WhatsApp
      window.open(whatsappUrl, '_blank');
      
      // Reset form after successful submission
      setTimeout(() => {
        setAppointmentModal(null);
        setUserPhone("");
        setSelectedDate("");
        setSelectedTime("");
        setAppointmentStep(1);
        setIsSubmitting(false);
        
        // Update streak for booking appointment
        updateStreakForActivity();
      }, 1000);
      
    } catch (error) {
      console.error('Error sending appointment request:', error);
      setIsSubmitting(false);
    }
  };

  const resetAppointmentForm = () => {
    setUserPhone("");
    setSelectedDate("");
    setSelectedTime("");
    setAppointmentStep(1);
    setIsSubmitting(false);
  };

  // Generate available dates (next 14 days, excluding weekends)
  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    let count = 0;
    let dayOffset = 1;
    
    while (count < 14) {
      const date = new Date(today);
      date.setDate(today.getDate() + dayOffset);
      
      // Skip weekends (Saturday = 6, Sunday = 0)
      if (date.getDay() !== 0 && date.getDay() !== 6) {
        dates.push({
          value: date.toISOString().split('T')[0],
          label: date.toLocaleDateString('en-US', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric' 
          })
        });
        count++;
      }
      dayOffset++;
    }
    
    return dates;
  };

  const availableTimes = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const getMoodLabel = (score: number) => {
    if (score <= 2) return 'Struggling';
    if (score <= 4) return 'Low';
    if (score <= 6) return 'Okay';
    if (score <= 8) return 'Good';
    return 'Excellent';
  };

  const getMoodColor = (score: number) => {
    if (score <= 2) return 'text-red-400';
    if (score <= 4) return 'text-orange-400';
    if (score <= 6) return 'text-yellow-400';
    if (score <= 8) return 'text-green-400';
    return 'text-emerald-400';
  };

  const resources: Resource[] = [
    {
      id: "1",
      title: "Understanding Anxiety in Academic Settings",
      description: "Learn about common triggers and coping strategies for academic anxiety.",
      category: "article",
      duration: "5 min read",
      rating: 4.8,
      icon: Brain,
      content: "Academic anxiety is incredibly common among Indian students. This guide covers breathing techniques, time management, and how to communicate with family about academic pressure."
    },
    {
      id: "2",
      title: "Breathing Exercise for Instant Calm",
      description: "A simple 4-7-8 breathing technique to reduce stress and anxiety instantly.",
      category: "tool",
      duration: "3 min",
      rating: 4.9,
      icon: Heart,
      content: "Practice the 4-7-8 breathing technique: Breathe in for 4 counts, hold for 7, exhale for 8. Repeat 3-4 times for instant calm."
    },
    {
      id: "3",
      title: "Breaking the Stigma: Mental Health in India",
      description: "Educational video about mental health awareness and cultural sensitivity.",
      category: "video",
      duration: "12 min",
      rating: 4.7,
      icon: PlayCircle,
      isExternal: true,
      externalUrl: "https://www.youtube.com/watch?v=8It6NjnZUis"
    },
    {
      id: "4",
      title: "KIRAN Mental Health Helpline",
      description: "24/7 toll-free mental health support helpline by Government of India.",
      category: "helpline",
      icon: Phone,
      content: "Call: 1800-599-0019 (Available 24/7, multilingual support)"
    },
    {
      id: "5",
      title: "Daily Mood Tracker",
      description: "Track your emotions and identify patterns in your mental wellness journey.",
      category: "tool",
      duration: "2 min daily",
      rating: 4.6,
      icon: Target,
      content: "Use this simple mood tracker to understand your emotional patterns and triggers."
    },
    {
      id: "6",
      title: "Supporting a Friend in Crisis",
      description: "Learn how to recognize signs and provide support to friends facing mental health challenges.",
      category: "guide",
      duration: "8 min read",
      rating: 4.8,
      icon: Users,
      content: "Recognizing warning signs and knowing how to approach a friend who might be struggling is crucial for creating a supportive community."
    },
    {
      id: "7",
      title: "Mindfulness for Students",
      description: "Introduction to mindfulness practices specifically designed for busy students.",
      category: "article",
      duration: "6 min read",
      rating: 4.5,
      icon: Lightbulb,
      content: "Simple mindfulness techniques that can be practiced between classes or during study breaks."
    },
    {
      id: "8",
      title: "Vandrevala Foundation Helpline",
      description: "Free counseling support for mental health, specifically for crisis intervention.",
      category: "helpline",
      icon: Shield,
      content: "Call: 9999 666 555 (24x7 free counseling support)"
    },
    {
      id: "9",
      title: "Mental Health and Cultural Sensitivity in India",
      description: "Understanding how culture impacts mental health discussions in Indian families.",
      category: "video",
      duration: "15 min",
      rating: 4.6,
      icon: PlayCircle,
      isExternal: true,
      externalUrl: "https://www.youtube.com/watch?v=pVQFBR8o_qY"
    },
    {
      id: "10",
      title: "Student Mental Health: Breaking Stigma",
      description: "Educational video addressing mental health stigma among Indian students.",
      category: "video",
      duration: "18 min",
      rating: 4.7,
      icon: PlayCircle,
      isExternal: true,
      externalUrl: "https://www.youtube.com/watch?v=YQKMcEuVaJc"
    },
    {
      id: "11",
      title: "Dealing with Academic Pressure: A Guide for Indian Youth",
      description: "Practical strategies for managing academic stress and family expectations.",
      category: "article",
      duration: "10 min read",
      rating: 4.8,
      icon: BookOpen,
      isExternal: true,
      externalUrl: "https://www.livemint.com/education/news/dealing-with-academic-pressure-a-comprehensive-guide-for-students-11647859200000.html"
    },
    {
      id: "12",
      title: "Youth Mental Health Awareness Workshop",
      description: "Comprehensive workshop on recognizing mental health signs and getting help.",
      category: "video",
      duration: "25 min",
      rating: 4.9,
      icon: PlayCircle,
      isExternal: true,
      externalUrl: "https://www.youtube.com/watch?v=nCrjevx3-Js"
    }
  ];

  const categories = [
    { id: "all", name: "All Resources", icon: BookOpen },
    { id: "article", name: "Articles", icon: BookOpen },
    { id: "video", name: "Videos", icon: PlayCircle },
    { id: "tool", name: "Tools", icon: Target },
    { id: "helpline", name: "Helplines", icon: Phone },
    { id: "guide", name: "Guides", icon: Users }
  ];

  const filteredResources = selectedCategory === "all" 
    ? resources 
    : resources.filter(resource => resource.category === selectedCategory);

  const quickTools = [
    {
      title: "5-Minute Meditation",
      description: "Quick guided meditation for stress relief",
      action: "Start Now",
      color: "from-purple-600 to-purple-800"
    },
    {
      title: "Gratitude Journal",
      description: "Write down three things you're grateful for",
      action: "Open Journal",
      color: "from-blue-600 to-blue-800"
    },
    {
      title: "Mood Check-in",
      description: "Quick assessment of your current emotional state",
      action: "Check Mood",
      color: "from-green-600 to-green-800"
    },
    {
      title: "Crisis Support",
      description: "Immediate help and emergency contacts",
      action: "Get Help",
      color: "from-red-600 to-red-800"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-950 to-black text-white relative overflow-hidden">
      {/* Background Animation */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {backgroundElements.map((element) => (
          <motion.div
            key={element.id}
            className="absolute w-1 h-1 bg-purple-400 rounded-full opacity-20"
            animate={{
              x: [0, element.xRange, 0],
              y: [0, element.yRange, 0],
            }}
            transition={{
              duration: element.duration,
              repeat: Infinity,
              ease: "linear",
              delay: element.delay,
            }}
            style={{
              left: `${element.left}%`,
              top: `${element.top}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-purple-600 to-white bg-clip-text text-transparent">
            Mental Wellness Resources
          </h1>
          <p className="text-xl text-purple-200 max-w-3xl mx-auto">
            Empower yourself with knowledge, tools, and support designed specifically for Indian youth navigating mental health challenges.
          </p>
        </motion.div>

        {/* Quick Tools */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          {/* Streak Counter */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8 flex justify-center"
          >
            <div className="relative">
              {/* Animated Background Glow */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-800 rounded-3xl blur-xl"
              />
              
              {/* Main Container */}
              <div className="relative bg-gradient-to-r from-purple-600/90 to-purple-800/90 p-8 rounded-3xl border-2 border-purple-400/50 backdrop-blur-sm overflow-hidden">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-white rounded-full"
                      style={{
                        left: `${(i * 23) % 100}%`,
                        top: `${(i * 17) % 100}%`,
                      }}
                      animate={{
                        scale: [0, 1, 0],
                        opacity: [0, 0.6, 0]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.1,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </div>
                
                {/* Content */}
                <div className="relative flex items-center justify-center space-x-12">
                  {/* Day Streak */}
                  <motion.div 
                    className="text-center group"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <motion.div
                      animate={{ 
                        rotate: [0, 360],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ 
                        rotate: { duration: 4, repeat: Infinity, ease: "linear" },
                        scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                      }}
                      className="relative w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mb-4 mx-auto shadow-lg group-hover:shadow-yellow-400/50 transition-shadow duration-300"
                    >
                      {/* Inner Glow */}
                      <motion.div
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="absolute inset-1 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full blur-sm"
                      />
                      
                      {/* Fire Icon with Animation */}
                      <motion.div
                        animate={{ y: [-2, 2, -2] }}
                        transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                        className="relative z-10"
                      >
                        <Zap className="w-10 h-10 text-yellow-900 drop-shadow-sm" />
                      </motion.div>
                      
                      {/* Sparkle Effects */}
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 bg-yellow-200 rounded-full"
                          style={{
                            left: '50%',
                            top: '50%',
                            transform: `rotate(${i * 60}deg) translateY(-45px)`
                          }}
                          animate={{
                            scale: [0, 1, 0],
                            opacity: [0, 1, 0]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.2,
                            ease: "easeInOut"
                          }}
                        />
                      ))}
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <motion.p 
                        className="text-5xl font-bold text-white mb-2 drop-shadow-lg"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      >
                        {currentStreak}
                      </motion.p>
                      <p className="text-lg text-yellow-200 font-semibold tracking-wide">Day Streak</p>
                      <motion.div
                        animate={{ width: ['0%', '100%'] }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mt-2 mx-auto"
                        style={{ maxWidth: '80px' }}
                      />
                    </motion.div>
                  </motion.div>
                  
                  {/* Separator */}
                  <motion.div
                    animate={{ scaleY: [0.8, 1.2, 0.8] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="w-px h-24 bg-gradient-to-b from-transparent via-purple-300 to-transparent"
                  />
                  
                  {/* Total Days */}
                  <motion.div 
                    className="text-center group"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <motion.div
                      animate={{ 
                        rotateY: [0, 360],
                        scale: [1, 1.08, 1]
                      }}
                      transition={{ 
                        rotateY: { duration: 6, repeat: Infinity, ease: "linear" },
                        scale: { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
                      }}
                      className="relative w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mb-4 mx-auto shadow-lg group-hover:shadow-green-400/50 transition-shadow duration-300"
                    >
                      {/* Pulse Effect */}
                      <motion.div
                        animate={{ 
                          scale: [1, 1.5, 1],
                          opacity: [0.3, 0, 0.3]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 bg-green-400 rounded-full"
                      />
                      
                      <Calendar className="w-10 h-10 text-green-900 relative z-10 drop-shadow-sm" />
                      
                      {/* Orbiting Dots */}
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-2 h-2 bg-green-200 rounded-full"
                          style={{
                            left: '50%',
                            top: '50%',
                          }}
                          animate={{
                            rotate: [0, 360],
                            x: Math.cos(i * 120 * Math.PI / 180) * 35,
                            y: Math.sin(i * 120 * Math.PI / 180) * 35,
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "linear",
                            delay: i * 0.5
                          }}
                        />
                      ))}
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <motion.p 
                        className="text-5xl font-bold text-white mb-2 drop-shadow-lg"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                      >
                        {totalDays}
                      </motion.p>
                      <p className="text-lg text-green-200 font-semibold tracking-wide">Total Days</p>
                      <motion.div
                        animate={{ width: ['0%', '100%'] }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="h-1 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full mt-2 mx-auto"
                        style={{ maxWidth: '80px' }}
                      />
                    </motion.div>
                  </motion.div>
                  
                  {/* Separator */}
                  <motion.div
                    animate={{ scaleY: [0.8, 1.2, 0.8] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-px h-24 bg-gradient-to-b from-transparent via-purple-300 to-transparent"
                  />
                  
                  {/* Level */}
                  <motion.div 
                    className="text-center group"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <motion.div
                      animate={{ 
                        scale: [1, 1.15, 1],
                        rotateZ: [0, 5, -5, 0]
                      }}
                      transition={{ 
                        scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                        rotateZ: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                      }}
                      className="relative w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center mb-4 mx-auto shadow-lg group-hover:shadow-blue-400/50 transition-shadow duration-300 overflow-hidden"
                    >
                      {/* Level Badge Glow */}
                      <motion.div
                        animate={{ 
                          scale: [1, 1.3, 1],
                          opacity: [0.4, 0.8, 0.4]
                        }}
                        transition={{ duration: 1.8, repeat: Infinity }}
                        className="absolute inset-0 bg-gradient-to-br from-blue-300 to-purple-500 rounded-full blur-sm"
                      />
                      
                      <Award className="w-10 h-10 text-blue-900 relative z-10 drop-shadow-sm" />
                      
                      {/* Crown Effect */}
                      {currentStreak >= 7 && (
                        <motion.div
                          animate={{ y: [-3, 3, -3] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                          className="absolute -top-2 text-2xl"
                        >
                          👑
                        </motion.div>
                      )}
                      
                      {/* Level Progress Ring */}
                      <motion.div
                        className="absolute inset-2 border-2 border-blue-200 rounded-full"
                        initial={{ pathLength: 0 }}
                        animate={{ 
                          pathLength: currentStreak >= 7 ? 1 : currentStreak >= 3 ? 0.6 : 0.3,
                          rotate: [0, 360]
                        }}
                        transition={{ 
                          pathLength: { duration: 2, ease: "easeInOut" },
                          rotate: { duration: 8, repeat: Infinity, ease: "linear" }
                        }}
                        style={{
                          strokeDasharray: '1, 1',
                          strokeDashoffset: 0,
                        }}
                      />
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <motion.p 
                        className={`text-2xl font-bold mb-2 drop-shadow-lg ${
                          currentStreak >= 7 ? 'text-yellow-300' : 
                          currentStreak >= 3 ? 'text-blue-300' : 'text-gray-300'
                        }`}
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                      >
                        {currentStreak >= 7 ? '🏆 Champion' : currentStreak >= 3 ? '🌟 Rising' : '🌱 Beginner'}
                      </motion.p>
                      <p className="text-lg text-blue-200 font-semibold tracking-wide">Level</p>
                      <motion.div
                        animate={{ width: ['0%', '100%'] }}
                        transition={{ duration: 1, delay: 0.7 }}
                        className={`h-1 rounded-full mt-2 mx-auto ${
                          currentStreak >= 7 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' :
                          currentStreak >= 3 ? 'bg-gradient-to-r from-blue-400 to-purple-500' :
                          'bg-gradient-to-r from-gray-400 to-gray-600'
                        }`}
                        style={{ maxWidth: '80px' }}
                      />
                    </motion.div>
                  </motion.div>
                </div>
                
                {/* Achievement Celebration */}
                {currentStreak > 0 && currentStreak % 7 === 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    className="absolute -top-8 left-1/2 transform -translate-x-1/2"
                  >
                    <motion.div
                      animate={{ y: [-10, -20, -10], rotate: [0, 360] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-4xl"
                    >
                      🎉
                    </motion.div>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>

          <h2 className="text-3xl font-bold mb-8 text-center text-white">Quick Wellness Tools</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickTools.map((tool, index) => (
              <motion.div
                key={tool.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -5 }}
                className={`cursor-magnetic bg-gradient-to-br ${tool.color} p-6 rounded-2xl cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25`}
                onClick={() => setActiveModal(tool.title.toLowerCase().replace(/[^a-z0-9]/g, ''))}
              >
                <h3 className="text-lg font-bold mb-2 text-white">{tool.title}</h3>
                <p className="text-sm text-white/80 mb-4">{tool.description}</p>
                <button className="w-full bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  {tool.action}
                </button>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all ${
                selectedCategory === category.id
                  ? "bg-gradient-to-r from-purple-600 to-purple-800 text-white"
                  : "bg-gray-800/50 text-purple-300 hover:bg-gray-700/50"
              }`}
            >
              <category.icon className="w-4 h-4" />
              <span>{category.name}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Resources Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {filteredResources.map((resource, index) => (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ y: -10 }}
              onClick={() => {
                if (resource.isExternal && resource.externalUrl) {
                  window.open(resource.externalUrl, '_blank');
                } else if (resource.id === '2') {
                  // Breathing exercise tool
                  setActiveModal('breathingexercise');
                } else {
                  setSelectedResource(resource);
                }
              }}
              className="bg-gradient-to-br from-purple-900/30 to-black/30 backdrop-blur-sm p-6 rounded-2xl border border-purple-500/20 hover:border-purple-400/40 cursor-pointer transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <resource.icon className="w-8 h-8 text-purple-400" />
                {resource.isExternal && (
                  <ExternalLink className="w-4 h-4 text-purple-300" />
                )}
              </div>
              
              <h3 className="text-xl font-bold mb-2 text-white">{resource.title}</h3>
              <p className="text-purple-200 mb-4 leading-relaxed">{resource.description}</p>
              
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-4">
                  {resource.duration && (
                    <div className="flex items-center text-purple-300">
                      <Clock className="w-3 h-3 mr-1" />
                      {resource.duration}
                    </div>
                  )}
                  {resource.rating && (
                    <div className="flex items-center text-yellow-400">
                      <Star className="w-3 h-3 mr-1 fill-current" />
                      {resource.rating}
                    </div>
                  )}
                </div>
                <span className="text-xs text-purple-400 uppercase tracking-wider">
                  {resource.category}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Emergency Resources */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-gradient-to-r from-pink-900/30 to-purple-900/30 backdrop-blur-sm p-8 rounded-3xl border border-pink-500/20 relative overflow-hidden"
        >
          {/* Floating Hearts Background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-pink-300/20"
                style={{
                  left: `${(i * 23) % 100}%`,
                  top: `${(i * 17) % 100}%`,
                  fontSize: `${Math.abs(Math.sin(i * 0.5)) * 20 + 10}px`
                }}
                animate={{
                  y: [0, -20, 0],
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{
                  duration: 3 + (i % 2),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.2
                }}
              >
                💖
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mb-6 relative z-10">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-16 h-16 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4 relative overflow-hidden"
            >
              {/* Pulsing Heart Glow */}
              <motion.div
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 0.7, 0.3]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-pink-400 rounded-full blur-md"
              />
              
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                className="text-2xl relative z-10"
              >
                💝
              </motion.div>
              
              {/* Sparkle Effects */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-pink-200 rounded-full"
                  style={{
                    left: '50%',
                    top: '50%',
                    transform: `rotate(${i * 45}deg) translateY(-30px)`
                  }}
                  animate={{
                    scale: [0, 1, 0],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.25,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </motion.div>
            
            <h2 className="text-3xl font-bold text-white mb-2 relative z-10">💕 Caring Support Team 💕</h2>
            <p className="text-pink-200 relative z-10">Our dedicated team is here to support you with love, care, and professional guidance whenever you need it.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 relative z-10">
            {/* Anbarasi S */}
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-gradient-to-br from-pink-800/30 to-purple-800/30 p-6 rounded-2xl border border-pink-400/40 backdrop-blur-sm relative overflow-hidden group"
            >
              {/* Card Background Animation */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.1, 0.3, 0.1]
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-400 rounded-2xl"
              />
              
              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full flex items-center justify-center mr-4"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-xl"
                    >
                      💖
                    </motion.div>
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Anbarasi S</h3>
                    <p className="text-pink-200 text-sm">Mental Health Advocate</p>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="flex items-center text-pink-200 text-sm"
                  >
                    <span className="mr-2">🌟</span>
                    Compassionate peer support specialist
                  </motion.div>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="flex items-center text-pink-200 text-sm"
                  >
                    <span className="mr-2">💝</span>
                    Expert in youth mental wellness
                  </motion.div>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="flex items-center text-pink-200 text-sm"
                  >
                    <span className="mr-2">🤗</span>
                    Available for caring conversations
                  </motion.div>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setAppointmentModal('anbarasi');
                    resetAppointmentForm();
                  }}
                  className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white px-4 py-3 rounded-xl font-semibold transition-all flex items-center justify-center space-x-2 group-hover:shadow-lg group-hover:shadow-pink-500/25"
                >
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    💌
                  </motion.span>
                  <span>Connect with Love</span>
                </motion.button>
              </div>
            </motion.div>
            
            {/* Chandra Prasad S */}
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-gradient-to-br from-purple-800/30 to-pink-800/30 p-6 rounded-2xl border border-purple-400/40 backdrop-blur-sm relative overflow-hidden group"
            >
              {/* Card Background Animation */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.1, 0.3, 0.1]
                }}
                transition={{ duration: 4.5, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl"
              />
              
              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <motion.div
                    animate={{ rotate: [0, -360] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mr-4"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 2.5, repeat: Infinity }}
                      className="text-xl"
                    >
                      💜
                    </motion.div>
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Chandra Prasad S</h3>
                    <p className="text-purple-200 text-sm">Wellness Counselor</p>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="flex items-center text-purple-200 text-sm"
                  >
                    <span className="mr-2">🌸</span>
                    Professional wellness guidance
                  </motion.div>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="flex items-center text-purple-200 text-sm"
                  >
                    <span className="mr-2">🦋</span>
                    Specialized in emotional healing
                  </motion.div>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="flex items-center text-purple-200 text-sm"
                  >
                    <span className="mr-2">🌺</span>
                    Gentle, understanding approach
                  </motion.div>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setAppointmentModal('chandra');
                    resetAppointmentForm();
                  }}
                  className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-4 py-3 rounded-xl font-semibold transition-all flex items-center justify-center space-x-2 group-hover:shadow-lg group-hover:shadow-purple-500/25"
                >
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                  >
                    🌷
                  </motion.span>
                  <span>Seek Gentle Support</span>
                </motion.button>
              </div>
            </motion.div>
          </div>
          
          {/* Additional Support Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-8 p-6 bg-gradient-to-r from-pink-900/20 to-purple-900/20 rounded-2xl border border-pink-300/20 relative z-10"
          >
            <div className="text-center">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-2xl mb-3"
              >
                💕 You Are Loved & Supported 💕
              </motion.div>
              <p className="text-pink-200 text-sm mb-4">
                Remember: You&apos;re never alone in your journey. Our caring team is here to walk alongside you with understanding, compassion, and professional expertise.
              </p>
              
              <div className="flex justify-center space-x-4">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="flex items-center text-pink-300 text-sm"
                >
                  <span className="mr-1">🤲</span>
                  Always Available
                </motion.div>
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="flex items-center text-purple-300 text-sm"
                >
                  <span className="mr-1">🌈</span>
                  Confidential & Safe
                </motion.div>
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="flex items-center text-pink-300 text-sm"
                >
                  <span className="mr-1">💫</span>
                  Hope & Healing
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.section>
      </div>

      {/* Resource Modal */}
      {selectedResource && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={() => setSelectedResource(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-gradient-to-br from-purple-900 to-black p-8 rounded-3xl border border-purple-500/30 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <selectedResource.icon className="w-8 h-8 text-purple-400" />
              <button
                onClick={() => setSelectedResource(null)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>
            
            <h2 className="text-3xl font-bold text-white mb-4">{selectedResource.title}</h2>
            <p className="text-purple-200 mb-6 leading-relaxed">{selectedResource.description}</p>
            
            {selectedResource.content && (
              <div className="bg-black/30 p-6 rounded-2xl mb-6">
                <p className="text-gray-200 leading-relaxed">{selectedResource.content}</p>
              </div>
            )}
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-purple-300">
                {selectedResource.duration && (
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {selectedResource.duration}
                  </div>
                )}
                {selectedResource.rating && (
                  <div className="flex items-center text-yellow-400">
                    <Star className="w-4 h-4 mr-1 fill-current" />
                    {selectedResource.rating}
                  </div>
                )}
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 text-white px-6 py-3 rounded-full font-semibold transition-all"
                onClick={() => {
                  if (selectedResource.isExternal && selectedResource.externalUrl) {
                    window.open(selectedResource.externalUrl, '_blank');
                  }
                }}
              >
                {selectedResource.isExternal ? "Open Resource" : "Save to Favorites"}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Meditation Timer Modal */}
      <AnimatePresence>
        {activeModal === '5minutemeditation' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gradient-to-br from-purple-900 to-black p-8 rounded-3xl border border-purple-500/30 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-20 h-20 bg-gradient-to-r from-purple-600 to-purple-800 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <Heart className="w-10 h-10 text-white" />
                </motion.div>
                
                <h2 className="text-3xl font-bold text-white mb-4">Meditation Timer</h2>
                <p className="text-purple-200 mb-6">Find your inner peace with guided meditation</p>
                
                {/* Timer Display */}
                <div className="text-6xl font-bold text-white mb-6">{formatTime(timeLeft)}</div>
                
                {/* Time Selector */}
                <div className="flex justify-center space-x-2 mb-6">
                  {[300, 600, 900, 1200].map((time) => (
                    <button
                      key={time}
                      onClick={() => {
                        setMeditationTime(time);
                        setTimeLeft(time);
                        setIsTimerRunning(false);
                      }}
                      className={`px-3 py-1 rounded-full text-sm ${
                        meditationTime === time
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      }`}
                    >
                      {time / 60}min
                    </button>
                  ))}
                </div>
                
                {/* Controls */}
                <div className="flex justify-center space-x-4 mb-6">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsTimerRunning(!isTimerRunning)}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full flex items-center space-x-2"
                  >
                    {isTimerRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    <span>{isTimerRunning ? 'Pause' : 'Start'}</span>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={resetTimer}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-full flex items-center space-x-2"
                  >
                    <RotateCcw className="w-5 h-5" />
                    <span>Reset</span>
                  </motion.button>
                </div>
                
                {timeLeft === 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-center p-4 bg-green-900/30 rounded-xl border border-green-500/30"
                  >
                    <p className="text-green-300 font-semibold">🎉 Meditation Complete!</p>
                    <p className="text-green-200 text-sm mt-1">Well done! You&apos;ve completed your meditation session.</p>
                  </motion.div>
                )}
                
                <button
                  onClick={() => setActiveModal(null)}
                  className="mt-4 text-gray-400 hover:text-white transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gratitude Journal Modal */}
      <AnimatePresence>
        {activeModal === 'gratitudejournal' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gradient-to-br from-blue-900 to-black p-8 rounded-3xl border border-blue-500/30 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center mb-8">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-20 h-20 bg-gradient-to-r from-blue-600 to-blue-800 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <Heart className="w-10 h-10 text-white" />
                </motion.div>
                
                <h2 className="text-3xl font-bold text-white mb-4">✨ Your Gratitude Journal ✨</h2>
                <p className="text-blue-200 mb-6">Take a moment to reflect on the beautiful moments that filled your heart with joy today. What made you smile? What are you thankful for?</p>
              </div>
              
              {/* Journal Entry */}
              <div className="mb-6">
                <textarea
                  value={journalEntry}
                  onChange={(e) => setJournalEntry(e.target.value)}
                  placeholder="Dear Journal,&#10;&#10;Today I am grateful for...&#10;&#10;Something that made me smile was...&#10;&#10;I feel blessed because..."
                  className="w-full h-40 bg-black/30 border border-blue-500/30 rounded-xl p-4 text-white placeholder-blue-300/60 focus:outline-none focus:border-blue-400 resize-none"
                />
              </div>
              
              {/* Save Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={saveJournalEntry}
                disabled={!journalEntry.trim()}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 disabled:from-gray-600 disabled:to-gray-700 text-white px-6 py-3 rounded-full font-semibold transition-all mb-6 flex items-center justify-center space-x-2"
              >
                <Save className="w-5 h-5" />
                <span>Save to My Heart 💙</span>
              </motion.button>
              
              {/* Journal History */}
              {journalHistory.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    Your Gratitude Journey
                  </h3>
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {journalHistory.slice(-5).reverse().map((entry, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-blue-900/20 p-4 rounded-xl border border-blue-500/20"
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-blue-300 text-sm font-medium">{entry.date}</span>
                          <span className={`text-sm px-2 py-1 rounded-full ${getMoodColor(5)} bg-current/10`}>
                            {entry.mood}
                          </span>
                        </div>
                        <p className="text-white text-sm line-clamp-2">{entry.entry}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
              
              <button
                onClick={() => setActiveModal(null)}
                className="w-full text-gray-400 hover:text-white transition-colors text-sm"
              >
                Close Journal
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mood Check-in Modal */}
      <AnimatePresence>
        {activeModal === 'moodcheckin' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gradient-to-br from-green-900 to-black p-8 rounded-3xl border border-green-500/30 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center mb-8">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-20 h-20 bg-gradient-to-r from-green-600 to-green-800 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <Brain className="w-10 h-10 text-white" />
                </motion.div>
                
                <h2 className="text-3xl font-bold text-white mb-4">🌟 How Are You Feeling? 🌟</h2>
                <p className="text-green-200 mb-6">Your emotions matter. Take a moment to check in with yourself and acknowledge how you&apos;re feeling right now.</p>
              </div>
              
              {/* Mood Scale */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-4 text-center">Rate your overall mood today</h3>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-red-400 text-sm">Struggling</span>
                  <span className="text-green-400 text-sm">Excellent</span>
                </div>
                <div className="flex justify-center space-x-2 mb-6">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((score) => (
                    <motion.button
                      key={score}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setMoodScore(score)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                        moodScore === score
                          ? score <= 3 ? 'bg-red-500 text-white' 
                          : score <= 6 ? 'bg-yellow-500 text-white'
                          : 'bg-green-500 text-white'
                          : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      }`}
                    >
                      {score}
                    </motion.button>
                  ))}
                </div>
                {moodScore && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`text-center p-4 rounded-xl border ${getMoodColor(moodScore)} ${getMoodColor(moodScore).replace('text-', 'border-').replace('-400', '-500/30')} bg-current/10`}
                  >
                    <p className="font-semibold mb-2">You&apos;re feeling: {getMoodLabel(moodScore)}</p>
                    <p className="text-sm opacity-80">
                      {moodScore <= 3 && "It&apos;s okay to have tough days. You&apos;re not alone, and this feeling will pass. Consider reaching out for support."}
                      {moodScore > 3 && moodScore <= 6 && "You&apos;re doing okay. Every day has its ups and downs. Take care of yourself today."}
                      {moodScore > 6 && moodScore <= 8 && "You&apos;re in a good space! Keep nurturing the positive energy you have."}
                      {moodScore > 8 && "You&apos;re feeling wonderful! Share this positive energy with others around you."}
                    </p>
                  </motion.div>
                )}
              </div>
              
              {/* Quick Questions */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-4">Quick Check-in Questions</h3>
                <div className="space-y-4">
                  {[
                    "Did you get enough sleep last night?",
                    "Have you eaten something nourishing today?",
                    "Did you connect with someone you care about?",
                    "Have you done something kind for yourself?",
                    "Did you spend time doing something you enjoy?"
                  ].map((question, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-green-900/20 p-4 rounded-xl border border-green-500/20 flex items-center justify-between"
                    >
                      <span className="text-white text-sm">{question}</span>
                      <div className="flex space-x-2">
                        <button className="w-8 h-8 rounded-full bg-green-600 hover:bg-green-700 text-white text-sm font-bold transition-colors">
                          ✓
                        </button>
                        <button className="w-8 h-8 rounded-full bg-red-600 hover:bg-red-700 text-white text-sm font-bold transition-colors">
                          ✗
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  if (moodScore) {
                    // Save mood check-in
                    const checkIn = {
                      date: new Date().toLocaleDateString(),
                      mood: moodScore,
                      timestamp: Date.now()
                    };
                    const existing = JSON.parse(localStorage.getItem('mindwell-mood-checkins') || '[]');
                    existing.push(checkIn);
                    localStorage.setItem('mindwell-mood-checkins', JSON.stringify(existing));
                    
                    // Update streak for wellness activity (mood check-in)
                    updateStreakForActivity();
                    
                    setActiveModal(null);
                  }
                }}
                disabled={!moodScore}
                className="w-full bg-gradient-to-r from-green-600 to-green-800 hover:from-green-700 hover:to-green-900 disabled:from-gray-600 disabled:to-gray-700 text-white px-6 py-3 rounded-full font-semibold transition-all mb-4 flex items-center justify-center space-x-2"
              >
                <Heart className="w-5 h-5" />
                <span>Complete Check-in 💚</span>
              </motion.button>
              
              <button
                onClick={() => setActiveModal(null)}
                className="w-full text-gray-400 hover:text-white transition-colors text-sm"
              >
                Close Check-in
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Breathing Exercise Modal */}
      <AnimatePresence>
        {activeModal === 'breathingexercise' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gradient-to-br from-teal-900 to-black p-8 rounded-3xl border border-teal-500/30 max-w-lg w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <motion.div
                  animate={{ 
                    scale: breathingPhase === 'inhale' ? [1, 1.3] : 
                           breathingPhase === 'hold' ? [1.3, 1.3] : [1.3, 1]
                  }}
                  transition={{ 
                    duration: breathingPhase === 'inhale' ? 4 : 
                             breathingPhase === 'hold' ? 7 : 8,
                    ease: "easeInOut"
                  }}
                  className="w-32 h-32 bg-gradient-to-r from-teal-500 to-teal-700 rounded-full flex items-center justify-center mx-auto mb-6 relative overflow-hidden"
                >
                  <motion.div
                    animate={{ 
                      rotate: [0, 360]
                    }}
                    transition={{ 
                      duration: 20, 
                      repeat: Infinity, 
                      ease: "linear" 
                    }}
                    className="w-full h-full border-4 border-white/30 rounded-full absolute"
                  />
                  <Heart className="w-16 h-16 text-white z-10" />
                </motion.div>
                
                <h2 className="text-3xl font-bold text-white mb-4">🌬️ Breathing Exercise 🌬️</h2>
                <p className="text-teal-200 mb-6">Follow the 4-7-8 breathing technique to calm your mind and reduce stress</p>
                
                {/* Breathing Instructions */}
                <div className="mb-8">
                  <div className="text-6xl font-bold text-white mb-4">{breathingTimer}</div>
                  <div className="text-2xl font-semibold text-teal-300 mb-2 capitalize">{breathingPhase}</div>
                  <div className="text-teal-200 text-sm">
                    {breathingPhase === 'inhale' && 'Breathe in slowly through your nose'}
                    {breathingPhase === 'hold' && 'Hold your breath gently'}
                    {breathingPhase === 'exhale' && 'Exhale slowly through your mouth'}
                  </div>
                </div>
                
                {/* Controls */}
                <div className="flex justify-center space-x-4 mb-6">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setIsBreathingActive(!isBreathingActive);
                      if (!isBreathingActive) {
                        setBreathingPhase('inhale');
                        setBreathingTimer(4);
                      } else {
                        // When stopping breathing exercise, update streak if they did it for at least 1 minute
                        const hasCompletedExercise = true; // You could track time here if needed
                        if (hasCompletedExercise) {
                          updateStreakForActivity();
                        }
                      }
                    }}
                    className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-full flex items-center space-x-2"
                  >
                    {isBreathingActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    <span>{isBreathingActive ? 'Pause' : 'Start'}</span>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setIsBreathingActive(false);
                      setBreathingPhase('inhale');
                      setBreathingTimer(4);
                    }}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-full flex items-center space-x-2"
                  >
                    <RotateCcw className="w-5 h-5" />
                    <span>Reset</span>
                  </motion.button>
                </div>
                
                {/* Technique Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-teal-900/30 p-4 rounded-xl border border-teal-500/30 mb-6"
                >
                  <h4 className="text-lg font-semibold text-white mb-2">4-7-8 Technique Benefits:</h4>
                  <ul className="text-teal-200 text-sm text-left space-y-1">
                    <li>• Reduces anxiety and stress</li>
                    <li>• Improves sleep quality</li>
                    <li>• Helps manage cravings</li>
                    <li>• Promotes mental clarity</li>
                  </ul>
                </motion.div>
                
                <button
                  onClick={() => setActiveModal(null)}
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  Close Exercise
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Crisis Support Modal */}
      <AnimatePresence>
        {activeModal === 'crisissupport' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gradient-to-br from-red-900 to-black p-8 rounded-3xl border border-red-500/30 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center mb-8">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-20 h-20 bg-gradient-to-r from-red-600 to-red-800 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <Shield className="w-10 h-10 text-white" />
                </motion.div>
                
                <h2 className="text-3xl font-bold text-white mb-4">🆘 Crisis Support 🆘</h2>
                <p className="text-red-200 mb-6">You&apos;re not alone. Help is available 24/7. Reach out now if you&apos;re in crisis or having thoughts of self-harm.</p>
              </div>
              
              {/* Emergency Contacts */}
              <div className="grid gap-6 mb-8">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-red-800/20 p-6 rounded-xl border border-red-500/30 cursor-pointer"
                  onClick={() => window.open('tel:1800-599-0019')}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">KIRAN Helpline</h3>
                      <p className="text-red-200 mb-3">24/7 Mental Health Support</p>
                      <p className="text-2xl font-bold text-red-300">1800-599-0019</p>
                      <p className="text-sm text-red-200 mt-2">Toll-free, multilingual support</p>
                    </div>
                    <Phone className="w-8 h-8 text-red-400" />
                  </div>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-red-800/20 p-6 rounded-xl border border-red-500/30 cursor-pointer"
                  onClick={() => window.open('tel:9999666555')}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Vandrevala Foundation</h3>
                      <p className="text-red-200 mb-3">Crisis Counseling Support</p>
                      <p className="text-2xl font-bold text-red-300">9999-666-555</p>
                      <p className="text-sm text-red-200 mt-2">Free counseling support</p>
                    </div>
                    <Phone className="w-8 h-8 text-red-400" />
                  </div>
                </motion.div>
                
                <div className="bg-blue-800/20 p-6 rounded-xl border border-blue-500/30">
                  <div className="flex items-center mb-4">
                    <User className="w-6 h-6 text-blue-300 mr-3" />
                    <h3 className="text-xl font-bold text-white">Personal Support Team</h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-blue-900/30 p-4 rounded-lg">
                      <p className="text-blue-200 font-semibold text-lg">Anbarasi S</p>
                      <p className="text-sm text-blue-300">Mental Health Advocate</p>
                      <p className="text-xs text-blue-400 mt-1">Available for peer support</p>
                    </div>
                    <div className="bg-blue-900/30 p-4 rounded-lg">
                      <p className="text-blue-200 font-semibold text-lg">Chandra Prasad S</p>
                      <p className="text-sm text-blue-300">Wellness Counselor</p>
                      <p className="text-xs text-blue-400 mt-1">Professional guidance available</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Safety Plan */}
              <div className="bg-yellow-900/20 p-6 rounded-xl border border-yellow-500/30 mb-6">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Star className="w-5 h-5 text-yellow-400 mr-2" />
                  Immediate Safety Steps
                </h3>
                <ul className="text-yellow-200 space-y-2 text-sm">
                  <li>1. Take slow, deep breaths</li>
                  <li>2. Move to a safe, comfortable space</li>
                  <li>3. Call one of the helplines above</li>
                  <li>4. Reach out to a trusted friend or family member</li>
                  <li>5. If in immediate danger, call emergency services</li>
                </ul>
              </div>
              
              <div className="flex space-x-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.open('tel:1800-599-0019')}
                  className="flex-1 bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900 text-white px-6 py-3 rounded-full font-semibold transition-all flex items-center justify-center space-x-2"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call KIRAN Now</span>
                </motion.button>
                
                <button
                  onClick={() => setActiveModal(null)}
                  className="px-6 py-3 text-gray-400 hover:text-white transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Appointment Booking Modal */}
      <AnimatePresence>
        {appointmentModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setAppointmentModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gradient-to-br from-pink-900 to-purple-900 p-8 rounded-3xl border border-pink-500/30 max-w-md w-full max-h-[80vh] overflow-y-auto relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Floating Hearts Background */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-3xl">
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute text-pink-300/10"
                    style={{
                      left: `${(i * 23) % 100}%`,
                      top: `${(i * 17) % 100}%`,
                      fontSize: `${Math.abs(Math.sin(i * 0.5)) * 15 + 8}px`
                    }}
                    animate={{
                      y: [0, -15, 0],
                      scale: [1, 1.1, 1],
                      rotate: [0, 10, -10, 0]
                    }}
                    transition={{
                      duration: 4 + (i % 2),
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.3
                    }}
                  >
                    💖
                  </motion.div>
                ))}
              </div>
              
              <div className="relative z-10">
                {/* Header */}
                <div className="text-center mb-6">
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <span className="text-2xl">💌</span>
                  </motion.div>
                  
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Book Your Caring Session
                  </h2>
                  <p className="text-pink-200 text-sm">
                    Connect with {appointmentModal === 'anbarasi' ? 'Anbarasi S' : 'Chandra Prasad S'} for personalized support
                  </p>
                </div>

                {/* Step 1: Phone Number */}
                {appointmentStep === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-pink-200 text-sm font-semibold mb-2 flex items-center">
                        <span className="mr-2">📱</span>
                        Your Phone Number
                      </label>
                      <input
                        type="tel"
                        value={userPhone}
                        onChange={(e) => setUserPhone(e.target.value.replace(/[^0-9]/g, ''))}
                        placeholder="Enter your 10-digit number"
                        maxLength={10}
                        className="w-full p-4 bg-black/30 border border-pink-500/30 rounded-xl text-white placeholder-pink-300/60 focus:outline-none focus:border-pink-400 transition-colors"
                      />
                      {userPhone.length > 0 && userPhone.length !== 10 && (
                        <p className="text-red-300 text-xs mt-1">Please enter a valid 10-digit number</p>
                      )}
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => userPhone.length === 10 && setAppointmentStep(2)}
                      disabled={userPhone.length !== 10}
                      className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-center space-x-2"
                    >
                      <span>Next: Choose Date</span>
                      <motion.span
                        animate={{ x: [0, 3, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </motion.button>
                  </motion.div>
                )}

                {/* Step 2: Date Selection */}
                {appointmentStep === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-pink-200 text-sm font-semibold mb-3 flex items-center">
                        <span className="mr-2">📅</span>
                        Select Preferred Date
                      </label>
                      <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                        {getAvailableDates().map((date) => (
                          <motion.button
                            key={date.value}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setSelectedDate(date.value)}
                            className={`p-3 rounded-lg text-sm font-medium transition-all border ${
                              selectedDate === date.value
                                ? 'bg-pink-600 text-white border-pink-400'
                                : 'bg-black/20 text-pink-200 border-pink-500/30 hover:bg-pink-900/30'
                            }`}
                          >
                            {date.label}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex space-x-3">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setAppointmentStep(1)}
                        className="flex-1 bg-gray-600 hover:bg-gray-700 text-white px-4 py-3 rounded-xl font-semibold transition-all"
                      >
                        ← Back
                      </motion.button>
                      
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => selectedDate && setAppointmentStep(3)}
                        disabled={!selectedDate}
                        className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-3 rounded-xl font-semibold transition-all"
                      >
                        Next: Time →
                      </motion.button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Time Selection */}
                {appointmentStep === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-pink-200 text-sm font-semibold mb-3 flex items-center">
                        <span className="mr-2">⏰</span>
                        Select Preferred Time
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {availableTimes.map((time) => (
                          <motion.button
                            key={time}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setSelectedTime(time)}
                            className={`p-3 rounded-lg text-sm font-medium transition-all border ${
                              selectedTime === time
                                ? 'bg-purple-600 text-white border-purple-400'
                                : 'bg-black/20 text-purple-200 border-purple-500/30 hover:bg-purple-900/30'
                            }`}
                          >
                            {time}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex space-x-3">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setAppointmentStep(2)}
                        className="flex-1 bg-gray-600 hover:bg-gray-700 text-white px-4 py-3 rounded-xl font-semibold transition-all"
                      >
                        ← Back
                      </motion.button>
                      
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => selectedTime && setAppointmentStep(4)}
                        disabled={!selectedTime}
                        className="flex-1 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-3 rounded-xl font-semibold transition-all"
                      >
                        Review →
                      </motion.button>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Review & Confirm */}
                {appointmentStep === 4 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                  >
                    <div className="bg-black/20 p-4 rounded-xl border border-pink-500/20">
                      <h3 className="text-lg font-bold text-pink-200 mb-3 flex items-center">
                        <span className="mr-2">📝</span>
                        Appointment Summary
                      </h3>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-pink-300">Counselor:</span>
                          <span className="text-white font-semibold">
                            {appointmentModal === 'anbarasi' ? 'Anbarasi S' : 'Chandra Prasad S'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-pink-300">Your Number:</span>
                          <span className="text-white font-semibold">+91 {userPhone}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-pink-300">Date:</span>
                          <span className="text-white font-semibold">
                            {new Date(selectedDate).toLocaleDateString('en-US', { 
                              weekday: 'long', 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-pink-300">Time:</span>
                          <span className="text-white font-semibold">{selectedTime}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-green-900/20 p-3 rounded-lg border border-green-500/30">
                      <p className="text-green-200 text-xs leading-relaxed flex items-start">
                        <span className="mr-1 mt-0.5">💬</span>
                        A WhatsApp message will be sent to our team with your appointment request. We&apos;ll confirm your slot within 24 hours.
                      </p>
                    </div>
                    
                    <div className="flex space-x-3">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setAppointmentStep(3)}
                        disabled={isSubmitting}
                        className="flex-1 bg-gray-600 hover:bg-gray-700 disabled:opacity-50 text-white px-4 py-3 rounded-xl font-semibold transition-all"
                      >
                        ← Back
                      </motion.button>
                      
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleAppointmentSubmit}
                        disabled={isSubmitting}
                        className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-3 rounded-xl font-semibold transition-all flex items-center justify-center space-x-2"
                      >
                        {isSubmitting ? (
                          <>
                            <motion.div
                              animate={{ rotate: [0, 360] }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                            />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>💚</span>
                            <span>Send Request</span>
                          </>
                        )}
                      </motion.button>
                    </div>
                  </motion.div>
                )}

                {/* Close Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setAppointmentModal(null)}
                  className="absolute top-4 right-4 w-8 h-8 bg-black/20 hover:bg-black/40 text-white rounded-full flex items-center justify-center transition-colors"
                >
                  ✕
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Audio element for meditation completion */}
      <audio ref={audioRef} preload="auto">
        <source src="data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp56hVFApGn+DyvmYfCT2V3PLEeysHLInL8NyROAcZZLzl42ggCTlvr9+c" type="audio/wav" />
      </audio>
    </div>
  );
};

export default ResourcesSection;