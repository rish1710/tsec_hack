"use client"

import React from "react"

import { useState } from "react"
import Link from "next/link"
import { Send, Play, Clock, BookOpen, ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function StudentDashboard() {
  const [message, setMessage] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // UI only - no backend logic
    setMessage("")
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Chat Interface */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <div className="p-2 rounded-xl bg-gradient-to-br from-orange-100 to-orange-50">
              <BookOpen className="w-5 h-5 text-primary" />
            </div>
            Ask Murph
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Tell me what you want to learn today, and I will find the perfect session for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="min-h-[200px] mb-4 p-4 rounded-2xl bg-gradient-to-br from-orange-50/80 to-white/80 border border-orange-100/50">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-orange-100 to-orange-50">
                <BookOpen className="w-4 h-4 text-primary" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">Murph</p>
                <p className="text-muted-foreground">
                  {"Hi there! I'm Murph, your learning assistant. What would you like to learn today? I can help you find teachers for subjects like mathematics, programming, languages, music, and more."}
                </p>
              </div>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What do you want to learn today?"
              className="flex-1 bg-white/80 border-orange-100/50 text-foreground placeholder:text-muted-foreground focus-visible:ring-primary"
            />
            <Button type="submit" size="icon" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Send className="w-4 h-4" />
              <span className="sr-only">Send message</span>
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Dashboard Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Active Session Card */}
        <Card className="glass-card group hover:shadow-xl hover:shadow-orange-200/20 transition-all">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Play className="w-5 h-5 text-primary" />
              Active Session
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-50/80 to-white/80 border border-orange-100/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">Introduction to Python</span>
                  <span className="text-xs text-primary font-medium px-2 py-1 rounded-full bg-primary/10">
                    Live
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">with Priya Sharma</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">12 min</span>
                  </div>
                  <span className="text-sm font-medium text-primary">Rs. 60</span>
                </div>
              </div>
              <Button asChild variant="outline" className="w-full border-orange-200/50 text-foreground hover:bg-orange-50 hover:text-foreground bg-white/50">
                <Link href="/student/live" className="flex items-center justify-center gap-2">
                  Join Session
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Last Learning Summary Card */}
        <Card className="glass-card group hover:shadow-xl hover:shadow-orange-200/20 transition-all">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Clock className="w-5 h-5 text-primary" />
              Last Learning Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-50/80 to-white/80 border border-orange-100/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">React Fundamentals</span>
                  <span className="text-xs text-muted-foreground">Yesterday</span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">with Arjun Patel</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Duration</span>
                    <span className="text-foreground">45 min</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Total Cost</span>
                    <span className="text-foreground">Rs. 225</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Covered: Components, Props, State management basics, and JSX syntax.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
