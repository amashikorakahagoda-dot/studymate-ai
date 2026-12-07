'use client'
import { useState } from 'react'
import { 
  HelpCircle, Mail, MessageSquare, ChevronDown, ChevronUp, 
  ExternalLink, BookOpen, Sparkles, Send, X, Search, CheckCircle
} from 'lucide-react'
import Sidebar from '@/app/components/Sidebar'
import Navbar from '@/app/components/Navbar'

export default function HelpCenter() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [chatMessages, setChatMessages] = useState<{role: string, text: string}[]>([
    { role: 'ai', text: 'Hello! I am your StudyMate AI Assistant. How can I help you today?' }
  ])
  const [chatLoading, setChatLoading] = useState(false)

  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const faqs = [
    { q: 'How does the AI generate my study plan?', a: 'Our AI analyzes your exam date, available study hours, and weak areas to create a personalized day-by-day schedule using Google Gemini.' },
    { q: 'Can I change my exam date later?', a: 'Yes, you can delete the subject and add it again with the new date, or update it directly from your dashboard for now.' },
    { q: 'Is my data secure?', a: 'Absolutely. We use Supabase with Row Level Security to ensure only you can access your personal study data.' },
    { q: 'How do I track my progress?', a: 'Simply tick the checkboxes on your Study Plan page. The Progress Chart will automatically update.' },
  ]

  async function handleChatSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!chatInput.trim()) return
    
    const userMsg = chatInput
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }])
    setChatInput('')
    setChatLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, subject: 'General Help & App Usage' })
      })
      const data = await res.json()
      setChatMessages(prev => [...prev, { role: 'ai', text: data.reply }])
    } catch (err) {
      setChatMessages(prev => [...prev, { role: 'ai', text: 'Sorry, I am having trouble connecting right now.' }])
    }
    setChatLoading(false)
  }

  function handleContactSubmit(e: React.FormEvent<HTMLFormElement>) {
    setFormStatus('submitting')
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex font-sans">
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        userName="Student" 
        userEmail="student@example.com" 
      />

      <div className={`flex-1 ${isSidebarOpen ? 'md:ml-64' : 'md:ml-20'} flex flex-col min-h-screen transition-all duration-300`}>
        <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        <main className="flex-1 p-6 md:p-10 max-w-4xl mx-auto w-full">
          
          <div className="text-center mb-12">
            <div className="bg-[#10B981]/10 text-[#10B981] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
              <HelpCircle size={40} />
            </div>
            <h1 className="text-4xl font-extrabold text-[#1A1C20] mb-4">How can we help you?</h1>
            <p className="text-gray-500 text-lg font-medium">Search our knowledge base or browse the FAQs below.</p>
          </div>

          <div className="relative max-w-xl mx-auto mb-12">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search for help articles..." 
              className="w-full pl-14 pr-4 py-4 bg-white border border-gray-200 rounded-2xl text-sm focus:ring-2 focus:ring-[#10B981] outline-none shadow-sm transition-all"
            />
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 mb-10">
            <h2 className="text-2xl font-bold text-[#1A1C20] mb-6 flex items-center gap-2">
              <BookOpen size={24} className="text-[#10B981]" /> Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-100 rounded-2xl overflow-hidden">
                  <button 
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex justify-between items-center p-5 text-left bg-gray-50 hover:bg-gray-100 transition font-bold text-gray-800"
                  >
                    {faq.q}
                    {openFaq === index ? <ChevronUp size={20} className="text-[#10B981]" /> : <ChevronDown size={20} className="text-gray-400" />}
                  </button>
                  {openFaq === index && (
                    <div className="p-5 text-gray-600 bg-white border-t border-gray-100 leading-relaxed font-medium">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-[#10B981]/10 text-[#10B981] p-3 rounded-xl">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-[#1A1C20] text-xl">Email Support</h3>
                  <p className="text-gray-500 text-sm font-medium">Send us a message directly.</p>
                </div>
              </div>

              {formStatus === 'success' ? (
                <div className="bg-[#10B981]/10 text-[#059669] p-6 rounded-2xl flex flex-col items-center justify-center text-center h-full">
                  <CheckCircle size={48} className="mb-4 text-[#10B981]" />
                  <h4 className="font-bold text-lg mb-2">Message Sent!</h4>
                  <p className="text-sm font-medium">We have received your message and will get back to you soon.</p>
                </div>
              ) : (
                <form 
                  action="https://formspree.io/f/mqpbkvja" 
                  method="POST" 
                  onSubmit={handleContactSubmit}
                  className="space-y-4"
                >
                  <div>
                    <input 
                      type="text" name="name" required placeholder="Your Name"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#10B981] outline-none bg-gray-50 focus:bg-white text-gray-800 font-medium"
                    />
                  </div>
                  <div>
                    <input 
                      type="email" name="email" required placeholder="Your Email"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#10B981] outline-none bg-gray-50 focus:bg-white text-gray-800 font-medium"
                    />
                  </div>
                  <div>
                    <textarea 
                      name="message" required placeholder="How can we help you?" rows={3}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#10B981] outline-none bg-gray-50 focus:bg-white text-gray-800 resize-none font-medium"
                    ></textarea>
                  </div>
                  
                  {formStatus === 'error' && (
                    <p className="text-red-500 text-sm font-bold">Something went wrong. Please try again.</p>
                  )}

                  <button 
                    type="submit" 
                    disabled={formStatus === 'submitting'}
                    className="w-full bg-[#10B981] hover:bg-[#059669] text-white font-bold py-3 rounded-xl shadow-lg shadow-emerald-500/20 transition flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {formStatus === 'submitting' ? 'Sending...' : <><Send size={18} /> Send Message</>}
                  </button>
                </form>
              )}
            </div>

            {/* Live AI Chat */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center hover:shadow-md transition group flex flex-col justify-center">
              <div className="bg-[#10B981]/10 text-[#10B981] w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <MessageSquare size={28} />
              </div>
              <h3 className="font-bold text-[#1A1C20] text-xl mb-2">Live AI Chat</h3>
              <p className="text-gray-500 text-sm mb-6 font-medium">Ask our AI assistant any question instantly.</p>
              <button 
                onClick={() => setIsChatOpen(true)}
                className="text-white font-bold bg-[#10B981] hover:bg-[#059669] transition inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl shadow-md shadow-emerald-500/20 w-full"
              >
                Start Chat <ExternalLink size={14} />
              </button>
            </div>
          </div>

        </main>
      </div>

      {isChatOpen && (
        <div className="fixed bottom-6 right-6 z-50">
          <div className="bg-white w-80 md:w-96 rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col" style={{ height: '500px' }}>
            <div className="bg-[#10B981] p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Sparkles size={18} /> <span className="font-bold">AI Help Assistant</span>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-white/80 hover:text-white">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-3 rounded-xl max-w-[80%] text-sm ${msg.role === 'user' ? 'bg-[#10B981] text-white rounded-br-none' : 'bg-white border border-gray-200 text-gray-700 rounded-bl-none'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {chatLoading && <div className="text-[#10B981] text-xs font-bold animate-pulse">AI is typing...</div>}
            </div>

            <form onSubmit={handleChatSubmit} className="p-3 bg-white border-t border-gray-100 flex gap-2">
              <input 
                type="text" placeholder="Ask a question..." value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 bg-gray-100 px-4 py-2 rounded-full text-sm outline-none focus:ring-2 focus:ring-[#10B981]"
              />
              <button type="submit" className="bg-[#10B981] text-white p-2 rounded-full hover:bg-[#059669]">
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}