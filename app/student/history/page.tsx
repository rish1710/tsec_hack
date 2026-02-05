"use client"

import { useEffect, useState } from "react"
import { Clock, Calendar, DollarSign } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

type SessionHistoryItem = {
  id: number
  title: string
  teacher: string
  date: string
  duration: number
  cost: number
}

export default function HistoryPage() {
  const [sessionHistory, setSessionHistory] = useState<SessionHistoryItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("http://127.0.0.1:8000/student/history")
      .then(res => res.json())
      .then(data => {
        setSessionHistory(data.sessions)
        setLoading(false)
      })
      .catch(err => {
        console.error("Failed to fetch history:", err)
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="p-8 text-center text-cyan-400">loading your learning history...</div>

  const totalSpent = sessionHistory.reduce((acc, s) => acc + s.cost, 0)
  const totalMinutes = sessionHistory.reduce((acc, s) => acc + s.duration, 0)

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2 tracking-tight">learning history</h1>
        <p className="text-slate-500 font-medium">review your past learning sessions</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-white/80 backdrop-blur-xl border-cyan-500/20 shadow-xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-50 border border-cyan-500/20 shadow-sm">
                <Clock className="w-5 h-5 text-cyan-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 tracking-wider tabular-nums">{totalMinutes}</p>
                <p className="text-sm text-slate-400 font-bold uppercase tracking-tighter">total minutes</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-xl border-cyan-500/20 shadow-xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-50 border border-cyan-500/20 shadow-sm">
                <DollarSign className="w-5 h-5 text-cyan-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 tracking-wider tabular-nums">Rs. {totalSpent}</p>
                <p className="text-sm text-slate-400 font-bold uppercase tracking-tighter">total spent</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Session List */}
      <div className="space-y-4">
        {sessionHistory.length === 0 ? (
          <p className="text-center py-12 text-gray-500 border border-dashed border-gray-800 rounded-3xl">no sessions found yet.</p>
        ) : (
          sessionHistory.map((session) => (
            <Card key={session.id} className="bg-white/80 backdrop-blur-xl border-cyan-500/10 group hover:border-cyan-500/30 hover:shadow-lg transition-all duration-300 rounded-3xl overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-base font-bold text-slate-900 mb-0.5">{session.title.toLowerCase()}</CardTitle>
                    <CardDescription className="text-slate-500 text-sm">with {session.teacher.toLowerCase()}</CardDescription>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400 font-bold bg-black/5 py-1 px-3 rounded-full border border-black/5">
                    <Calendar className="w-4 h-4" />
                    <span className="text-[11px] uppercase tracking-tighter">{session.date}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <Clock className="w-4 h-4" />
                    <span className="font-bold">{session.duration} min</span>
                  </div>
                  <span className="font-black text-cyan-600 tracking-wide">Rs. {session.cost}</span>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
