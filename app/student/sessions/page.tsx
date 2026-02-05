"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Play, Clock, Star, ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

type AvailableSession = {
  id: number
  title: string
  teacher: string
  rating: number
  pricePerMin: number
  topics: string[]
}

export default function SessionsPage() {
  const [availableSessions, setAvailableSessions] = useState<AvailableSession[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("http://127.0.0.1:8000/student/sessions")
      .then(res => res.json())
      .then(data => {
        setAvailableSessions(data.sessions)
        setLoading(false)
      })
      .catch(err => {
        console.error("Failed to fetch sessions:", err)
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="p-8 text-center text-cyan-400">loading available sessions...</div>

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">available sessions</h1>
        <p className="text-gray-400">browse and join live learning sessions</p>
      </div>

      <div className="space-y-4">
        {availableSessions.length === 0 ? (
          <p className="text-center py-12 text-gray-500 border border-dashed border-gray-800 rounded-3xl">no sessions available at the moment.</p>
        ) : (
          availableSessions.map((session) => (
            <Card key={session.id} className="bg-black/70 backdrop-blur-xl border-cyan-500/20 group hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all duration-300 rounded-3xl overflow-hidden shadow-2xl">
              <CardHeader className="relative z-10">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg font-bold text-white mb-0.5">{session.title.toLowerCase()}</CardTitle>
                    <CardDescription className="text-gray-400 text-sm">with {session.teacher.toLowerCase()}</CardDescription>
                  </div>
                  <div className="flex items-center gap-1.5 text-cyan-400 bg-cyan-950/40 py-1 px-3 rounded-full border border-cyan-500/30">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-bold tracking-tighter">{session.rating}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="flex flex-wrap gap-2 mb-6">
                  {session.topics.map((topic) => (
                    <span key={topic} className="text-[11px] px-2.5 py-1 rounded-full bg-cyan-950/30 border border-cyan-400/20 text-gray-300 font-medium tracking-wide">
                      {topic.toLowerCase()}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  <div className="flex items-center gap-2 text-cyan-400/80">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm font-bold tracking-tight">Rs. {session.pricePerMin}/min</span>
                  </div>
                  <Button asChild size="sm" className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-full px-6 h-10 shadow-[0_4px_15px_rgba(6,182,212,0.3)] hover:scale-105 transition-all">
                    <Link href="/student/live" className="flex items-center gap-2">
                      <Play className="w-4 h-4" />
                      join
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
