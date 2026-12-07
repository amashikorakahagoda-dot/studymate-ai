import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-900 text-white">
      <div className="text-center px-4">
        <h1 className="text-6xl font-extrabold mb-6 drop-shadow-lg">
          StudyMate AI 🎓
        </h1>
        <p className="text-xl text-blue-100 mb-10 max-w-lg mx-auto">
          Your personal AI-powered study planner. 
          Master your subjects with smart, customized schedules.
        </p>
        <Link 
          href="/login" 
          className="bg-white text-blue-800 font-bold px-8 py-4 rounded-full shadow-xl hover:bg-gray-100 transition transform hover:scale-105"
        >
          Get Started for Free
        </Link>
      </div>
    </div>
  )
}