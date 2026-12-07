'use client'
import { User, Bell, Search } from 'lucide-react'

export default function Navbar({ searchQuery, setSearchQuery }: any) {
  return (
    <header className="bg-white/90 backdrop-blur-md border-b border-gray-200 px-8 py-4 flex justify-between items-center sticky top-0 z-30">
      <div className="relative w-96 hidden md:block">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input 
          type="text" 
          placeholder="Search subjects..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-11 pr-4 py-2.5 bg-gray-100/50 border border-gray-200 rounded-full text-sm focus:ring-2 focus:ring-[#10B981] focus:bg-white outline-none transition-all"
        />
      </div>

      <div className="flex items-center gap-5 ml-auto">
        <button className="p-2.5 text-gray-500 hover:bg-gray-100 rounded-full relative transition">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
        </button>
        
        <div className="flex items-center gap-3 bg-white border border-gray-200 pr-5 pl-1.5 py-1.5 rounded-full cursor-pointer hover:shadow-md transition">
          <div className="bg-[#1A1C20] text-white p-2 rounded-full">
            <User size={16} />
          </div>
        </div>
      </div>
    </header>
  )
}