"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { Play, Clock, ArrowRight, BookOpen, Star, Sparkles } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MurphChatbot } from "@/components/murph-chatbot"

interface Course {
  id: string
  title: string
  category: string
  description: string
  duration_minutes: number
  price_per_minute: number
  estimated_cost: number
  teacher: string
  rating: number
  level: string
  tags: string[]
}

export default function StudentDashboard() {
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("http://127.0.0.1:8000/courses")
      .then(res => res.json())
      .then(data => {
        setCourses(data.courses)
        setLoading(false)
      })
      .catch(err => {
        console.error("Failed to fetch courses:", err)
        setLoading(false)
      })
  }, [])

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
      {/* Murph Chatbot */}
      <section>
        <MurphChatbot />
      </section>

      {/* Dashboard Overview */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Active Session Card */}
        <Link href="/student/demo">
          <Card className="bg-white border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 rounded-[24px] cursor-pointer">
            <CardHeader className="border-b border-slate-100">
              <CardTitle className="flex items-center gap-2 text-slate-900 font-bold tracking-tight">
                <Play className="w-5 h-5 text-blue-500" />
                active module
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-blue-50 border border-blue-100">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-bold text-slate-900 tracking-tight">introduction to python</span>
                    <span className="text-[10px] text-blue-600 font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200">
                      learning
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 mb-4 font-medium">with your instructor</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm font-bold">12 min watched</span>
                    </div>
                    <span className="text-sm font-black text-blue-600 tracking-tighter">Rs. 60</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest text-center">recorded session • play anytime</p>
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* Last Learning Summary Card */}
        <Card className="bg-white/80 backdrop-blur-xl border-blue-500/20 group hover:border-blue-500/40 hover:shadow-xl transition-all duration-300 rounded-[32px] overflow-hidden">
          <CardHeader className="bg-black/5 border-b border-black/5">
            <CardTitle className="flex items-center gap-2 text-slate-900 font-bold tracking-tight">
              <Clock className="w-5 h-5 text-blue-600" />
              last learning summary
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-blue-50/50 border border-blue-500/10 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-bold text-slate-900 tracking-tight">react fundamentals</span>
                  <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">yesterday</span>
                </div>
                <p className="text-sm text-slate-500 mb-4 font-medium">with arjun patel</p>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400 font-bold uppercase tracking-tighter text-[11px]">duration</span>
                    <span className="text-slate-900 font-bold">45 min</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400 font-bold uppercase tracking-tighter text-[11px]">total cost</span>
                    <span className="text-slate-900 font-bold">Rs. 225</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                covered: components, props, state management basics, and jsx syntax.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Explore Modules Section */}
      <section className="space-y-6 pb-12">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-blue-600" />
              explore modules
            </h2>
            <p className="text-slate-500 font-medium mt-1">discover expert-led pre-recorded learning modules</p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-64 rounded-3xl bg-blue-950/20 border border-blue-500/10 animate-pulse" />
            ))}
          </div>
        ) : courses.length === 0 ? (
          <div className="p-12 text-center border-2 border-dashed border-white/5 rounded-[40px] bg-white/5">
            <BookOpen className="w-12 h-12 text-gray-700 mx-auto mb-4" />
            <p className="text-gray-500 font-bold text-lg">no courses found at the moment.</p>
            <p className="text-gray-600 text-sm mt-1">check back later for new modules</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Link key={course.id} href={`/student/course/${course.id}`}>
                <Card className="h-full bg-white/70 backdrop-blur-xl border-blue-500/10 hover:border-blue-500/40 group transition-all duration-500 rounded-[32px] overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] px-2.5 py-1 rounded-full bg-blue-100/50 border border-blue-500/20 text-blue-700 font-black uppercase tracking-widest">
                        {course.category.toLowerCase()}
                      </span>
                      <div className="flex items-center gap-1 text-blue-600">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className="text-xs font-bold tabular-nums">{course.rating}</span>
                      </div>
                    </div>
                    <CardTitle className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">
                      {course.title.toLowerCase()}
                    </CardTitle>
                    <CardDescription className="text-gray-500 text-xs font-medium pt-1 line-clamp-2">
                      by {course.teacher.toLowerCase()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-xs pt-4 border-t border-black/5">
                      <div className="flex items-center gap-2 text-slate-500">
                        <Clock className="w-4 h-4 text-blue-600/50" />
                        <span className="font-bold">{course.duration_minutes} min</span>
                      </div>
                      <span className="font-black text-slate-700 tracking-widest uppercase text-[10px] bg-black/5 px-2 py-1 rounded-md">
                        {course.level}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-blue-600 font-black text-base tracking-tighter">Rs. {course.estimated_cost}</p>
                      <div className="w-8 h-8 rounded-full bg-blue-600/10 flex items-center justify-center group-hover:bg-blue-600 transition-all duration-500">
                        <ArrowRight className="w-4 h-4 text-blue-600 group-hover:text-white" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
