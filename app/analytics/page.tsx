'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts'
import { 
  TrendingUp, BookOpen, Clock, Target
} from 'lucide-react'

import Sidebar from '@/app/components/Sidebar'
import Navbar from '@/app/components/Navbar'

export default function Analytics() {
  const [user, setUser] = useState<any>(null)
  const [subjects, setSubjects] = useState<any[]>([])
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const router = useRouter()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return router.push('/login')
      setUser(user)

      const { data } = await supabase.from('subjects').select('*')
      setSubjects(data || [])
    }
    load()
  }, [router])

  const barData = subjects.map(s => ({
    name: s.name.length > 10 ? s.name.substring(0, 10) + '...' : s.name,
    hours: s.daily_hours
  }))

  const difficultyData = [
    { name: 'Easy', value: subjects.filter(s => s.difficulty === 'easy').length, color: '#10B981' },
    { name: 'Medium', value: subjects.filter(s => s.difficulty === 'medium').length, color: '#F59E0B' },
    { name: 'Hard', value: subjects.filter(s => s.difficulty === 'hard').length, color: '#EF4444' },
  ].filter(d => d.value > 0)

  const lineData = [
    { day: 'Mon', hours: 3 }, { day: 'Tue', hours: 4 }, { day: 'Wed', hours: 2 },
    { day: 'Thu', hours: 5 }, { day: 'Fri', hours: 4 }, { day: 'Sat', hours: 6 }, { day: 'Sun', hours: 3 }
  ]

  const totalHours = subjects.reduce((acc, s) => acc + (s.daily_hours || 0), 0)

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex font-sans">
      
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        userName={user?.user_metadata?.full_name || 'Student'} 
        userEmail={user?.email || 'student@example.com'} 
      />

      <div className={`flex-1 ${isSidebarOpen ? 'md:ml-64' : 'md:ml-20'} flex flex-col min-h-screen transition-all duration-300`}>
        
        <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full">
          
          <div className="mb-10">
            <h1 className="text-3xl font-extrabold text-[#1A1C20] flex items-center gap-3">
              <TrendingUp size={32} className="text-[#10B981]" /> Analytics Overview
            </h1>
            <p className="text-gray-500 mt-2 font-medium">Track your study patterns and performance metrics.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-5">
              <div className="bg-[#10B981]/10 text-[#10B981] p-4 rounded-2xl"><BookOpen size={24} /></div>
              <div>
                <p className="text-gray-500 text-sm font-semibold mb-1">Active Subjects</p>
                <p className="text-2xl font-bold text-[#1A1C20]">{subjects.length}</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-5">
              <div className="bg-purple-50 text-purple-600 p-4 rounded-2xl"><Clock size={24} /></div>
              <div>
                <p className="text-gray-500 text-sm font-semibold mb-1">Total Daily Hours</p>
                <p className="text-2xl font-bold text-[#1A1C20]">{totalHours} hrs</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-5">
              <div className="bg-orange-50 text-orange-500 p-4 rounded-2xl"><Target size={24} /></div>
              <div>
                <p className="text-gray-500 text-sm font-semibold mb-1">Completion Rate</p>
                <p className="text-2xl font-bold text-[#1A1C20]">78%</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            
            {/* Bar Chart */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-[#1A1C20] mb-6">Study Hours by Subject</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} />
                    <Tooltip cursor={{fill: '#F1F5F9'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Bar dataKey="hours" fill="#10B981" radius={[6, 6, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Pie Chart */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center">
              <h3 className="text-lg font-bold text-[#1A1C20] mb-6 w-full text-left">Difficulty Distribution</h3>
              <div className="h-72 w-full flex justify-center">
                {difficultyData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={difficultyData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={50} paddingAngle={5} label>
                        {difficultyData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-gray-400 font-medium">No subjects added yet.</p>
                )}
              </div>
            </div>

            {/* Line Chart */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 lg:col-span-2">
              <h3 className="text-lg font-bold text-[#1A1C20] mb-6">Weekly Study Trend (Hours)</h3>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={lineData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Line type="monotone" dataKey="hours" stroke="#10B981" strokeWidth={4} dot={{r: 6, fill: '#10B981', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 8}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  )
}