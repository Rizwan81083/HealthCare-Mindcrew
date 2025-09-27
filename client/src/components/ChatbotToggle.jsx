import { useState, forwardRef, useImperativeHandle } from 'react'
import { 
  ChatBubbleLeftRightIcon, 
  XMarkIcon,
  SparklesIcon
} from '@heroicons/react/24/outline'
import Chatbot from './Chatbot'

const ChatbotToggle = forwardRef((props, ref) => {
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [hasNewMessage, setHasNewMessage] = useState(true) // Show initial notification

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen)
    if (!isChatOpen) {
      setHasNewMessage(false) // Remove notification when chat is opened
    }
  }

  const openChat = () => {
    setIsChatOpen(true)
    setHasNewMessage(false)
  }

  useImperativeHandle(ref, () => ({
    openChat
  }))

  return (
    <>
      {/* Floating Toggle Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={toggleChat}
          className={`
            group relative p-4 rounded-2xl shadow-strong transition-all duration-300 hover:scale-110 active:scale-95
            ${isChatOpen 
              ? 'bg-neutral-600 dark:bg-neutral-700 text-white' 
              : 'bg-gradient-ocean text-white shadow-brand animate-glow'
            }
          `}
        >
          {/* Notification Badge */}
          {hasNewMessage && !isChatOpen && (
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-coral-500 rounded-full flex items-center justify-center animate-bounce">
              <span className="text-xs font-bold text-white">1</span>
            </div>
          )}

          {/* Icon */}
          <div className="relative">
            {isChatOpen ? (
              <XMarkIcon className="h-7 w-7 transition-transform group-hover:rotate-90" />
            ) : (
              <div className="flex items-center justify-center">
                <ChatBubbleLeftRightIcon className="h-7 w-7 transition-transform group-hover:scale-110" />
                <SparklesIcon className="absolute h-4 w-4 top-0 right-0 animate-pulse" />
              </div>
            )}
          </div>

          {/* Tooltip */}
          <div className="absolute bottom-full right-0 mb-3 px-3 py-2 bg-neutral-900 dark:bg-neutral-800 text-white text-sm rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
            {isChatOpen ? 'Close AI Assistant' : 'Chat with AI Assistant'}
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-neutral-900 dark:border-t-neutral-800" />
          </div>
        </button>

        {/* Floating Tips */}
        {!isChatOpen && (
          <div className="absolute bottom-full right-0 mb-4 max-w-sm">
            <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-medium border border-neutral-200 dark:border-neutral-700 p-4 animate-fade-in">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex-shrink-0">
                  <SparklesIcon className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-900 dark:text-white text-sm mb-1">
                    AI Health Assistant
                  </h4>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-3">
                    Get instant health insights, symptom guidance, and wellness tips!
                  </p>
                  <button
                    onClick={toggleChat}
                    className="btn-primary text-xs py-1.5 px-3"
                  >
                    Start Chat
                  </button>
                </div>
                <button
                  onClick={() => setHasNewMessage(false)}
                  className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300"
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Chatbot Component */}
      <Chatbot 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
      />
    </>
  )
})

ChatbotToggle.displayName = 'ChatbotToggle'

export default ChatbotToggle
