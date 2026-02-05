"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Clock, DollarSign, User, BookOpen, Phone, RefreshCcw, Shield } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function LiveSessionPage() {
  const router = useRouter()
  const [seconds, setSeconds] = useState(0) // Start at 0 for demo logic
  const [sessionId, setSessionId] = useState<string | null>(null)
  const pricePerMinute = 5

  useEffect(() => {
    // START SESSION ON MOUNT
    const startSession = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/session/start", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            user_id: "demo_user",
            module_id: "demo_module"
          }),
        })

        type SessionStartResponse = {
          session_id: string
          start_time: string
        }

        const data: SessionStartResponse = await res.json()
        setSessionId(data.session_id)
        console.log("Session Started:", data.session_id)
      } catch (err) {
        console.error("Failed to start session:", err)
      }
    }

    startSession()

    const interval = setInterval(() => {
      setSeconds((s) => s + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60)
    const secs = totalSeconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const currentCost = Math.floor(seconds / 60) * pricePerMinute

  const handleEndSession = () => {
    if (sessionId) {
      // Redirect to summary with session ID to trigger processing there
      router.push(`/student/summary?sessionId=${sessionId}`)
    } else {
      // Fallback if session didn't start properly
      router.push("/student")
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      {/* Session Status */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-blue-700 mb-4">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-sm font-medium">session in progress</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">introduction to python</h1>
      </div>

      {/* Timer and Cost Display */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-white border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 rounded-[24px]">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <div className="p-3 rounded-2xl bg-blue-50 border border-blue-100 mb-3">
                <Clock className="w-8 h-8 text-blue-500" />
              </div>
              <p className="text-4xl font-bold text-slate-900 font-mono tracking-wider tabular-nums">
                {formatTime(seconds)}
              </p>
              <p className="text-sm text-slate-500 mt-1">session duration</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 rounded-[24px]">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <div className="p-3 rounded-2xl bg-blue-50 border border-blue-100 mb-3">
                <DollarSign className="w-8 h-8 text-blue-500" />
              </div>
              <p className="text-4xl font-bold text-slate-900 font-mono tracking-wider tabular-nums">
                Rs. {currentCost}
              </p>
              <p className="text-sm text-slate-500 mt-1">
                @ Rs. {pricePerMinute}/min
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Teacher Info */}
      <Card className="bg-white border-slate-200 rounded-[24px]">
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center">
              <User className="w-8 h-8 text-blue-500" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-900">your instructor</h3>
              <p className="text-slate-500">python expert</p>
              <div className="flex items-center gap-2 mt-1 text-sm text-slate-400 font-medium">
                <BookOpen className="w-4 h-4" />
                <span>500+ sessions completed</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Topic Card */}
      <Card className="bg-white border-slate-200 rounded-[24px]">
        <CardContent className="pt-6">
          <h3 className="text-sm font-bold text-slate-500 mb-2 uppercase tracking-wide">current topic</h3>
          <p className="text-slate-900 font-medium tracking-tight">variables, data types, and basic operations in python</p>
          <div className="flex flex-wrap gap-2 mt-3">
            {["variables", "strings", "numbers", "lists"].map(tag => (
              <span key={tag} className="text-[11px] px-2.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-bold uppercase tracking-widest">
                {tag}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Transparency Notice */}
      <div className="space-y-3">
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-blue-50 border border-blue-100">
          <RefreshCcw className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-bold text-slate-900 transition-colors">automatic refund guarantee</p>
            <p className="text-xs text-slate-500 font-medium">end anytime - unused prepaid time is automatically refunded.</p>
          </div>
        </div>
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-emerald-50 border border-emerald-500/10 backdrop-blur-md shadow-sm">
          <Shield className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-bold text-slate-900 transition-colors">no pressure rating</p>
            <p className="text-xs text-emerald-700/80 font-medium">your review only counts based on your actual engagement with the content.</p>
          </div>
        </div>
      </div>

      {/* End Session Button */}
      <Button
        onClick={handleEndSession}
        size="lg"
        className="w-full bg-red-600 hover:bg-red-500 text-white font-bold rounded-full h-14 shadow-[0_8px_20px_rgba(220,38,38,0.3)] hover:shadow-[0_12px_24px_rgba(220,38,38,0.4)] transition-all duration-300 transform active:scale-[0.98]"
      >
        <Phone className="w-5 h-5 mr-2 rotate-[135deg]" />
        end session
      </Button>
    </div>
  )
}
