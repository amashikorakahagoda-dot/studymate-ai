'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Eye, EyeOff, BookOpen, CheckCircle, Shield, ArrowRight, Sparkles } from 'lucide-react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)
  
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setMsg('')
    setLoading(true)
    
    if (isSignUp) {
      if (password !== confirmPassword) {
        setMsg('Passwords do not match!')
        setLoading(false)
        return
      }
      if (password.length < 6) {
        setMsg('Password must be at least 6 characters.')
        setLoading(false)
        return
      }

      const { error } = await supabase.auth.signUp({ 
        email, 
        password,
        options: { data: { full_name: fullName } }
      })

      if (error) {
        setMsg(error.message)
      } else {
        setMsg('Account created successfully! You can now log in.')
        setIsSignUp(false)
        setPassword('')
        setConfirmPassword('')
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setMsg(error.message)
      else router.push('/dashboard')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex bg-[#F8F9FA]">
      
      {/* 🌟 වම් පැත්ත - Uncommon Emerald Theme */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#1A1C20] text-white flex-col justify-between p-16 relative overflow-hidden">
        
        {/* Soft Emerald Glow */}
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-[#10B981] rounded-full mix-blend-screen filter blur-[120px] opacity-20"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-[#059669] rounded-full mix-blend-screen filter blur-[120px] opacity-10"></div>

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="bg-[#10B981] text-white p-2 rounded-xl shadow-lg shadow-emerald-500/30">
            <BookOpen size={22} />
          </div>
          <span className="text-xl font-bold tracking-tight">StudyMate AI</span>
        </div>

        {/* Main Content */}
        <div className="relative z-10 max-w-md">
          <div className="inline-flex items-center gap-2 bg-[#10B981]/10 text-[#10B981] px-3 py-1 rounded-full text-xs font-bold mb-6 border border-[#10B981]/20">
            <Sparkles size={14} /> The Future of Studying
          </div>
          
          <h1 className="text-4xl font-bold leading-tight mb-6 tracking-tight">
            Experience learning in a completely new way.
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed mb-10">
            Stop wrestling with complex schedules. Our AI builds your roadmap to success with absolute clarity.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-[#10B981]/10 text-[#10B981] p-2 rounded-lg mt-1 border border-[#10B981]/20">
                <CheckCircle size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-white">Precision Scheduling</h3>
                <p className="text-sm text-gray-400 mt-1">AI generated plans tailored to your exact weaknesses.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-[#10B981]/10 text-[#10B981] p-2 rounded-lg mt-1 border border-[#10B981]/20">
                <CheckCircle size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-white">Instant Tutor</h3>
                <p className="text-sm text-gray-400 mt-1">24/7 AI assistant to help you understand tough topics.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 text-sm text-gray-500 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#10B981]"></div>
          <span>Trusted by 10,000+ ambitious students.</span>
        </div>
      </div>

      {/* 🌟 දකුණු පැත්ත - Minimal Clean Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-[420px]">
          
          {/* Mobile Logo */}
          <div className="text-center mb-10 lg:hidden">
            <Link href="/" className="text-2xl font-bold text-[#1A1C20] block mb-2">
              StudyMate AI
            </Link>
          </div>

          <div className="mb-10">
            <h1 className="text-3xl font-extrabold text-[#1A1C20] mb-2">
              {isSignUp ? 'Create your account' : 'Welcome back'}
            </h1>
            <p className="text-gray-500 font-medium">
              {isSignUp ? 'Start optimizing your study routine today.' : 'Enter your details to access your workspace.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {isSignUp && (
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Full Name</label>
                <input
                  type="text" placeholder="John Doe" value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#10B981] focus:border-[#10B981] outline-none transition bg-white text-gray-900 font-medium" required
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">Email Address</label>
              <input
                type="email" placeholder="you@example.com" value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#10B981] focus:border-[#10B981] outline-none transition bg-white text-gray-900 font-medium" required
              />
            </div>
            
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••" value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#10B981] focus:border-[#10B981] outline-none transition bg-white text-gray-900 font-medium pr-12" required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {isSignUp && (
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"} 
                    placeholder="••••••••" value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#10B981] focus:border-[#10B981] outline-none transition bg-white text-gray-900 font-medium pr-12" required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition"
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>
            )}

            {msg && (
              <div className={`p-4 rounded-xl text-sm font-bold flex items-center gap-2 ${
                msg.includes('success') ? 'bg-[#10B981]/10 text-[#059669] border border-[#10B981]/20' : 'bg-red-50 text-red-700 border border-red-200'
              }`}>
                {msg.includes('success') ? <CheckCircle size={18} /> : <Shield size={18} />}
                {msg}
              </div>
            )}

            <button 
              disabled={loading}
              className="w-full bg-[#1A1C20] hover:bg-[#2A2C32] text-white font-bold py-4 rounded-xl transition-all shadow-lg disabled:opacity-70 disabled:cursor-not-allowed mt-2 flex justify-center items-center gap-2"
            >
              {loading ? 'Processing...' : (isSignUp ? 'Create Account' : 'Sign In')}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600 font-medium">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button 
                onClick={() => { setIsSignUp(!isSignUp); setMsg(''); }}
                className="text-[#10B981] font-extrabold hover:underline"
              >
                {isSignUp ? 'Log in' : 'Sign up for free'}
              </button>
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}