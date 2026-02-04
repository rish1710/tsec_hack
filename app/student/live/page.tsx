"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Clock, DollarSign, User, BookOpen, Phone, RefreshCcw, Shield } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function LiveSessionPage() {
  const router = useRouter()
  const [seconds, setSeconds] = useState(720) // Start at 12 minutes
  const pricePerMinute = 5

  useEffect(() => {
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
    router.push("/student")
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      {/* Session Status */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-600 mb-4">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span className="text-sm font-medium">Session in Progress</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground">Introduction to Python</h1>
      </div>

      {/* Timer and Cost Display */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="glass-card">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <div className="p-3 rounded-2xl bg-orange-100 mb-3">
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
              <p className="text-4xl font-bold text-foreground font-mono tracking-wider">
                {formatTime(seconds)}
              </p>
              <p className="text-sm text-muted-foreground mt-1">Session Duration</p>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <div className="p-3 rounded-2xl bg-orange-100 mb-3">
                <DollarSign className="w-8 h-8 text-orange-600" />
              </div>
              <p className="text-4xl font-bold text-foreground font-mono tracking-wider">
                Rs. {currentCost}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                @ Rs. {pricePerMinute}/min
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Teacher Info */}
      <Card className="glass-card">
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center">
              <User className="w-8 h-8 text-orange-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-foreground">Priya Sharma</h3>
              <p className="text-muted-foreground">Python Expert</p>
              <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                <BookOpen className="w-4 h-4" />
                <span>500+ sessions completed</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Topic Card */}
      <Card className="glass-card">
        <CardContent className="pt-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Current Topic</h3>
          <p className="text-foreground">Variables, Data Types, and Basic Operations in Python</p>
          <div className="flex flex-wrap gap-2 mt-3">
            <span className="text-xs px-2 py-1 rounded-full bg-orange-100/80 text-foreground">
              Variables
            </span>
            <span className="text-xs px-2 py-1 rounded-full bg-orange-100/80 text-foreground">
              Strings
            </span>
            <span className="text-xs px-2 py-1 rounded-full bg-orange-100/80 text-foreground">
              Numbers
            </span>
            <span className="text-xs px-2 py-1 rounded-full bg-orange-100/80 text-foreground">
              Lists
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Transparency Notice */}
      <div className="space-y-3">
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-gradient-to-br from-orange-50/80 to-white/80 border border-orange-100/50">
          <RefreshCcw className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-medium text-gray-700">Automatic Refund Guarantee</p>
            <p className="text-xs text-muted-foreground">End anytime - unused prepaid time is automatically refunded.</p>
          </div>
        </div>
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-gradient-to-br from-green-50/80 to-white/80 border border-green-100/50">
          <Shield className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-medium text-gray-700">No Pressure Rating</p>
            <p className="text-xs text-muted-foreground">Your review only counts based on your actual engagement with the content.</p>
          </div>
        </div>
      </div>

      {/* End Session Button */}
      <Button 
        onClick={handleEndSession}
        size="lg"
        className="w-full bg-destructive text-destructive-foreground hover:bg-destructive/90"
      >
        <Phone className="w-5 h-5 mr-2 rotate-[135deg]" />
        End Session
      </Button>
    </div>
  )
}
