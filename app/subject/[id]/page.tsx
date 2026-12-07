'use client'
import { useEffect, useState, useRef, Suspense } from 'react'
import { supabase } from '@/lib/supabase'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { 
  BookOpen, Calendar, Clock, ArrowLeft, Sparkles, CheckCircle2, Circle, 
  MessageSquare, Send, Printer, Play, Pause, Flame, Target, TrendingUp, X
} from 'lucide-react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

import Sidebar from '@/app/components/Sidebar'
import Navbar from '@/app/components/Navbar'

function SubjectDetailContent() {
  const params = useParams()
  const id = params.id as string
  const router = useRouter()
  
  const [subject, setSubject] = useState<any>(null)
  const [tasks, setTasks] = useState<any[]>([])
  const [generating, setGenerating] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  const [isChatOpen, setIsChatOpen] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [chatMessages, setChatMessages] = useState<{role: string, text: string}[]>([
    { role: 'ai', text: 'Hi! I am your AI Study Buddy. Need help understanding a topic? Just ask!' }
  ])
  const [chatLoading, setChatLoading] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => { 
    load() 
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
  }, [id])
  
  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [chatMessages])

  useEffect(() => {
    if (isTimerRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => setTimeLeft((prev) => prev - 1), 1000)
    } else if (timeLeft === 0) {
      setIsTimerRunning(false)
      alert("Time's up! Take a 5-minute break.")
      setTimeLeft(25 * 60)
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [isTimerRunning, timeLeft])

  async function load() {
    const { data: s } = await supabase.from('subjects').select('*').eq('id', id).single()
    setSubject(s)

    const { data: plans } = await supabase
      .from('plans').select('id').eq('subject_id', id).order('created_at', { ascending: false }).limit(1)
    if (plans?.[0]) {
      const { data: t } = await supabase
        .from('tasks').select('*').eq('plan_id', plans[0].id).order('task_date')
      setTasks(t || [])
    }
  }

  async function generatePlan() {
    setGenerating(true)
    const res = await fetch('/api/generate-plan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(subject)
    })
    const { plan, error } = await res.json()
    
    if (error) { 
      setGenerating(false)
      return alert(error) 
    }

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data: newPlan } = await supabase.from('plans')
      .insert({ subject_id: id, user_id: user.id, plan_json: plan })
      .select().single()

    const taskRows = plan.flatMap((day: any) =>
      day.tasks.map((t: string) => ({
        plan_id: newPlan.id, user_id: user.id,
        task_date: day.date, task_text: t, is_done: false
      }))
    )
    await supabase.from('tasks').insert(taskRows)
    
    setGenerating(false)
    load()
  }

  async function toggleTask(taskId: string, isDone: boolean) {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, is_done: !isDone } : t))
    await supabase.from('tasks').update({ is_done: !isDone }).eq('id', taskId)
  }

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
        body: JSON.stringify({ message: userMsg, subject: subject?.name })
      })
      const data = await res.json()
      setChatMessages(prev => [...prev, { role: 'ai', text: data.reply }])
    } catch (err) {
      setChatMessages(prev => [...prev, { role: 'ai', text: 'Sorry, I am having trouble connecting right now.' }])
    }
    setChatLoading(false)
  }

  const handlePrint = () => window.print()

  if (!subject) return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA]">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#10B981]"></div>
    </div>
  )

  const grouped = tasks.reduce((acc: any, t: any) => { (acc[t.task_date] ||= []).push(t); return acc }, {})
  const completedTasks = tasks.filter(t => t.is_done).length
  const totalTasks = tasks.length
  const progressPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
  const progressData = [{ name: 'Done', value: completedTasks }, { name: 'Pending', value: totalTasks - completedTasks }]
  
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex font-sans print:bg-white">
      
      <style>{`
        @media print {
          aside, header, .no-print { display: none !important; }
          .print-full { margin: 0 !important; padding: 0 !important; }
          .print-card { box-shadow: none !important; border: 1px solid #ddd !important; break-inside: avoid; }
        }
      `}</style>

      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        userName={user?.user_metadata?.full_name || 'Student'} 
        userEmail={user?.email || 'student@example.com'} 
      />

      <div className={`flex-1 ${isSidebarOpen ? 'md:ml-64' : 'md:ml-20'} flex flex-col min-h-screen transition-all duration-300 print-full`}>
        
        <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full print-full">
          
          <div className="mb-6 no-print">
            <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-[#10B981] transition bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100">
              <ArrowLeft size={16} /> Back to Dashboard
            </Link>
          </div>

          {/* 🌟 Premium Header - Dark Slate */}
          <div className="bg-[#1A1C20] rounded-3xl p-8 mb-8 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#10B981] rounded-full mix-blend-screen filter blur-[80px] opacity-20"></div>
            <div className="absolute bottom-0 left-10 w-40 h-40 bg-[#059669] rounded-full mix-blend-screen filter blur-[60px] opacity-20"></div>

            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className={`inline-block text-[10px] font-extrabold px-3 py-1 rounded-full tracking-wider ${
                    subject.difficulty === 'hard' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 
                    subject.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' : 
                    'bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/30'
                  }`}>
                    {subject.difficulty.toUpperCase()}
                  </span>
                  <p className="text-[#10B981] font-semibold flex items-center gap-2 text-sm">
                    <span className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse"></span> Active Plan
                  </p>
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{subject.name}</h1>
                <div className="flex flex-wrap gap-4 text-sm font-medium text-slate-300">
                  <span className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-lg backdrop-blur-sm"><Calendar size={16} className="text-[#10B981]"/> Exam: {subject.exam_date}</span>
                  <span className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-lg backdrop-blur-sm"><Clock size={16} className="text-purple-400"/> Daily Target: {subject.daily_hours} hours</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 no-print w-full md:w-auto">
                <button onClick={generatePlan} disabled={generating} className="bg-[#10B981] hover:bg-[#059669] text-white font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-70 w-full">
                  <Sparkles size={20} /> {generating ? 'Generating...' : (tasks.length > 0 ? 'Regenerate Plan' : 'Generate AI Plan')}
                </button>
                <button onClick={handlePrint} className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/10 text-white font-bold px-8 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 w-full">
                  <Printer size={20} /> Export as PDF
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            <div className="lg:col-span-4 space-y-8 no-print">
              
              {/* Progress Chart - Emerald Green */}
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#10B981] to-[#059669]"></div>
                <h3 className="font-bold text-[#1A1C20] mb-2 w-full text-left flex items-center gap-2">
                  <TrendingUp size={18} className="text-[#10B981]"/> Overall Progress
                </h3>
                <p className="text-xs text-gray-400 w-full text-left mb-4 font-medium">Keep ticking tasks to increase your score.</p>
                
                <div className="w-48 h-48 relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={progressData} dataKey="value" innerRadius={70} outerRadius={90} paddingAngle={5} stroke="none" cornerRadius={10}>
                        <Cell fill="#10B981" />
                        <Cell fill="#E5E7EB" />
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-extrabold text-[#1A1C20]">{progressPercentage}%</span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Completed</span>
                  </div>
                </div>
                <div className="flex gap-6 mt-6 w-full justify-center">
                  <div className="flex items-center gap-2 text-xs font-semibold text-gray-600">
                    <div className="w-3 h-3 rounded-full bg-[#10B981]"></div> Done ({completedTasks})
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-gray-600">
                    <div className="w-3 h-3 rounded-full bg-gray-200"></div> Pending ({totalTasks - completedTasks})
                  </div>
                </div>
              </div>

              {/* Premium Pomodoro Timer - Dark Slate */}
              <div className="bg-gradient-to-br from-[#1A1C20] to-[#2A2C32] p-8 rounded-3xl shadow-xl text-white flex flex-col items-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-[#10B981] rounded-full mix-blend-screen filter blur-[60px] opacity-20"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#059669] rounded-full mix-blend-screen filter blur-[60px] opacity-20"></div>
                
                <h3 className="font-bold mb-8 flex items-center gap-2 z-10 text-lg">
                  <Flame size={20} className="text-orange-400"/> Focus Mode
                </h3>
                
                <div className="relative z-10 w-48 h-48 flex items-center justify-center rounded-full border-4 border-white/5 mb-8 shadow-2xl">
                  <div className="absolute inset-0 rounded-full border-4 border-[#10B981]/50 animate-pulse"></div>
                  <div className="text-5xl font-extrabold tracking-widest">{formatTime(timeLeft)}</div>
                </div>

                <div className="flex gap-4 z-10">
                  <button onClick={() => setIsTimerRunning(!isTimerRunning)} className={`p-5 rounded-full ${isTimerRunning ? 'bg-red-500 hover:bg-red-600' : 'bg-[#10B981] hover:bg-[#059669]'} transition-all shadow-xl hover:scale-105`}>
                    {isTimerRunning ? <Pause size={28} /> : <Play size={28} />}
                  </button>
                  <button onClick={() => { setTimeLeft(25 * 60); setIsTimerRunning(false); }} className="p-5 rounded-full bg-white/10 hover:bg-white/20 transition-all shadow-xl hover:scale-105">
                    <X size={28} />
                  </button>
                </div>
              </div>
            </div>

            {/* Timeline - Emerald Green */}
            <div className="lg:col-span-8">
              {tasks.length > 0 ? (
                <div className="space-y-6">
                  {Object.entries(grouped).map(([date, dayTasks]: any, index) => (
                    <div key={date} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden print-card relative">
                      {index !== Object.entries(grouped).length - 1 && (
                        <div className="absolute left-8 top-16 bottom-[-24px] w-0.5 bg-gray-100 -z-10"></div>
                      )}
                      
                      <div className="bg-gray-50/50 px-6 py-4 border-b border-gray-100 flex items-center gap-3">
                        <div className="bg-[#10B981]/10 text-[#10B981] p-2 rounded-lg">
                          <Calendar size={18} />
                        </div>
                        <h3 className="font-bold text-[#1A1C20] text-lg">{date}</h3>
                        <span className="ml-auto text-xs font-bold text-gray-400 bg-white px-3 py-1 rounded-full border border-gray-100">
                          {dayTasks.length} Tasks
                        </span>
                      </div>
                      <div className="p-6 space-y-3">
                        {dayTasks.map((t: any) => (
                          <label key={t.id} className={`flex items-start gap-4 p-5 rounded-2xl border-2 transition-all cursor-pointer ${
                            t.is_done ? 'bg-gray-50/50 border-gray-100' : 'bg-white border-[#10B981]/10 hover:border-[#10B981]/40 hover:shadow-md'
                          }`}>
                            <button type="button" onClick={(e) => { e.preventDefault(); toggleTask(t.id, t.is_done); }} className="flex-shrink-0 mt-0.5 no-print">
                              {t.is_done ? (
                                <CheckCircle2 size={26} className="text-[#10B981]" />
                              ) : (
                                <Circle size={26} className="text-gray-300 hover:text-[#10B981] transition-colors" />
                              )}
                            </button>
                            <span className={`text-base font-semibold leading-relaxed ${t.is_done ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                              {t.task_text}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-16 text-center no-print">
                  <div className="bg-[#10B981]/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Sparkles size={40} className="text-[#10B981]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1A1C20] mb-2">No Study Plan Yet</h3>
                  <p className="text-gray-500 max-w-md mx-auto font-medium">Click the "Generate AI Plan" button above to let our AI create a personalized study schedule just for you.</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* 🌟 Modern Floating AI Chat - Emerald Green */}
      <div className="fixed bottom-6 right-6 z-50 no-print">
        {isChatOpen ? (
          <div className="bg-white w-80 md:w-96 rounded-3xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col" style={{ height: '550px' }}>
            <div className="bg-gradient-to-r from-[#10B981] to-[#059669] p-5 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Sparkles size={20} /> <span className="font-bold text-lg">AI Study Buddy</span>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-white/80 hover:text-white bg-white/10 p-1.5 rounded-full transition">
                <X size={18} />
              </button>
            </div>
            
            <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-gray-50">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-4 rounded-2xl max-w-[85%] text-sm shadow-sm ${
                    msg.role === 'user' ? 'bg-[#10B981] text-white rounded-br-sm' : 'bg-white border border-gray-100 text-gray-700 rounded-bl-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {chatLoading && <div className="text-[#10B981] text-xs font-bold animate-pulse">AI is typing...</div>}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleChatSubmit} className="p-4 bg-white border-t border-gray-100 flex gap-2">
              <input 
                type="text" placeholder="Ask a question..." value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 bg-gray-100 px-5 py-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#10B981] transition-all"
              />
              <button type="submit" className="bg-[#10B981] text-white p-3.5 rounded-xl hover:bg-[#059669] shadow-md transition-transform hover:scale-105">
                <Send size={20} />
              </button>
            </form>
          </div>
        ) : (
          <button onClick={() => setIsChatOpen(true)} className="bg-gradient-to-r from-[#10B981] to-[#059669] text-white p-4 rounded-full shadow-2xl hover:shadow-emerald-500/50 hover:scale-110 transition-all flex items-center gap-3 font-bold">
            <div className="bg-white/20 p-1 rounded-full">
              <MessageSquare size={24} /> 
            </div>
            <span className="hidden md:inline pr-2 text-lg">Ask AI</span>
          </button>
        )}
      </div>

    </div>
  )
}

export default function SubjectDetailPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#10B981]"></div>
      </div>
    }>
      <SubjectDetailContent />
    </Suspense>
  )
}