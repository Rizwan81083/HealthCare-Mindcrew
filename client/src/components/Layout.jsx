import { Outlet } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import ChatbotToggle from './ChatbotToggle'

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const chatbotRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleOpenChat = () => {
    if (chatbotRef.current) {
      chatbotRef.current.openChat()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-brand-50/30 dark:from-neutral-950 dark:via-neutral-900 dark:to-brand-950/50">
      {/* Top Navigation */}
      <Navbar 
        onMenuClick={() => setSidebarOpen(true)} 
        isScrolled={isScrolled}
      />

      {/* Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        onOpenChat={handleOpenChat}
      />

      {/* Main Content Area */}
      <div className="lg:pl-80">
        <main className="relative">
          {/* Floating content container */}
          <div className="container-fluid py-8 space-y-8">
            <div className="animate-fade-in">
              <Outlet />
            </div>
          </div>

          {/* Background Decorations */}
          <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-brand-200/20 to-transparent rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-coral-200/20 to-transparent rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-sage-200/10 to-transparent rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
          </div>
        </main>
      </div>

      {/* AI Chatbot */}
      <ChatbotToggle ref={chatbotRef} />
    </div>
  )
}

export default Layout