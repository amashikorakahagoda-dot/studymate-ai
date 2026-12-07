'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { 
  BookOpen, LogOut, Plus, LayoutDashboard, Settings, 
  HelpCircle, User, ChevronLeft, ChevronRight,
  Bell, PieChart, Menu, X
} from 'lucide-react'
import { useState } from 'react'

export default function Sidebar({ isOpen, setIsOpen, userName, userEmail }: any) {
  const router = useRouter()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  async function logout() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <>
      {/* 🌟 Mobile Menu Button (උඩින් වම් පැත්තේ) */}
      <button 
        onClick={() => setIsMobileMenuOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md border border-gray-200 text-gray-700"
      >
        <Menu size={24} />
      </button>

      {/* 🌟 Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          onClick={() => setIsMobileMenuOpen(false)}
          className="md:hidden fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
        ></div>
      )}

      {/* 🌟 Sidebar (Desktop & Mobile) */}
      <aside className={`
        fixed h-full z-50 bg-[#1A1C20] text-gray-400 flex flex-col shadow-2xl transition-all duration-300 ease-in-out
        ${isOpen ? 'md:w-64' : 'md:w-20'}
        ${isMobileMenuOpen ? 'translate-x-0 w-64' : '-translate-x-full md:translate-x-0'}
      `}>
        
        {/* Header */}
        <div className="p-5 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="bg-[#10B981] p-2 rounded-lg text-white shadow-lg shadow-emerald-500/20 flex-shrink-0">
              <BookOpen size={20} />
            </div>
            {(isOpen || isMobileMenuOpen) && <h1 className="text-lg font-bold text-white tracking-wide whitespace-nowrap">StudyMate AI</h1>}
          </div>
          
          {/* Mobile Close Button */}
          <button onClick={() => setIsMobileMenuOpen(false)} className="md:hidden text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition">
            <X size={20} />
          </button>

          {/* Desktop Toggle Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="hidden md:block text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition">
            {isOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button>
        </div>
        
        {/* Menu */}
        <nav className="flex-1 p-4 space-y-2 mt-2 overflow-y-auto overflow-x-hidden">
          {(isOpen || isMobileMenuOpen) && <p className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Main Menu</p>}
          
          <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center gap-3 ${(isOpen || isMobileMenuOpen) ? 'px-4' : 'justify-center'} py-3 rounded-xl font-semibold bg-[#10B981] text-white shadow-lg shadow-emerald-500/20 transition-all`}>
            <LayoutDashboard size={20} className="flex-shrink-0" /> 
            {(isOpen || isMobileMenuOpen) && <span>Dashboard</span>}
          </Link>
          
          <Link href="/add-subject" onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center gap-3 ${(isOpen || isMobileMenuOpen) ? 'px-4' : 'justify-center'} py-3 rounded-xl font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-all`}>
            <Plus size={20} className="flex-shrink-0" /> 
            {(isOpen || isMobileMenuOpen) && <span>Add Subject</span>}
          </Link>

          <Link href="/analytics" onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center gap-3 ${(isOpen || isMobileMenuOpen) ? 'px-4' : 'justify-center'} py-3 rounded-xl font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-all`}>
            <PieChart size={20} className="flex-shrink-0" /> 
            {(isOpen || isMobileMenuOpen) && <span>Analytics</span>}
          </Link>
          
          <Link href="/notifications" onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center gap-3 ${(isOpen || isMobileMenuOpen) ? 'px-4' : 'justify-center'} py-3 rounded-xl font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-all`}>
            <Bell size={20} className="flex-shrink-0" /> 
            {(isOpen || isMobileMenuOpen) && <span>Notifications</span>}
          </Link>

          {(isOpen || isMobileMenuOpen) && <p className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-wider mt-6 mb-2">Support</p>}
          
          <Link href="/help" onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center gap-3 ${(isOpen || isMobileMenuOpen) ? 'px-4' : 'justify-center'} py-3 rounded-xl font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-all`}>
            <HelpCircle size={20} className="flex-shrink-0" /> 
            {(isOpen || isMobileMenuOpen) && <span>Help Center</span>}
          </Link>
          
          <Link href="/settings" onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center gap-3 ${(isOpen || isMobileMenuOpen) ? 'px-4' : 'justify-center'} py-3 rounded-xl font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-all`}>
            <Settings size={20} className="flex-shrink-0" /> 
            {(isOpen || isMobileMenuOpen) && <span>Settings</span>}
          </Link>
        </nav>

        {/* Profile & Logout */}
        <div className="p-4 border-t border-white/5">
          <div className={`flex items-center ${(isOpen || isMobileMenuOpen) ? 'gap-3' : 'justify-center'} mb-4 p-2 rounded-xl hover:bg-white/5 transition cursor-pointer`}>
            <div className="bg-[#10B981] text-white p-2 rounded-full flex-shrink-0">
              <User size={18} />
            </div>
            {(isOpen || isMobileMenuOpen) && (
              <div className="overflow-hidden">
                <p className="text-sm font-bold text-white truncate">{userName}</p>
                <p className="text-[11px] text-gray-500 truncate">{userEmail}</p>
              </div>
            )}
          </div>

          <button onClick={logout} className={`flex items-center gap-3 ${(isOpen || isMobileMenuOpen) ? 'px-4' : 'justify-center'} text-red-400 hover:bg-red-500/10 w-full py-3 rounded-xl font-medium transition-all`}>
            <LogOut size={20} className="flex-shrink-0" /> 
            {(isOpen || isMobileMenuOpen) && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  )
}