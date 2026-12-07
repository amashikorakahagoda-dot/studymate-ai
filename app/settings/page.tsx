'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { Settings, User, Mail, Shield, Bell, Save, CheckCircle, AlertCircle } from 'lucide-react'
import Sidebar from '@/app/components/Sidebar'
import Navbar from '@/app/components/Navbar'

export default function SettingsPage() {
  const [user, setUser] = useState<any>(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  
  const [fullName, setFullName] = useState('')
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)
  
  const router = useRouter()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return router.push('/login')
      setUser(user)
      setFullName(user.user_metadata?.full_name || '')
    }
    load()
  }, [router])

  async function updateProfile(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setMsg('')

    const { error } = await supabase.auth.updateUser({
      data: { full_name: fullName }
    })

    if (error) {
      setMsg(error.message)
    } else {
      setMsg('Profile updated successfully!')
      setTimeout(() => setMsg(''), 3000)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex font-sans">
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        userName={fullName || 'Student'} 
        userEmail={user?.email || 'student@example.com'} 
      />

      <div className={`flex-1 ${isSidebarOpen ? 'md:ml-64' : 'md:ml-20'} flex flex-col min-h-screen transition-all duration-300`}>
        <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        <main className="flex-1 p-6 md:p-10 max-w-4xl mx-auto w-full">
          
          <div className="mb-10">
            <h1 className="text-3xl font-extrabold text-[#1A1C20] flex items-center gap-3">
              <Settings size={32} className="text-[#10B981]" /> Settings
            </h1>
            <p className="text-gray-500 mt-2 font-medium">Manage your account preferences and profile.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            <div className="lg:col-span-2 space-y-6">
              
              <form onSubmit={updateProfile} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-[#1A1C20] mb-6 flex items-center gap-2">
                  <User size={20} className="text-[#10B981]" /> Profile Information
                </h2>
                
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#10B981] outline-none transition bg-gray-50 focus:bg-white text-gray-800 font-medium" 
                      placeholder="Your Name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input 
                        type="email" 
                        value={user?.email || ''} 
                        disabled
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl bg-gray-100 text-gray-500 font-medium cursor-not-allowed" 
                      />
                    </div>
                    <p className="text-xs text-gray-400 mt-2">Email cannot be changed.</p>
                  </div>
                </div>

                {msg && (
                  <div className={`mt-4 p-3 rounded-xl text-sm font-bold flex items-center gap-2 ${msg.includes('success') ? 'bg-[#10B981]/10 text-[#059669]' : 'bg-red-50 text-red-700'}`}>
                    {msg.includes('success') ? <CheckCircle size={16}/> : <AlertCircle size={16}/>} {msg}
                  </div>
                )}

                <div className="mt-6 flex justify-end">
                  <button 
                    disabled={loading}
                    className="bg-[#10B981] hover:bg-[#059669] text-white font-bold px-6 py-3 rounded-xl shadow-md shadow-emerald-500/20 transition flex items-center gap-2 disabled:opacity-70"
                  >
                    <Save size={18} /> {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-[#1A1C20] mb-6 flex items-center gap-2">
                  <Shield size={20} className="text-[#10B981]" /> Security
                </h2>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <div>
                    <h3 className="font-bold text-[#1A1C20]">Change Password</h3>
                    <p className="text-sm text-gray-500 font-medium">Update your account password.</p>
                  </div>
                  <button className="text-[#10B981] font-bold text-sm hover:underline">Update</button>
                </div>
              </div>

            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <h2 className="text-lg font-bold text-[#1A1C20] mb-4 flex items-center gap-2">
                  <Bell size={18} className="text-orange-500" /> Notifications
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-700">Email Alerts</span>
                    <div className="w-10 h-6 bg-[#10B981] rounded-full relative cursor-pointer">
                      <div className="absolute right-1 top-1 bg-white w-4 h-4 rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-700">Study Reminders</span>
                    <div className="w-10 h-6 bg-[#10B981] rounded-full relative cursor-pointer">
                      <div className="absolute right-1 top-1 bg-white w-4 h-4 rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-700">Marketing Emails</span>
                    <div className="w-10 h-6 bg-gray-300 rounded-full relative cursor-pointer">
                      <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 p-6 rounded-3xl border border-red-100">
                <h2 className="text-lg font-bold text-red-700 mb-2">Danger Zone</h2>
                <p className="text-sm text-red-600/80 mb-4 font-medium">Once you delete your account, there is no going back. Please be certain.</p>
                <button className="w-full bg-white text-red-600 border border-red-200 font-bold py-2 rounded-xl hover:bg-red-100 transition">
                  Delete Account
                </button>
              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  )
}