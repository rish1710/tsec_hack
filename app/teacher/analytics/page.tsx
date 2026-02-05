"use client"

import React, { useState, useEffect } from "react"
import { Users, Clock, Star, TrendingUp, BarChart3, Info, AlertCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export default function AnalyticsPage() {
  const [stats, setStats] = useState([
    { title: "Total Students", value: "Loading...", icon: Users, change: "..." },
    { title: "Total Watch Time", value: "Loading...", icon: Clock, change: "..." },
    { title: "Avg. Engagement", value: "Loading...", icon: BarChart3, change: "..." },
    { title: "Rating Ratio", value: "Loading...", icon: Star, change: "..." },
  ])

  useEffect(() => {
    fetch("http://127.0.0.1:8000/teacher/dashboard")
      .then(res => res.json())
      .then(data => {
        setStats([
          { title: "Total Students", value: "12 (Demo)", icon: Users, change: "+2 this week" },
          { title: "Avg. Score", value: (data.credibility_weighted_average_rating || 0).toFixed(2), icon: Clock, change: "Top 5%" },
          { title: "Engagement Band", value: data.engagement_band, icon: BarChart3, change: "Rising" },
          { title: "Rating Ratio", value: `${(data.credibility_weighted_average_rating || 0).toFixed(1)}/5`, icon: Star, change: "Verified" },
        ])
      })
      .catch(err => console.error("Failed to fetch analytics", err))
  }, [])

  const earningsByDay = [
    { day: "Mon", earnings: 2100, projected: 2400 },
    { day: "Tue", earnings: 1800, projected: 2200 },
    { day: "Wed", earnings: 2450, projected: 2600 },
    { day: "Thu", earnings: 1900, projected: 2300 },
    { day: "Fri", earnings: 2800, projected: 3000 },
    { day: "Sat", earnings: 3200, projected: 3400 },
    { day: "Sun", earnings: 2900, projected: 3100 },
  ]

  const maxEarnings = Math.max(...earningsByDay.map(d => Math.max(d.earnings, d.projected)))
  const minEarnings = Math.min(...earningsByDay.map(d => Math.min(d.earnings, d.projected)))

  const chartWidth = 100
  const chartHeight = 100
  const getX = (index: number) => (index / (earningsByDay.length - 1)) * chartWidth
  const getY = (value: number) => chartHeight - ((value - minEarnings) / (maxEarnings - minEarnings)) * chartHeight

  const [hoveredDay, setHoveredDay] = useState<number | null>(null)

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2 tracking-tight">performance analytics</h1>
        <p className="text-gray-600 font-medium">gain insights into your teaching impact and revenue</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <Card key={idx} className="bg-white border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 rounded-3xl">
              <CardContent className="p-6">
                <Icon className="w-8 h-8 text-blue-500 mb-3" />
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">{stat.title.toLowerCase()}</p>
                <p className="text-2xl font-black text-slate-900 tracking-tighter">{stat.value}</p>
                <p className="text-[10px] font-bold text-blue-500 mt-2 uppercase tracking-tight">{stat.change}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Detailed Earnings Breakdown */}
        <Card className="md:col-span-2 bg-white border-slate-200 rounded-[24px] shadow-sm">
          <CardHeader className="border-b border-slate-100">
            <CardTitle className="text-slate-900 flex items-center gap-2 font-bold tracking-tight">
              <TrendingUp className="w-5 h-5 text-blue-500" />
              daily earnings breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-100">
              {earningsByDay.map((day, idx) => (
                <div key={idx} className="p-5 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{day.day}, Feb {idx + 3}</p>
                      <p className="text-xs text-gray-500">Total revenue</p>
                    </div>
                    <p className="text-xl font-black text-blue-600">Rs. {day.earnings.toLocaleString()}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Understanding Props & State</span>
                      <span className="font-semibold text-gray-900">Rs. {Math.floor(day.earnings * 0.4).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Intro to React Hooks</span>
                      <span className="font-semibold text-gray-900">Rs. {Math.floor(day.earnings * 0.35).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Advanced State Management</span>
                      <span className="font-semibold text-gray-900">Rs. {Math.floor(day.earnings * 0.25).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Engagement Insights */}
        <Card className="bg-white border-slate-200 rounded-[24px] shadow-sm">
          <CardHeader className="border-b border-slate-100">
            <CardTitle className="text-slate-900 flex items-center gap-2 font-bold tracking-tight">
              <Star className="w-5 h-5 text-blue-500" />
              engagement scores
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-5">
            {[
              { label: "watch ratio", score: "92%", color: "text-emerald-500" },
              { label: "quiz pass rate", score: "78%", color: "text-blue-500" },
              { label: "revisit rate", score: "45%", color: "text-indigo-500" },
              { label: "student activity", score: "88%", color: "text-blue-500" },
            ].map((insight, idx) => (
              <div key={idx} className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-all group">
                <span className="text-xs font-bold text-gray-600 group-hover:text-slate-900 transition-colors uppercase tracking-wide">{insight.label}</span>
                <span className={cn("text-lg font-black tracking-tighter", insight.color)}>{insight.score}</span>
              </div>
            ))}

            <div className="mt-4 p-4 rounded-2xl bg-blue-50 border border-blue-100 flex gap-3">
              <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
              <p className="text-[11px] text-gray-600 leading-tight font-medium lowercase">
                your engagement scores are higher than 95% of teachers in your category. keep up the ethical learning standards!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
