"use client"

import { useState, useEffect } from "react"
import { DollarSign, Gift, Calendar, TrendingUp, ArrowUpRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function EarningsPage() {
  const [earningsData, setEarningsData] = useState({
    today: 0,
    thisWeek: 0,
    pending: 0,
    history: [] as any[]
  })

  useEffect(() => {
    fetch("http://127.0.0.1:8000/teacher/earnings")
      .then(res => res.json())
      .then(data => setEarningsData(data))
      .catch(err => console.error("Failed to fetch earnings", err))
  }, [])

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">earnings dashboard</h1>
        <p className="text-gray-400 font-medium">track your revenue and payouts</p>
      </div>

      {/* Overview Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="bg-white border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 rounded-[24px]">
          <CardContent className="pt-6 px-6 pb-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">actual payment</p>
                <p className="text-3xl font-black text-slate-900 tracking-tighter">Rs. {earningsData.today.toLocaleString()}</p>
                <p className="text-sm text-blue-500 mt-2 flex items-center gap-1 font-bold">
                  <TrendingUp className="w-3.5 h-3.5" />
                  realized revenue
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-blue-50 border border-blue-100">
                <DollarSign className="w-6 h-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 rounded-[24px]">
          <CardContent className="pt-6 px-6 pb-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">potential payment</p>
                <p className="text-3xl font-black text-slate-900 tracking-tighter">Rs. {earningsData.pending.toLocaleString()}</p>
                <p className="text-sm text-gray-500 mt-2 font-medium italic">if 100% completion</p>
              </div>
              <div className="p-3 rounded-2xl bg-blue-50 border border-blue-100">
                <Gift className="w-6 h-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 rounded-[24px]">
          <CardContent className="pt-6 px-6 pb-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">this week</p>
                <p className="text-3xl font-black text-slate-900 tracking-tighter">Rs. {earningsData.thisWeek.toLocaleString()}</p>
                <p className="text-sm text-blue-500 mt-2 flex items-center gap-1 font-bold">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  top 5%
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-blue-50 border border-blue-100">
                <Calendar className="w-6 h-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <h2 className="text-xl font-bold text-slate-900 tracking-tight mt-12 mb-6">earnings history</h2>
      <Card className="bg-white border-slate-200 rounded-[24px] shadow-sm">
        <CardContent className="p-0">
          <div className="divide-y divide-slate-100">
            {earningsData.history.length === 0 ? (
              <p className="p-6 text-center text-slate-400 italic">No earnings yet. Complete a session to see your revenue.</p>
            ) : (
              earningsData.history.map((item: any, idx: number) => (
                <div key={idx} className="p-6 hover:bg-slate-50 transition-colors group">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm text-slate-900 font-bold">{item.course_name?.toLowerCase() || "session"}</p>
                      <p className="text-gray-500 text-xs font-medium">{item.time} • {item.retention}% retention</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-black text-blue-600 tracking-tighter">Rs. {item.teacher_earned}</p>
                      <p className="text-xs text-slate-400">of Rs. {item.student_paid} (70%)</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
