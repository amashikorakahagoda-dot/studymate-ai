import Link from 'next/link'
import { BookOpen, ArrowRight, CheckCircle, Sparkles } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1C20] font-sans selection:bg-[#10B981] selection:text-white">
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-[#10B981] text-white p-1.5 rounded-lg shadow-lg shadow-emerald-500/20">
              <BookOpen size={20} />
            </div>
            <span className="text-xl font-bold tracking-tight">StudyMate AI</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-semibold text-gray-600 hover:text-[#10B981] transition">
              Log in
            </Link>
            <Link href="/login" className="bg-[#1A1C20] hover:bg-[#2A2C32] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition shadow-md">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          
          <div className="inline-flex items-center gap-2 bg-[#10B981]/10 text-[#059669] px-4 py-1.5 rounded-full text-sm font-bold mb-8 border border-[#10B981]/20 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Sparkles size={16} /> The Future of Studying is Here
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
            Master your studies with <span className="text-[#10B981]">AI precision</span>.
          </h1>
          
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Stop wasting hours planning. Let our AI analyze your syllabus, find your weak points, and build a personalized day-by-day schedule that guarantees success.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
            <Link 
              href="/login" 
              className="w-full sm:w-auto bg-[#10B981] hover:bg-[#059669] text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-emerald-500/30 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              Start Learning for Free <ArrowRight size={20} />
            </Link>
            <Link 
              href="#features" 
              className="w-full sm:w-auto bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-700 font-bold px-8 py-4 rounded-xl transition-all flex items-center justify-center"
            >
              See How it Works
            </Link>
          </div>

          {/* Mockup Preview (Optional - Just for visual) */}
          <div className="relative max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
            <div className="absolute inset-0 bg-gradient-to-t from-[#F8F9FA] via-transparent to-transparent z-10 h-full w-full bottom-0"></div>
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden aspect-video flex items-center justify-center bg-gray-50">
              <div className="text-gray-400 font-medium flex flex-col items-center gap-2">
                <BookOpen size={48} className="text-[#10B981]/30" />
                <span>Your Personalized Dashboard Awaits</span>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why choose StudyMate AI?</h2>
            <p className="text-gray-500 max-w-xl mx-auto">We combine cutting-edge AI with proven study techniques to help you learn faster.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl border border-gray-100 bg-[#F8F9FA] hover:shadow-lg transition">
              <div className="w-12 h-12 bg-[#10B981]/10 text-[#10B981] rounded-xl flex items-center justify-center mb-6">
                <Sparkles size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Smart AI Plans</h3>
              <p className="text-gray-500 leading-relaxed">Personalized schedules generated in seconds based on your exam dates and weak areas.</p>
            </div>

            <div className="p-8 rounded-2xl border border-gray-100 bg-[#F8F9FA] hover:shadow-lg transition">
              <div className="w-12 h-12 bg-orange-100 text-orange-500 rounded-xl flex items-center justify-center mb-6">
                <CheckCircle size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Progress Tracking</h3>
              <p className="text-gray-500 leading-relaxed">Visualize your growth with beautiful charts and stay motivated to complete tasks.</p>
            </div>

            <div className="p-8 rounded-2xl border border-gray-100 bg-[#F8F9FA] hover:shadow-lg transition">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                <BookOpen size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">24/7 AI Tutor</h3>
              <p className="text-gray-500 leading-relaxed">Stuck on a tough concept? Chat with your integrated AI Study Buddy for instant help.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center text-gray-500 text-sm border-t border-gray-200">
        <p>&copy; {new Date().getFullYear()} StudyMate AI. All rights reserved.</p>
      </footer>
    </div>
  )
}