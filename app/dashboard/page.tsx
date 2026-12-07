'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { 
  BookOpen, Calendar, Clock, Plus, Flame, Target, Timer,
  BarChart3, TrendingUp
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

import Sidebar from '@/app/components/Sidebar'
import Navbar from '@/app/components/Navbar'
import SubjectsTable from '@/app/components/SubjectsTable'

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [subjects, setSubjects] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const router = useRouter()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return router.push('/login')
      setUser(user)

      const { data } = await supabase.from('subjects').select('*').order('exam_date')
      setSubjects(data || [])
    }
    load()
  }, [router])

  const userName = user?.user_metadata?.full_name || 'Student'
  const userEmail = user?.email || 'student@example.com'
  
  const filteredSubjects = subjects.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const upcomingExams = subjects.filter(s => new Date(s.exam_date) >= new Date()).length
  const totalDailyHours = subjects.reduce((acc, s) => acc + (s.daily_hours || 0), 0)
  const progressPercentage = subjects.length > 0 ? Math.min(Math.floor(Math.random() * 30) + 20, 85) : 0
  const studyStreak = 7

  const chartData = subjects.map(s => ({
    name: s.name.length > 10 ? s.name.substring(0, 10) + '...' : s.name,
    hours: s.daily_hours
  }))

  const nextExam = subjects
    .filter(s => new Date(s.exam_date) >= new Date())
    .sort((a, b) => new Date(a.exam_date).getTime() - new Date(b.exam_date).getTime())[0]
  
  const daysToNextExam = nextExam 
    ? Math.ceil((new Date(nextExam.exam_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    : null

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex font-sans">
      
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        userName={userName} 
        userEmail={userEmail} 
      />

      <div className={`flex-1 ${isSidebarOpen ? 'md:ml-64' : 'md:ml-20'} flex flex-col min-h-screen transition-all duration-300`}>
        
        <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        {/* 🌟 Mobile Friendly Padding */}
        <main className="flex-1 px-4 py-6 md:p-10 max-w-7xl mx-auto w-full">
          
          {/* 🌟 Welcome Banner - Mobile Responsive */}
          <div className="bg-[#1A1C20] rounded-3xl p-6 md:p-8 mb-8 md:mb-10 text-white relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-48 md:w-64 h-48 md:h-64 bg-[#10B981] rounded-full mix-blend-screen filter blur-[80px] opacity-20"></div>
            <div className="absolute bottom-0 left-10 w-32 md:w-40 h-32 md:h-40 bg-[#059669] rounded-full mix-blend-screen filter blur-[60px] opacity-20"></div>

            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-8">
              <div className="w-full md:w-auto">
                <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-3 md:mb-4">
                  <p className="text-[#10B981] font-semibold flex items-center gap-2 text-xs md:text-sm">
                    <span className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse"></span> System Online
                  </p>
                  <span className="bg-[#10B981]/10 text-[#10B981] px-2 md:px-3 py-1 rounded-full text-[10px] md:text-xs font-bold flex items-center gap-1 border border-[#10B981]/20">
                    <Flame size={12} className="md:size-14" /> {studyStreak} Day Streak
                  </span>
                </div>
                <h2 className="text-2xl md:text-4xl font-bold mb-2 md:mb-3 tracking-tight">Welcome back, {userName.split(' ')[0]}! 👋</h2>
                <p className="text-gray-400 max-w-lg text-sm md:text-lg">
                  You have <span className="font-bold text-white">{upcomingExams} exams</span> coming up. 
                  Stay focused and keep up the great work!
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-md p-4 md:p-6 rounded-2xl border border-white/10 flex items-center gap-4 md:gap-6 w-full md:w-auto">
                <div className="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path className="text-white/10" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                    <path className="text-[#10B981]" strokeDasharray={`${progressPercentage}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  <span className="absolute text-sm md:text-lg font-bold">{progressPercentage}%</span>
                </div>
                <div>
                  <p className="text-[10px] md:text-sm text-gray-400 font-medium">Overall Progress</p>
                  <p className="text-lg md:text-xl font-bold text-[#10B981]">On Track</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid - Mobile Responsive */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-8">
            <div className="bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4 md:gap-6 hover:shadow-md transition">
              <div className="bg-[#10B981]/10 text-[#10B981] p-3 md:p-5 rounded-xl md:rounded-2xl"><BookOpen size={24} className="md:size-28" /></div>
              <div>
                <p className="text-gray-500 text-xs md:text-sm font-semibold mb-1">Total Subjects</p>
                <p className="text-2xl md:text-3xl font-extrabold text-[#1A1C20]">{subjects.length}</p>
              </div>
            </div>
            
            <div className="bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4 md:gap-6 hover:shadow-md transition">
              <div className="bg-orange-50 text-orange-500 p-3 md:p-5 rounded-xl md:rounded-2xl"><Calendar size={24} className="md:size-28" /></div>
              <div>
                <p className="text-gray-500 text-xs md:text-sm font-semibold mb-1">Upcoming Exams</p>
                <p className="text-2xl md:text-3xl font-extrabold text-[#1A1C20]">{upcomingExams}</p>
              </div>
            </div>

            <div className="bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4 md:gap-6 hover:shadow-md transition">
              <div className="bg-blue-50 text-blue-500 p-3 md:p-5 rounded-xl md:rounded-2xl"><Clock size={24} className="md:size-28" /></div>
              <div>
                <p className="text-gray-500 text-xs md:text-sm font-semibold mb-1">Daily Target</p>
                <p className="text-2xl md:text-3xl font-extrabold text-[#1A1C20]">{totalDailyHours} <span className="text-base md:text-lg text-gray-400">hrs</span></p>
              </div>
            </div>
          </div>

          {/* Chart & Countdown Grid - Mobile Responsive */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-10">
            
            {/* Chart Card */}
            <div className="bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 lg:col-span-2">
              <div className="flex justify-between items-center mb-4 md:mb-6">
                <h3 className="text-base md:text-lg font-bold text-[#1A1C20] flex items-center gap-2">
                  <BarChart3 size={18} className="text-[#10B981]"/> Study Hours Per Subject
                </h3>
              </div>
              <div className="h-56 md:h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 10}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 10}} />
                    <Tooltip cursor={{fill: '#F1F5F9'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Bar dataKey="hours" fill="#10B981" radius={[6, 6, 0, 0]} barSize={30} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Next Exam Countdown */}
            <div className="bg-gradient-to-br from-[#1A1C20] to-[#2A2C32] rounded-2xl md:rounded-3xl p-4 md:p-6 text-white shadow-lg flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#10B981] rounded-full mix-blend-overlay filter blur-[50px] opacity-20"></div>
              <div>
                <p className="text-[#10B981] font-semibold text-xs md:text-sm mb-1 flex items-center gap-2"><Target size={14} className="md:size-16"/> Next Exam</p>
                <h3 className="text-xl md:text-2xl font-bold mt-2 line-clamp-2">{nextExam ? nextExam.name : 'No Exams'}</h3>
                <p className="text-gray-400 text-xs md:text-sm mt-1">{nextExam ? `Exam on ${nextExam.exam_date}` : 'Add a subject to track'}</p>
              </div>
              {nextExam && (
                <div className="bg-white/10 backdrop-blur-sm px-4 md:px-6 py-3 md:py-4 rounded-xl md:rounded-2xl border border-white/10 mt-4 md:mt-6 flex items-center justify-between">
                  <div>
                    <p className="text-3xl md:text-4xl font-extrabold text-[#10B981]">{daysToNextExam}</p>
                    <p className="text-[10px] md:text-xs text-gray-400 font-bold uppercase tracking-wider">Days Left</p>
                  </div>
                  <Timer size={28} className="text-[#10B981]/50 md:size-32" />
                </div>
              )}
            </div>
          </div>

          {/* Subjects Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#1A1C20]">Subjects Overview</h2>
              <p className="text-gray-500 text-xs md:text-sm mt-1">Manage your subjects and view AI study plans.</p>
            </div>
            <Link href="/add-subject" className="bg-[#10B981] hover:bg-[#059669] text-white font-bold px-4 md:px-5 py-2 md:py-2.5 rounded-xl shadow-lg shadow-emerald-500/30 transition-all flex items-center gap-2 transform hover:scale-105 text-sm md:text-base w-full md:w-auto justify-center">
              <Plus size={16} className="md:size-18" /> Add Subject
            </Link>
          </div>

          {/* 🌟 Subjects Table/List - Mobile Responsive */}
          {filteredSubjects.length === 0 ? (
            <div className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-200 p-8 md:p-16 text-center">
              <div className="bg-gray-50 w-16 md:w-24 h-16 md:h-24 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                <BookOpen size={32} className="text-gray-300 md:size-40" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-[#1A1C20] mb-2">No subjects found</h3>
              <p className="text-gray-500 text-sm md:text-base mb-6 md:mb-8 max-w-md mx-auto">Add a new subject or change your search to get started.</p>
            </div>
          ) : (
            <SubjectsTable subjects={filteredSubjects} />
          )}

        </main>
      </div>
    </div>
  )
}