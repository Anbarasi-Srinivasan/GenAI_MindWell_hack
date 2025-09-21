"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Heart, Lock, Smile, Frown, Meh } from "lucide-react";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
  mood?: "happy" | "sad" | "neutral";
}

const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hello! I'm your mental wellness companion. I'm here to listen, support, and guide you through any challenges you're facing. Everything we discuss is completely confidential. How are you feeling today?",
      sender: "ai",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [selectedMood, setSelectedMood] = useState<"happy" | "sad" | "neutral" | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const simulateAIResponse = (userMessage: string): string => {
    const lowerMsg = userMessage.toLowerCase();
    
    // Mental Health Q&A Knowledge Base
    const mentalHealthQA = {
      stress: {
        keywords: ['stress', 'stressed', 'tension', 'pressure', 'overwhelmed'],
        responses: [
          "Feeling tense, restless, or having racing thoughts often indicates stress. Other signs include difficulty sleeping, irritability, or changes in appetite. It's normal, but noticing these early helps you take action. Try breaking tasks into smaller steps, taking short breaks, practicing deep breathing, or exercising.",
          "When you feel overwhelmed with emotions, pause and take slow breaths. Write your feelings in a journal or talk to someone you trust. Sometimes just acknowledging your feelings helps a lot.",
          "Here are some simple ways to calm your mind: try deep breathing exercises, short meditation, listening to music, or taking a walk outside. Even a few minutes can make a big difference."
        ]
      },
      anxiety: {
        keywords: ['anxious', 'anxiety', 'worried', 'panic', 'nervous'],
        responses: [
          "Feeling tense, restless, or having racing thoughts often indicates anxiety. Other signs include difficulty sleeping, irritability, or changes in appetite. It's completely normal, but recognizing these signs early helps you take positive action.",
          "For anxiety management, try breaking overwhelming tasks into smaller, manageable steps. Practice deep breathing exercises, take regular short breaks, and consider light exercise or talking to someone you trust."
        ]
      },
      depression: {
        keywords: ['depressed', 'depression', 'sad', 'hopeless', 'empty'],
        responses: [
          "Persistent sadness, loss of interest in things you enjoy, fatigue, trouble sleeping, or feeling hopeless for more than two weeks could indicate depression. If you're experiencing this, consider talking to a counselor or doctor. Remember, seeking help is a sign of strength.",
          "It's important to know that you're not alone. Depression is treatable, and there are people who want to help you feel better."
        ]
      },
      exam: {
        keywords: ['exam', 'test', 'study', 'academic', 'school', 'college'],
        responses: [
          "For exam-related stress, try breaking tasks into smaller steps, taking short breaks, practicing deep breathing, exercising, or talking to a friend or family member. A balanced routine is key to success.",
          "To improve focus while studying, study in short sessions with breaks, avoid distractions, stay hydrated, and try techniques like the Pomodoro method or mindfulness exercises."
        ]
      },
      lonely: {
        keywords: ['lonely', 'alone', 'isolated', 'friendless'],
        responses: [
          "Yes, everyone feels lonely occasionally. What matters is finding healthy ways to cope—like talking to someone, pursuing hobbies, or joining community activities. Loneliness is temporary and manageable."
        ]
      },
      confidence: {
        keywords: ['confidence', 'self-esteem', 'self-worth', 'insecure'],
        responses: [
          "To improve self-confidence and self-esteem, set small achievable goals, celebrate your successes, focus on your strengths, and avoid comparing yourself to others. Positive self-talk helps too. Remember, everyone has unique value."
        ]
      },
      sleep: {
        keywords: ['sleep', 'tired', 'fatigue', 'insomnia'],
        responses: [
          "Teenagers usually need 8–10 hours of sleep per night. Adequate sleep helps your mood, focus, and overall health. If you feel tired all the time, check your sleep quality, diet, and activity levels.",
          "For better sleep, avoid screens before bed, keep a regular sleep schedule, and create a calm bedtime routine."
        ]
      },
      family: {
        keywords: ['family', 'parents', 'home', 'relatives'],
        responses: [
          "Family relationships can be complex, especially when there are different expectations. Remember that your feelings and well-being matter too. Open communication, setting healthy boundaries, and seeking support when needed are all important.",
          "It's okay to have disagreements with family. Try to express your feelings calmly and listen to their perspective too. If conflicts persist, consider talking to a counselor who can help mediate."
        ]
      },
      help: {
        keywords: ['help', 'support', 'counseling', 'therapy'],
        responses: [
          "Absolutely! Sharing your thoughts with a friend, family member, or professional can lighten your emotional load and provide new perspectives. In India, you can reach out to organizations like Vandrevala Foundation (9999-666-555), KIRAN (1800-599-0019), iCall, or AASRA for free, confidential counseling.",
          "Seeking help is a sign of strength, not weakness. Professional counselors are trained to help you work through challenges and develop healthy coping strategies."
        ]
      },
      friend: {
        keywords: ['friend', 'friendship', 'social'],
        responses: [
          "To support a friend who seems sad or anxious, listen without judgment, check in regularly, encourage them to express feelings, and suggest professional help if needed. Just being there matters more than you know."
        ]
      }
    };
    
    // Health & Wellness Q&A Knowledge Base
    const healthWellnessQA = {
      exercise: {
        keywords: ['exercise', 'physical', 'active', 'workout'],
        responses: [
          "Some easy ways to stay physically active at home include yoga, stretching, skipping, home workouts, dancing, or even short walks around your house or neighborhood. Regular movement boosts both physical and mental health."
        ]
      },
      nutrition: {
        keywords: ['food', 'eating', 'diet', 'nutrition', 'hungry'],
        responses: [
          "Eating balanced meals with fruits, vegetables, proteins, and whole grains keeps your energy stable and supports a positive mood. Try to avoid too much junk food or sugar, as they can cause energy crashes."
        ]
      },
      hydration: {
        keywords: ['water', 'drink', 'hydration', 'thirsty'],
        responses: [
          "Hydration is very important for your mental and physical health! Water helps your brain, mood, and body function well. Aim for 6–8 glasses a day, more if you are active."
        ]
      },
      screen: {
        keywords: ['screen', 'phone', 'computer', 'digital'],
        responses: [
          "To balance screen time and rest, take regular breaks, use blue light filters, avoid phones before bed, and spend time on offline hobbies or physical activity. Your eyes and mind will thank you!"
        ]
      },
      posture: {
        keywords: ['posture', 'back', 'neck', 'sitting'],
        responses: [
          "To maintain good posture while studying, sit straight with your back supported, keep screens at eye level, take stretch breaks, and avoid slouching for long periods. Your body will feel much better!"
        ]
      }
    };
    
    // Check mental health topics first
    for (const [topic, data] of Object.entries(mentalHealthQA)) {
      if (data.keywords.some(keyword => lowerMsg.includes(keyword))) {
        const responses = data.responses;
        return responses[Math.floor(Math.random() * responses.length)];
      }
    }
    
    // Check health & wellness topics
    for (const [topic, data] of Object.entries(healthWellnessQA)) {
      if (data.keywords.some(keyword => lowerMsg.includes(keyword))) {
        const responses = data.responses;
        return responses[Math.floor(Math.random() * responses.length)];
      }
    }
    
    // General supportive responses for unmatched queries
    const generalResponses = [
      "I hear you, and I want you to know that your feelings are completely valid. Can you tell me more about what's been on your mind?",
      "Thank you for sharing that with me. It takes courage to open up about your feelings. How long have you been experiencing this?",
      "I understand this must be difficult for you. Remember, seeking help is a sign of strength, not weakness. What would help you feel more supported right now?",
      "Your mental health matters, and you matter. What are some things that usually help you feel better when you're going through tough times?",
      "I'm here to support you through this. Have you been able to talk to anyone else about how you're feeling?",
      "It's okay to not be okay sometimes. What's one small thing you could do today to take care of yourself?"
    ];
    
    return generalResponses[Math.floor(Math.random() * generalResponses.length)];
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: "user",
      timestamp: new Date(),
      mood: selectedMood || undefined,
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputValue("");
    setSelectedMood(null);
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: simulateAIResponse(inputValue),
        sender: "ai",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const moodOptions = [
    { mood: "happy" as const, icon: Smile, color: "text-green-400", label: "Good" },
    { mood: "neutral" as const, icon: Meh, color: "text-yellow-400", label: "Okay" },
    { mood: "sad" as const, icon: Frown, color: "text-red-400", label: "Not great" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-950 to-black text-white relative overflow-hidden flex">
      {/* Background Animation */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-purple-500 rounded-full opacity-30"
            animate={{
              x: [0, Math.random() * 50, 0],
              y: [0, Math.random() * 50, 0],
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-1">
        {/* Main Chat Section */}
        <div className="flex-1 flex flex-col h-screen max-w-4xl mx-auto lg:max-w-none">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-purple-500/20 bg-black/20 backdrop-blur-sm">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-purple-800 rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">MindWell AI Companion</h1>
              <p className="text-sm text-purple-300 flex items-center">
                <Lock className="w-3 h-3 mr-1" />
                100% Confidential & Secure
              </p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`flex items-start space-x-3 ${
                  message.sender === "user" ? "flex-row-reverse space-x-reverse" : ""
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    message.sender === "user"
                      ? "bg-gradient-to-r from-purple-600 to-purple-800"
                      : "bg-gradient-to-r from-gray-600 to-gray-800"
                  }`}
                >
                  {message.sender === "user" ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-white" />
                  )}
                </div>
                <div
                  className={`max-w-[70%] p-4 rounded-2xl ${
                    message.sender === "user"
                      ? "bg-gradient-to-r from-purple-600 to-purple-800 text-white"
                      : "bg-gray-800/50 text-gray-100 border border-purple-500/20"
                  }`}
                >
                  <p className="leading-relaxed">{message.content}</p>
                  {message.mood && (
                    <div className="mt-2 flex items-center text-xs opacity-70">
                      {moodOptions.find(m => m.mood === message.mood)?.icon && (
                        <span className="mr-1">Feeling: {message.mood}</span>
                      )}
                    </div>
                  )}
                  <p className="text-xs opacity-60 mt-2">
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-start space-x-3"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gray-600 to-gray-800 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-gray-800/50 p-4 rounded-2xl border border-purple-500/20">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Topic Buttons */}
        <div className="px-6 py-3 border-t border-purple-500/20">
          <p className="text-sm text-purple-300 mb-3">Quick help topics:</p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: "Exam Stress", query: "I'm feeling stressed about exams" },
              { label: "Feeling Sad", query: "I've been feeling sad lately" },
              { label: "Anxiety Help", query: "I'm feeling anxious" },
              { label: "Sleep Issues", query: "I'm having trouble sleeping" },
              { label: "Family Problems", query: "I'm having issues with my family" },
              { label: "Need Support", query: "I need someone to talk to" }
            ].map((topic) => (
              <motion.button
                key={topic.label}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setInputValue(topic.query);
                  // Auto-send the message
                  setTimeout(() => {
                    const newMessage: Message = {
                      id: Date.now().toString(),
                      content: topic.query,
                      sender: "user",
                      timestamp: new Date(),
                    };
                    setMessages((prev) => [...prev, newMessage]);
                    setInputValue("");
                    setIsTyping(true);
                    
                    setTimeout(() => {
                      const aiResponse: Message = {
                        id: (Date.now() + 1).toString(),
                        content: simulateAIResponse(topic.query),
                        sender: "ai",
                        timestamp: new Date(),
                      };
                      setMessages((prev) => [...prev, aiResponse]);
                      setIsTyping(false);
                    }, 1000);
                  }, 100);
                }}
                className="cursor-magnetic px-3 py-1 text-xs bg-purple-800/30 hover:bg-purple-700/40 text-purple-200 rounded-full border border-purple-500/30 hover:border-purple-400/50 transition-all"
              >
                {topic.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Mood Selector */}
        <div className="px-6 py-2">
          <p className="text-sm text-purple-300 mb-2">How are you feeling right now?</p>
          <div className="flex space-x-2">
            {moodOptions.map(({ mood, icon: Icon, color, label }) => (
              <motion.button
                key={mood}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedMood(selectedMood === mood ? null : mood)}
                className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs transition-all ${
                  selectedMood === mood
                    ? "bg-purple-600 text-white"
                    : "bg-gray-800/50 text-gray-300 hover:bg-gray-700/50"
                }`}
              >
                <Icon className={`w-3 h-3 ${selectedMood === mood ? "text-white" : color}`} />
                <span>{label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="p-6 border-t border-purple-500/20 bg-black/20 backdrop-blur-sm">
          <div className="flex items-end space-x-3">
            <div className="flex-1 relative">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Share what's on your mind... I'm here to listen."
                className="w-full p-4 bg-gray-800/50 border border-purple-500/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 resize-none"
                disabled={isTyping}
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isTyping}
              className="w-12 h-12 bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 disabled:opacity-50 disabled:cursor-not-allowed rounded-full flex items-center justify-center transition-all"
            >
              <Send className="w-5 h-5 text-white" />
            </motion.button>
          </div>
          <p className="text-xs text-purple-400 mt-2 text-center">
            Your privacy is protected. This conversation is confidential and secure.
          </p>
          
          {/* Caring Support Banner */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-4 bg-gradient-to-r from-pink-900/30 to-purple-900/30 border border-pink-400/40 rounded-xl relative overflow-hidden"
          >
            {/* Floating Hearts Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-pink-300/20 text-sm"
                  style={{
                    left: `${(i * 30) % 100}%`,
                    top: `${(i * 25) % 100}%`,
                  }}
                  animate={{
                    y: [0, -10, 0],
                    scale: [1, 1.2, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{
                    duration: 2 + (i % 2),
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
              <div className="flex items-center mb-3">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="mr-2 text-lg"
                >
                  💝
                </motion.div>
                <p className="text-sm text-pink-200 font-semibold">Need caring support? Our team is here for you!</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <motion.div 
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="p-3 bg-pink-800/20 rounded-lg border border-pink-400/30 backdrop-blur-sm"
                >
                  <div className="flex items-center mb-2">
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      className="w-6 h-6 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full flex items-center justify-center mr-2"
                    >
                      <span className="text-xs">💖</span>
                    </motion.div>
                    <div>
                      <p className="text-pink-200 font-semibold text-sm">Anbarasi S</p>
                      <p className="text-pink-300 text-xs">Mental Health Advocate</p>
                    </div>
                  </div>
                  <div className="flex items-center text-pink-200 text-xs">
                    <span className="mr-1">🌟</span>
                    <span>Compassionate peer support</span>
                  </div>
                </motion.div>
                
                <motion.div 
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="p-3 bg-purple-800/20 rounded-lg border border-purple-400/30 backdrop-blur-sm"
                >
                  <div className="flex items-center mb-2">
                    <motion.div
                      animate={{ rotate: [0, -360] }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      className="w-6 h-6 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mr-2"
                    >
                      <span className="text-xs">💜</span>
                    </motion.div>
                    <div>
                      <p className="text-purple-200 font-semibold text-sm">Chandra Prasad S</p>
                      <p className="text-purple-300 text-xs">Wellness Counselor</p>
                    </div>
                  </div>
                  <div className="flex items-center text-purple-200 text-xs">
                    <span className="mr-1">🌸</span>
                    <span>Professional wellness guidance</span>
                  </div>
                </motion.div>
              </div>
              
              <motion.div
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="mt-3 text-center"
              >
                <p className="text-xs text-pink-300 flex items-center justify-center">
                  <span className="mr-1">💕</span>
                  You&apos;re never alone - we&apos;re here with love and care
                  <span className="ml-1">💕</span>
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Helpful Tips Sidebar */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="hidden lg:block w-80 bg-purple-900/20 backdrop-blur-sm border-l border-purple-500/20 p-6"
      >
        <h3 className="text-lg font-bold text-white mb-4">Quick Mental Health Tips</h3>
        <div className="space-y-4">
          {[
            {
              icon: "🧘",
              title: "Breathing Exercise",
              tip: "Try 4-7-8 breathing: Breathe in for 4, hold for 7, exhale for 8. Repeat 3-4 times."
            },
            {
              icon: "📝",
              title: "Journal Your Thoughts",
              tip: "Write down 3 things you're grateful for each day. It helps shift focus to positive aspects."
            },
            {
              icon: "🚶",
              title: "Take Short Breaks",
              tip: "Every 25 minutes of studying, take a 5-minute break. Your brain needs rest to function well."
            },
            {
              icon: "💤",
              title: "Sleep Well",
              tip: "Aim for 8-10 hours of sleep. Keep devices away 1 hour before bedtime for better rest."
            },
            {
              icon: "🥗",
              title: "Eat Mindfully",
              tip: "Balanced meals with fruits, vegetables, and proteins help stabilize mood and energy."
            },
            {
              icon: "👥",
              title: "Connect with Others",
              tip: "Talking to friends, family, or counselors can provide support and new perspectives."
            }
          ].map((tip, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-3 bg-purple-800/20 rounded-lg border border-purple-500/20"
            >
              <div className="flex items-start space-x-3">
                <span className="text-2xl">{tip.icon}</span>
                <div>
                  <h4 className="text-sm font-semibold text-purple-200 mb-1">{tip.title}</h4>
                  <p className="text-xs text-purple-300 leading-relaxed">{tip.tip}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-green-900/20 border border-green-500/30 rounded-lg">
          <h4 className="text-sm font-semibold text-green-300 mb-2">Remember:</h4>
          <p className="text-xs text-green-200 leading-relaxed">
            It&apos;s okay to not be okay. Seeking help is brave, not weak. You&apos;re not alone in this journey.
          </p>
        </div>
      </motion.div>
      </div>
    </div>
  );
};

export default ChatInterface;