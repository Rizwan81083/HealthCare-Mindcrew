import { useState, useRef, useEffect } from 'react'
import { 
  XMarkIcon, 
  PaperAirplaneIcon, 
  SparklesIcon,
  ChatBubbleLeftRightIcon,
  HeartIcon,
  LightBulbIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline'
import { useAuth } from '../contexts/AuthContext'

const Chatbot = ({ isOpen, onClose }) => {
  const { user } = useAuth()
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: `Hi ${user?.name?.split(' ')[0] || 'there'}! 👋 I'm your AI health assistant. I can help you understand symptoms, provide health tips, or answer questions about your wellness journey.`,
      timestamp: new Date(),
      suggestions: ['Ask about symptoms', 'Health tips', 'Emergency guidance']
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const quickResponses = [
    { text: "What's my health score?", icon: HeartIcon },
    { text: "Symptom guidance", icon: LightBulbIcon },
    { text: "Emergency help", icon: ExclamationTriangleIcon },
    { text: "Health tips", icon: SparklesIcon }
  ]

  const generateBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase()
    
    // Health-specific responses
    if (message.includes('symptom') || message.includes('pain') || message.includes('hurt')) {
      return {
        content: "I understand you're experiencing symptoms. While I can provide general guidance, it's important to consult with healthcare professionals for proper diagnosis. Would you like me to help you log this symptom or provide some general wellness tips?",
        suggestions: ['Log new symptom', 'General wellness tips', 'When to see a doctor']
      }
    }
    
    if (message.includes('emergency') || message.includes('urgent') || message.includes('severe')) {
      return {
        content: "⚠️ If this is a medical emergency, please call emergency services immediately (911). For severe symptoms, seek immediate medical attention. I'm here to help with general health tracking and wellness guidance.",
        suggestions: ['Call 911', 'Find nearest hospital', 'Non-emergency guidance']
      }
    }
    
    if (message.includes('health score') || message.includes('score')) {
      return {
        content: "Your current health score is calculated based on your symptom patterns, frequency, and trends. It's currently at 87/100 - that's great! This score considers your recent symptom logs and overall health patterns.",
        suggestions: ['View detailed report', 'Improve my score', 'What affects my score?']
      }
    }
    
    if (message.includes('tip') || message.includes('advice') || message.includes('help')) {
      return {
        content: "Here are some evidence-based health tips: 💧 Stay hydrated (8+ glasses daily), 🚶‍♀️ Get 30 minutes of movement, 😴 Prioritize 7-9 hours of sleep, 🥗 Eat colorful, nutritious foods, and 🧘‍♀️ practice stress management. What area would you like to focus on?",
        suggestions: ['Hydration tips', 'Exercise guidance', 'Sleep improvement', 'Stress management']
      }
    }
    
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return {
        content: `Hello! I'm your AI health assistant, always here to help with your wellness journey. How can I support your health today?`,
        suggestions: ['Check my health trends', 'Log symptoms', 'Get health tips']
      }
    }
    
    // Default response
    return {
      content: "I'm here to help with your health and wellness questions! I can assist with symptom tracking, provide health tips, help interpret your health data, or guide you on when to seek medical care. What would you like to know?",
      suggestions: ['Symptom guidance', 'Health tips', 'Data insights', 'Emergency info']
    }
  }

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse = generateBotResponse(inputMessage)
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: botResponse.content,
        timestamp: new Date(),
        suggestions: botResponse.suggestions
      }
      
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1000 + Math.random() * 1000)
  }

  const handleQuickResponse = (responseText) => {
    setInputMessage(responseText)
    setTimeout(() => handleSendMessage(), 100)
  }

  const handleSuggestionClick = (suggestion) => {
    setInputMessage(suggestion)
    setTimeout(() => handleSendMessage(), 100)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end p-4 lg:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-neutral-900/20 backdrop-blur-sm lg:hidden"
        onClick={onClose}
      />
      
      {/* Chat Window */}
      <div className="relative w-full max-w-md h-[600px] lg:h-[700px] flex flex-col card-elevated animate-slide-up">
        {/* Header */}
        <div className="card-header rounded-t-3xl bg-gradient-ocean text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-white/20 backdrop-blur-sm">
                <SparklesIcon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">AI Health Assistant</h3>
                <p className="text-xs text-white/80">Always here to help</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-white/20 transition-colors"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                {message.type === 'bot' && (
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-1.5 rounded-lg bg-brand-100 dark:bg-brand-900/30">
                      <SparklesIcon className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                    </div>
                    <span className="text-xs text-neutral-500 dark:text-neutral-400">
                      AI Assistant
                    </span>
                  </div>
                )}
                
                <div
                  className={`px-4 py-3 rounded-2xl ${
                    message.type === 'user'
                      ? 'bg-gradient-sunset text-white'
                      : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>

                {message.suggestions && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {message.suggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="px-3 py-1.5 text-xs rounded-full bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 hover:bg-brand-100 dark:hover:bg-brand-900/30 transition-colors"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-1 text-xs text-neutral-400 dark:text-neutral-500">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 rounded-lg bg-brand-100 dark:bg-brand-900/30">
                  <SparklesIcon className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                </div>
                <span className="text-xs text-neutral-500 dark:text-neutral-400">
                  AI Assistant is thinking...
                </span>
              </div>
              <div className="px-4 py-3 rounded-2xl bg-neutral-100 dark:bg-neutral-800">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Responses */}
        <div className="px-4 py-2 border-t border-neutral-200 dark:border-neutral-700">
          <div className="flex gap-2 overflow-x-auto scrollbar-thin">
            {quickResponses.map((response, index) => (
              <button
                key={index}
                onClick={() => handleQuickResponse(response.text)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors whitespace-nowrap text-sm"
              >
                <response.icon className="h-4 w-4" />
                {response.text}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="card-footer rounded-b-3xl">
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <textarea
                ref={inputRef}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about your health..."
                className="input resize-none min-h-[44px] max-h-24 py-3"
                rows={1}
              />
            </div>
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isTyping}
              className="btn-primary p-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <PaperAirplaneIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Chatbot
