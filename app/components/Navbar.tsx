'use client'
import { useState } from 'react'
import { User, Bell, Search, X } from 'lucide-react'
import Link from 'next/link'

export default function Navbar({ searchQuery, setSearchQuery }: any) {
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false)

  return (
    <header className="bg-white/90 backdrop-blur-md border-b border-gray-200 px-4 md:px-8 py-3 md:py-4 flex justify-between items-center sticky top-0 z-30">
      
      {/* Mobile Logo (Left) */}
      <div className="md:hidden flex items-center gap-2 ml-12">
        <span className="text-lg font-extrabold text-[#10B981]">StudyMate</span>
      </div>

      {/* Desktop Search Bar */}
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

      {/* Mobile Search Bar (Expandable) */}
      {isMobileSearchOpen && (
        <div className="md:hidden absolute top-0 left-0 w-full h-full bg-white px-4 flex items-center gap-2 z-50">
          <Search className="text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search subjects..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 py-2 outline-none text-gray-800 bg-transparent"
            autoFocus
          />
          <button onClick={() => setIsMobileSearchOpen(false)} className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
            <X size={20} />
          </button>
        </div>
      )}

      {/* Right Actions */}
      <div className="flex items-center gap-2 md:gap-5 ml-auto">
        
        {/* Mobile Search Button */}
        <button 
          onClick={() => setIsMobileSearchOpen(true)}
          className="md:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-full transition"
        >
          <Search size={20} />
        </button>

        {/* Notification Bell */}
        <Link href="/notifications" className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative transition">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
        </Link>
        
        {/* Profile Icon */}
        <Link href="/settings" className="flex items-center gap-3 bg-white border border-gray-200 pr-3 md:pr-5 pl-1.5 py-1.5 rounded-full cursor-pointer hover:shadow-md transition">
          <div className="bg-[#1A1C20] text-white p-1.5 md:p-2 rounded-full">
            <User size={16} />
          </div>
        </Link>
      </div>
    </header>
  )
}