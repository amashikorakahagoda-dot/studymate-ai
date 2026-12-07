'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { 
  BookOpen, Calendar, Clock, AlertCircle, CheckCircle, 
  ArrowLeft, Target 
} from 'lucide-react'

import Sidebar from '@/app/components/Sidebar'
import Navbar from '@/app/components/Navbar'

export default function AddSubject() {
  const [form, setForm] = useState({
    name: '', exam_date: '', difficulty: 'medium',
    weak_areas: '', daily_hours: 2
  })
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState('')
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setMsg('')
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return router.push('/login')

    const { error } = await supabase.from('subjects').insert({
      ...form, user_id: user.id
    })
    
    if (error) {
      setMsg(error.message)
      setLoading(false)
    } else {
      router.push('/dashboard')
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

        <main className="flex-1 p-6 md:p-10 flex justify-center items-start">
          <div className="w-full max-w-4xl">
            
            {/* Back Button & Title */}
            <div className="mb-8">
              <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-[#10B981] transition mb-4">
                <ArrowLeft size={16} /> Back to Dashboard
              </Link>
              <h2 className="text-3xl font-extrabold text-[#1A1C20]">Add New Subject</h2>
              <p className="text-gray-500 mt-2 font-medium">Enter your subject details to generate a personalized AI study plan.</p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100 space-y-8">
              
              {/* Subject Name */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Subject Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                    <BookOpen size={20} />
                  </div>
                  <input 
                    type="text" 
                    placeholder="e.g. Data Structures, Sinhala, ICT" 
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#10B981] focus:border-[#10B981] outline-none transition bg-gray-50 focus:bg-white text-gray-800 font-medium" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Exam Date */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Exam Date</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                      <Calendar size={20} />
                    </div>
                    <input 
                      type="date" 
                      required
                      value={form.exam_date}
                      onChange={(e) => setForm({ ...form, exam_date: e.target.value })}
                      className="w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#10B981] focus:border-[#10B981] outline-none transition bg-gray-50 focus:bg-white text-gray-800 font-medium" 
                    />
                  </div>
                </div>

                {/* Daily Hours */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Daily Study Hours</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                      <Clock size={20} />
                    </div>
                    <input 
                      type="number" 
                      min="1" max="12"
                      required
                      value={form.daily_hours}
                      onChange={(e) => setForm({ ...form, daily_hours: +e.target.value })}
                      className="w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#10B981] focus:border-[#10B981] outline-none transition bg-gray-50 focus:bg-white text-gray-800 font-medium" 
                    />
                  </div>
                </div>
              </div>

              {/* Difficulty */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Difficulty Level</label>
                <div className="grid grid-cols-3 gap-4">
                  {['easy', 'medium', 'hard'].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setForm({ ...form, difficulty: level })}
                      className={`py-3 rounded-xl border-2 font-bold capitalize transition-all ${
                        form.difficulty === level 
                          ? level === 'hard' ? 'border-red-500 bg-red-50 text-red-700' 
                            : level === 'medium' ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                            : 'border-[#10B981] bg-[#10B981]/10 text-[#059669]'
                          : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Weak Areas */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Weak Areas (Optional)</label>
                <div className="relative">
                  <div className="absolute top-4 left-4 pointer-events-none text-gray-400">
                    <Target size={20} />
                  </div>
                  <textarea 
                    placeholder="e.g. Recursion, Trees, Graphs. The AI will focus more on these."
                    value={form.weak_areas}
                    onChange={(e) => setForm({ ...form, weak_areas: e.target.value })}
                    className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#10B981] focus:border-[#10B981] outline-none transition bg-gray-50 focus:bg-white text-gray-800 font-medium h-32 resize-none" 
                  />
                </div>
              </div>

              {msg && (
                <div className="p-4 rounded-xl text-sm font-medium bg-red-50 text-red-700 border border-red-200 flex items-center gap-2">
                  <AlertCircle size={18} /> {msg}
                </div>
              )}

              <div className="pt-2">
                <button 
                  disabled={loading}
                  className="w-full bg-[#10B981] hover:bg-[#059669] text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-500/30 transition-all flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed transform hover:scale-[1.01]"
                >
                  {loading ? (
                    <>Saving...</>
                  ) : (
                    <><CheckCircle size={20} /> Save Subject & Go to Dashboard</>
                  )}
                </button>
              </div>

            </form>
          </div>
        </main>
      </div>
    </div>
  )
}