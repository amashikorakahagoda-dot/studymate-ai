'use client'
import { useState } from 'react'
import { 
  Bell, CheckCircle, Calendar, Clock, Sparkles, X, BookOpen
} from 'lucide-react'

import Sidebar from '@/app/components/Sidebar'
import Navbar from '@/app/components/Navbar'

export default function Notifications() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  const [notifications, setNotifications] = useState([
    { id: 1, type: 'exam', title: 'Exam Reminder', message: 'Your ICT exam is in 3 days. Time to revise!', time: '2 hours ago', read: false },
    { id: 2, type: 'ai', title: 'New Study Plan Generated', message: 'AI has successfully generated a new study plan for Sinhala.', time: '5 hours ago', read: false },
    { id: 3, type: 'task', title: 'Task Completed', message: 'You completed "Review foundational concepts". Keep it up!', time: '1 day ago', read: true },
    { id: 4, type: 'system', title: 'Welcome to StudyMate AI', message: 'Start by adding your first subject to generate a study plan.', time: '2 days ago', read: true },
  ])

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n))
  }

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id))
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'exam': return <Calendar size={20} className="text-orange-500" />
      case 'ai': return <Sparkles size={20} className="text-purple-500" />
      case 'task': return <CheckCircle size={20} className="text-[#10B981]" />
      default: return <Bell size={20} className="text-[#10B981]" />
    }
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
          
          <div className="mb-10 flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-extrabold text-[#1A1C20] flex items-center gap-3">
                <Bell size={32} className="text-[#10B981]" /> Notifications
              </h1>
              <p className="text-gray-500 mt-2 font-medium">Stay updated with your study progress and reminders.</p>
            </div>
            <span className="bg-[#10B981]/10 text-[#059669] font-bold px-4 py-2 rounded-xl text-sm border border-[#10B981]/20">
              {notifications.filter(n => !n.read).length} Unread
            </span>
          </div>

          <div className="space-y-4">
            {notifications.length === 0 ? (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-16 text-center">
                <div className="bg-gray-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Bell size={40} className="text-gray-300" />
                </div>
                <h3 className="text-2xl font-bold text-[#1A1C20] mb-2">All caught up!</h3>
                <p className="text-gray-500 font-medium">You have no new notifications.</p>
              </div>
            ) : (
              notifications.map((n) => (
                <div 
                  key={n.id} 
                  className={`bg-white rounded-2xl p-5 shadow-sm border flex gap-5 transition-all group ${
                    n.read ? 'border-gray-100 opacity-70' : 'border-[#10B981]/20 shadow-md'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    n.type === 'exam' ? 'bg-orange-50' : 
                    n.type === 'ai' ? 'bg-purple-50' : 
                    n.type === 'task' ? 'bg-[#10B981]/10' : 'bg-[#10B981]/10'
                  }`}>
                    {getIcon(n.type)}
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className={`font-bold text-[#1A1C20] ${!n.read && 'text-[#059669]'}`}>
                        {n.title}
                      </h3>
                      <span className="text-xs font-medium text-gray-400 flex items-center gap-1">
                        <Clock size={12} /> {n.time}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mt-1 font-medium">{n.message}</p>
                    
                    {!n.read && (
                      <button 
                        onClick={() => markAsRead(n.id)}
                        className="text-xs font-bold text-[#10B981] mt-3 hover:underline"
                      >
                        Mark as read
                      </button>
                    )}
                  </div>

                  <button 
                    onClick={() => deleteNotification(n.id)}
                    className="text-gray-300 hover:text-red-500 transition opacity-0 group-hover:opacity-100 self-start"
                  >
                    <X size={20} />
                  </button>
                </div>
              ))
            )}
          </div>

        </main>
      </div>
    </div>
  )
}