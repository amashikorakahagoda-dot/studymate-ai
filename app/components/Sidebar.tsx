'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { 
  BookOpen, LogOut, Plus, LayoutDashboard, Settings, 
  TrendingUp, HelpCircle, User, ChevronLeft, ChevronRight,
  Bell, PieChart
} from 'lucide-react'

export default function Sidebar({ isOpen, setIsOpen, userName, userEmail }: any) {
  const router = useRouter()

  async function logout() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <aside className={`${isOpen ? 'w-64' : 'w-20'} bg-[#1A1C20] text-gray-400 hidden md:flex flex-col fixed h-full z-20 shadow-2xl transition-all duration-300 ease-in-out`}>
      
      {/* Header */}
      <div className="p-5 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="bg-[#10B981] p-2 rounded-lg text-white shadow-lg shadow-emerald-500/20 flex-shrink-0">
            <BookOpen size={20} />
          </div>
          {isOpen && <h1 className="text-lg font-bold text-white tracking-wide whitespace-nowrap">StudyMate AI</h1>}
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition">
          {isOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
        </button>
      </div>
      
      {/* Menu */}
      <nav className="flex-1 p-4 space-y-2 mt-2 overflow-y-auto overflow-x-hidden">
        {isOpen && <p className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Main Menu</p>}
        
        <Link href="/dashboard" className={`flex items-center gap-3 ${isOpen ? 'px-4' : 'justify-center'} py-3 rounded-xl font-semibold bg-[#10B981] text-white shadow-lg shadow-emerald-500/20 transition-all`}>
          <LayoutDashboard size={20} className="flex-shrink-0" /> 
          {isOpen && <span>Dashboard</span>}
        </Link>
        
        <Link href="/add-subject" className={`flex items-center gap-3 ${isOpen ? 'px-4' : 'justify-center'} py-3 rounded-xl font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-all`}>
          <Plus size={20} className="flex-shrink-0" /> 
          {isOpen && <span>Add Subject</span>}
        </Link>

        <Link href="/analytics" className={`flex items-center gap-3 ${isOpen ? 'px-4' : 'justify-center'} py-3 rounded-xl font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-all`}>
          <PieChart size={20} className="flex-shrink-0" /> 
          {isOpen && <span>Analytics</span>}
        </Link>
        
        <Link href="/notifications" className={`flex items-center gap-3 ${isOpen ? 'px-4' : 'justify-center'} py-3 rounded-xl font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-all`}>
          <Bell size={20} className="flex-shrink-0" /> 
          {isOpen && <span>Notifications</span>}
        </Link>

        {isOpen && <p className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-wider mt-6 mb-2">Support</p>}
        
        <Link href="/help" className={`flex items-center gap-3 ${isOpen ? 'px-4' : 'justify-center'} py-3 rounded-xl font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-all`}>
          <HelpCircle size={20} className="flex-shrink-0" /> 
          {isOpen && <span>Help Center</span>}
        </Link>
        
        <Link href="/settings" className={`flex items-center gap-3 ${isOpen ? 'px-4' : 'justify-center'} py-3 rounded-xl font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-all`}>
          <Settings size={20} className="flex-shrink-0" /> 
          {isOpen && <span>Settings</span>}
        </Link>
      </nav>

      {/* Profile & Logout */}
      <div className="p-4 border-t border-white/5">
        <div className={`flex items-center ${isOpen ? 'gap-3' : 'justify-center'} mb-4 p-2 rounded-xl hover:bg-white/5 transition cursor-pointer`}>
          <div className="bg-[#10B981] text-white p-2 rounded-full flex-shrink-0">
            <User size={18} />
          </div>
          {isOpen && (
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-white truncate">{userName}</p>
              <p className="text-[11px] text-gray-500 truncate">{userEmail}</p>
            </div>
          )}
        </div>

        <button onClick={logout} className={`flex items-center gap-3 ${isOpen ? 'px-4' : 'justify-center'} text-red-400 hover:bg-red-500/10 w-full py-3 rounded-xl font-medium transition-all`}>
          <LogOut size={20} className="flex-shrink-0" /> 
          {isOpen && <span>Logout</span>}
        </button>
      </div>
    </aside>
  )
}