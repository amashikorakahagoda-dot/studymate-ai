'use client'
import Link from 'next/link'
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react'

export default function SubjectsTable({ subjects }: { subjects: any[] }) {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="p-6 font-bold text-gray-600 text-sm">Subject Name</th>
              <th className="p-6 font-bold text-gray-600 text-sm">Exam Date</th>
              <th className="p-6 font-bold text-gray-600 text-sm">Daily Target</th>
              <th className="p-6 font-bold text-gray-600 text-sm">Difficulty</th>
              <th className="p-6 font-bold text-gray-600 text-sm text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((s) => (
              <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50 transition group">
                <td className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-[#10B981]/10 text-[#10B981] p-2 rounded-lg">
                      <BookOpen size={18} />
                    </div>
                    <span className="font-bold text-gray-800 group-hover:text-[#10B981] transition">{s.name}</span>
                  </div>
                </td>
                <td className="p-6 text-gray-600 text-sm font-medium">
                  <div className="flex items-center gap-2"><Calendar size={16} /> {s.exam_date}</div>
                </td>
                <td className="p-6 text-gray-600 text-sm font-medium">
                  <div className="flex items-center gap-2"><Clock size={16} /> {s.daily_hours} hours</div>
                </td>
                <td className="p-6">
                  <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full tracking-wider ${
                    s.difficulty === 'hard' ? 'bg-red-50 text-red-600' : 
                    s.difficulty === 'medium' ? 'bg-yellow-50 text-yellow-600' : 
                    'bg-emerald-50 text-emerald-600'
                  }`}>
                    {s.difficulty.toUpperCase()}
                  </span>
                </td>
                <td className="p-6 text-right">
                  <Link href={`/subject/${s.id}`} className="inline-flex items-center gap-1 text-sm font-bold text-[#10B981] hover:text-[#059669]">
                    View <ArrowRight size={16} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}