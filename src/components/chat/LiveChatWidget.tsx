'use client'

import { useState, useRef, useEffect } from 'react'
import { useAdmin } from '@/context/AdminContext'
import {
  MessageCircle,
  X,
  Send,
  Minimize2,
  User,
} from 'lucide-react'

export default function LiveChatWidget() {
  const { conversations, addConversation, addChatMessage } = useAdmin()
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [visitorName, setVisitorName] = useState('')
  const [visitorEmail, setVisitorEmail] = useState('')
  const [message, setMessage] = useState('')
  const [hasStartedChat, setHasStartedChat] = useState(false)
  const [conversationId, setConversationId] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Get current conversation
  const currentConversation = conversationId 
    ? conversations.find(c => c.id === conversationId) 
    : null

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [currentConversation?.messages])

  const handleStartChat = (e: React.FormEvent) => {
    e.preventDefault()
    if (!visitorName.trim()) return

    const newConversationId = `conv-${Date.now()}`
    const visitorId = `visitor-${Date.now()}`

    addConversation({
      id: newConversationId,
      visitorId,
      visitorName: visitorName.trim(),
      visitorEmail: visitorEmail.trim() || undefined,
      messages: [],
      status: 'active',
      startedAt: new Date().toISOString(),
      lastMessageAt: new Date().toISOString(),
    })

    setConversationId(newConversationId)
    setHasStartedChat(true)
  }

  const handleSendMessage = () => {
    if (!message.trim() || !conversationId) return

    addChatMessage(conversationId, message.trim(), false, visitorName)
    setMessage('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  // Don't render on admin pages
  if (typeof window !== 'undefined' && window.location.pathname.startsWith('/admin')) {
    return null
  }

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-br from-primary-600 to-primary-700 text-white rounded-full shadow-lg shadow-primary-500/30 flex items-center justify-center hover:scale-110 transition-transform"
        >
          <MessageCircle size={28} />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className={`fixed bottom-6 right-6 z-50 w-[360px] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden transition-all ${
            isMinimized ? 'h-14' : 'h-[500px]'
          }`}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-4 py-3 flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <MessageCircle size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Chat with Us</h3>
                <p className="text-xs text-primary-200">
                  {hasStartedChat ? 'We typically reply in minutes' : 'Start a conversation'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <Minimize2 size={18} />
              </button>
              <button
                onClick={() => {
                  setIsOpen(false)
                  setIsMinimized(false)
                }}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {!hasStartedChat ? (
                /* Start Chat Form */
                <div className="p-4 h-[calc(100%-56px)] overflow-y-auto">
                  <div className="text-center mb-6 pt-4">
                    <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <User size={32} className="text-primary-600" />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-1">Welcome to Nahem Academy!</h4>
                    <p className="text-sm text-gray-600">
                      Have questions? We&apos;re here to help. Start a chat with us.
                    </p>
                  </div>

                  <form onSubmit={handleStartChat} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={visitorName}
                        onChange={(e) => setVisitorName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email (optional)
                      </label>
                      <input
                        type="email"
                        value={visitorEmail}
                        onChange={(e) => setVisitorEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-xl hover:from-primary-700 hover:to-primary-800 transition-all text-sm"
                    >
                      Start Chat
                    </button>
                  </form>

                  <div className="mt-6 p-3 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-500 text-center">
                      By starting a chat, you agree to our privacy policy
                    </p>
                  </div>
                </div>
              ) : (
                /* Chat Messages */
                <>
                  <div className="h-[calc(100%-120px)] overflow-y-auto p-4 space-y-3 bg-gray-50">
                    {/* Welcome Message */}
                    <div className="flex justify-start">
                      <div className="max-w-[80%] bg-white border border-gray-200 rounded-2xl rounded-bl-md px-4 py-2.5">
                        <p className="text-sm text-gray-700">
                          Hi {visitorName}! 👋 Welcome to Nahem Academy. How can we help you today?
                        </p>
                        <p className="text-xs text-gray-400 mt-1">Just now</p>
                      </div>
                    </div>

                    {currentConversation?.messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.isAdmin ? 'justify-start' : 'justify-end'}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
                            msg.isAdmin
                              ? 'bg-white border border-gray-200 rounded-bl-md'
                              : 'bg-primary-600 text-white rounded-br-md'
                          }`}
                        >
                          {msg.isAdmin && (
                            <p className="text-xs font-medium text-primary-600 mb-1">Admin</p>
                          )}
                          <p className={`text-sm ${msg.isAdmin ? 'text-gray-700' : 'text-white'}`}>
                            {msg.message}
                          </p>
                          <p className={`text-xs mt-1 ${msg.isAdmin ? 'text-gray-400' : 'text-primary-200'}`}>
                            {formatTime(msg.timestamp)}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Message Input */}
                  <div className="p-3 border-t border-gray-100 bg-white">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Type a message..."
                        className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                      />
                      <button
                        onClick={handleSendMessage}
                        disabled={!message.trim()}
                        className="p-2.5 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Send size={18} />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      )}
    </>
  )
}
