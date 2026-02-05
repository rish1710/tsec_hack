"use client"

import React, { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { Send, BookOpen, Clock, IndianRupee, Sparkles, Package, RotateCcw } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

// Types matching Backend API
type ModuleRecommendation = {
  module_id: string
  title: string
  estimated_minutes: number
  estimated_cost: number
}

type ChatResponse = {
  intent: string
  field: string
  recommended_modules: ModuleRecommendation[]
  bundle_offer?: string
  explanation: string
}

type Message = {
  id: number
  sender: "user" | "murph"
  text: string
  recommendations?: ModuleRecommendation[]
  bundle?: string
  isRevisit?: boolean
}

export function MurphChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "murph",
      text: "hi there! i'm murph, your learning guide. i help you discover the right modules before you start learning. what would you like to explore today? you can tell me about a subject (like programming, math, music) or a specific skill you want to learn.",
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    // Load History
    fetch("http://127.0.0.1:8000/api/chat/history/student_1")
      .then(res => res.json())
      .then(data => {
        if (data.history && data.history.length > 0) {
          // Map backend history to UI format
          const loadedMsgs: Message[] = data.history.map((m: any) => ({
            id: m.id,
            sender: m.sender,
            text: m.text,
            recommendations: m.recommendations,
            bundle: m.bundle
          }))
          // Combine with initial greeting if history is empty, or just replace
          setMessages(prev => [...loadedMsgs])
        }
      })
      .catch(err => console.error("Failed to load chat history", err))
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = input.trim()
    setMessages((prev: Message[]) => [
      ...prev,
      { id: prev.length + 1, sender: "user", text: userMessage.toLowerCase() },
    ])
    setInput("")
    setIsTyping(true)

    try {
      // Map history for backend (filtering out current user message which is appended locally)
      const history = messages.map(m => ({
        sender: m.sender,
        text: m.text
      }))

      // Call Backend API
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          conversation_history: history
        }),
      })

      if (!res.ok) throw new Error("Failed to fetch response")

      const data: ChatResponse = await res.json()

      setTimeout(() => {
        setMessages((prev: Message[]) => [
          ...prev,
          {
            id: prev.length + 1,
            sender: "murph",
            text: data.explanation.toLowerCase(),
            recommendations: data.recommended_modules,
            bundle: data.bundle_offer,
          },
        ])
        setIsTyping(false)
      }, 500)

    } catch (error) {
      console.error("Chat Error:", error)
      setIsTyping(false)
      setMessages((prev: Message[]) => [
        ...prev,
        {
          id: prev.length + 1,
          sender: "murph",
          text: "i'm having trouble connecting to my brain right now. please try again later.",
        },
      ])
    }
  }

  return (
    <Card className="bg-white border-slate-200 shadow-xl rounded-[32px] overflow-hidden">
      <CardHeader className="bg-slate-50 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-blue-50 border border-blue-100">
              <Sparkles className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <CardTitle className="text-slate-900 text-xl font-bold tracking-tight">ask murph</CardTitle>
              <CardDescription className="text-gray-600 text-sm font-medium">
                your learning guide
              </CardDescription>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {/* Chat Messages */}
        <div className="h-[400px] overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-blue-500/20 scrollbar-track-transparent">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300",
                message.sender === "user" ? "flex-row-reverse" : "flex-row"
              )}
            >
              {message.sender === "murph" && (
                <div className="p-2.5 rounded-2xl bg-blue-50 border border-blue-100 h-fit">
                  <Sparkles className="w-4 h-4 text-blue-500" />
                </div>
              )}
              <div
                className={cn(
                  "max-w-[85%] rounded-[24px] px-5 py-3.5 shadow-sm",
                  message.sender === "user"
                    ? "bg-blue-500 text-white font-bold"
                    : "bg-slate-50 border border-slate-200 text-slate-900"
                )}
              >
                <p className="text-[14px] leading-relaxed whitespace-pre-line">
                  {message.text}
                </p>


                {/* Module Recommendations */}
                {message.recommendations && message.recommendations.length > 0 && (
                  <div className="mt-4 space-y-3">
                    {message.recommendations.map((module, idx) => (
                      <Link
                        key={idx}
                        href={`/student/course/${module.module_id}`}
                        className="block p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all duration-300 group"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-sm font-bold text-slate-900 group-hover:text-blue-600">
                            {module.title.toLowerCase()}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[12px]">
                          <div className="flex items-center gap-3 text-gray-600">
                            <span className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-blue-500" />
                              {module.estimated_minutes} min
                            </span>
                          </div>
                          <span className="font-bold text-blue-600">
                            Rs. {module.estimated_cost}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {/* Bundle Offer */}
                {message.bundle && (
                  <div className="mt-4 p-4 rounded-2xl bg-blue-50 border border-blue-100">
                    <div className="flex items-center gap-2 mb-2">
                      <Package className="w-4 h-4 text-blue-500" />
                      <span className="text-sm font-bold text-slate-900 tracking-tight">bundle offer</span>
                    </div>
                    <p className="text-[13px] text-gray-600 leading-relaxed font-medium">{message.bundle.toLowerCase()}</p>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 animate-pulse">
              <div className="p-2.5 rounded-2xl bg-blue-50 border border-blue-100 h-fit">
                <Sparkles className="w-4 h-4 text-blue-500" />
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-[24px] px-5 py-4">
                <div className="flex gap-1.5">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <div className="p-6 bg-slate-50 border-t border-slate-100">
          <form onSubmit={handleSend} className="flex gap-3">
            <div className="relative flex-1">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="tell me what you want to learn..."
                className="bg-white border-slate-200 text-slate-900 placeholder:text-gray-400 rounded-2xl h-12 focus:border-blue-500 transition-all font-medium pl-5"
              />
            </div>
            <Button type="submit" size="icon" className="bg-blue-500 hover:bg-blue-400 text-white h-12 w-12 rounded-2xl shadow-[0_4px_15px_rgba(59,130,246,0.3)] transition-all shrink-0">
              <Send className="w-5 h-5" />
              <span className="sr-only">Send message</span>
            </Button>
          </form>

          {/* Quick Suggestions */}
          <div className="flex flex-wrap gap-2 mt-4">
            {["learn ai/ml", "python basics", "cybersecurity"].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => setInput(suggestion)}
                className="text-[11px] font-bold px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 border border-blue-100 hover:border-blue-300 hover:bg-blue-100 transition-all active:scale-95 tracking-wide"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
