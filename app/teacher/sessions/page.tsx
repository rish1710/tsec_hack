"use client"

import { useState } from "react"
import { Play, Clock, User, Calendar, CheckCircle, Search } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function TeacherSessionsPage() {
  const [sessions] = useState([
    { id: 1, student: "vikram singh", topic: "react hooks deep dive", time: "10:30 am", duration: "18 min", earnings: 90, status: "completed" },
    { id: 2, student: "ananya roy", topic: "python data structures", time: "11:45 am", duration: "24 min", earnings: 120, status: "completed" },
    { id: 3, student: "prateek mehta", topic: "javascript closures", time: "01:15 pm", duration: "15 min", earnings: 75, status: "completed" },
  ])

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">module overview</h1>
          <p className="text-gray-400 font-medium">track engagement for your pre-recorded modules</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <Input
            placeholder="search modules..."
            className="pl-10 bg-black/40 border-cyan-500/20 text-white rounded-xl h-11 w-full md:w-64 focus:border-cyan-500 transition-all"
          />
        </div>
      </div>

      <div className="space-y-4">
        {sessions.map((session) => (
          <Card key={session.id} className="bg-black/70 backdrop-blur-xl border-cyan-500/10 hover:border-cyan-500/30 group transition-all duration-300 rounded-[28px] overflow-hidden shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between gap-6">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-14 h-14 rounded-2xl bg-cyan-950/50 border border-cyan-500/20 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform duration-300">
                    <User className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-0.5">{session.student}</h3>
                    <p className="text-sm text-gray-400 font-medium italic">"{session.topic}"</p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-8">
                  <div className="text-right">
                    <div className="flex items-center justify-end gap-1.5 text-gray-400 mb-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span className="text-[12px] font-bold uppercase tracking-tight">{session.duration}</span>
                    </div>
                    <p className="text-lg font-black text-cyan-400 tracking-tighter">Rs. {session.earnings}</p>
                  </div>

                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shadow-lg shadow-cyan-500/5">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">completed</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State / Notice */}
      <div className="p-8 rounded-[32px] bg-cyan-950/10 border border-dashed border-cyan-500/20 text-center space-y-3">
        <Info className="w-8 h-8 text-cyan-500/50 mx-auto" />
        <p className="text-gray-500 text-sm font-medium">all sessions are pre-recorded and processed automatically via Murph.</p>
      </div>
    </div>
  )
}

function Info({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  )
}
