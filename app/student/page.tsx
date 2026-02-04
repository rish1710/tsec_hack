"use client"

import React from "react"
import Link from "next/link"
import { Play, Clock, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MurphChatbot } from "@/components/murph-chatbot"

export default function StudentDashboard() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Murph Chatbot */}
      <MurphChatbot />

      {/* Dashboard Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Active Session Card */}
        <Card className="glass-card group hover:shadow-xl hover:shadow-orange-200/20 transition-all">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Play className="w-5 h-5 text-orange-600" />
              Active Session
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-50/80 to-white/80 border border-orange-100/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">Introduction to Python</span>
                  <span className="text-xs text-orange-600 font-medium px-2 py-1 rounded-full bg-orange-100">
                    Live
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">with Priya Sharma</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">12 min</span>
                  </div>
                  <span className="text-sm font-medium text-orange-600">Rs. 60</span>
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
              <Clock className="w-5 h-5 text-orange-600" />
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
