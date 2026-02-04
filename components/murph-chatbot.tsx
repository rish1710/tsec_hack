"use client"

import React, { useState, useRef, useEffect } from "react"
import { Send, BookOpen, Clock, IndianRupee, Sparkles, Package, RotateCcw } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

// Mock data for modules and learning paths
const learningModules = [
  {
    id: 1,
    name: "Python Fundamentals",
    field: "programming",
    duration: 45,
    pricePerMin: 5,
    teacher: "Priya Sharma",
    rating: 4.8,
    description: "Learn variables, data types, loops, and functions",
    topics: ["Variables", "Loops", "Functions", "Data Types"],
  },
  {
    id: 2,
    name: "React for Beginners",
    field: "programming",
    duration: 60,
    pricePerMin: 6,
    teacher: "Arjun Patel",
    rating: 4.9,
    description: "Components, props, state, and hooks explained",
    topics: ["Components", "Props", "State", "Hooks"],
  },
  {
    id: 3,
    name: "Data Structures & Algorithms",
    field: "programming",
    duration: 90,
    pricePerMin: 7,
    teacher: "Rahul Verma",
    rating: 4.7,
    description: "Arrays, linked lists, trees, and sorting algorithms",
    topics: ["Arrays", "Linked Lists", "Trees", "Sorting"],
  },
  {
    id: 4,
    name: "Calculus Basics",
    field: "mathematics",
    duration: 50,
    pricePerMin: 5,
    teacher: "Sneha Gupta",
    rating: 4.6,
    description: "Limits, derivatives, and integrals made simple",
    topics: ["Limits", "Derivatives", "Integrals"],
  },
  {
    id: 5,
    name: "Linear Algebra",
    field: "mathematics",
    duration: 55,
    pricePerMin: 5,
    teacher: "Amit Kumar",
    rating: 4.8,
    description: "Matrices, vectors, and transformations",
    topics: ["Matrices", "Vectors", "Eigenvalues"],
  },
  {
    id: 6,
    name: "Conversational English",
    field: "language",
    duration: 30,
    pricePerMin: 4,
    teacher: "Maya Singh",
    rating: 4.9,
    description: "Improve your spoken English with real conversations",
    topics: ["Speaking", "Pronunciation", "Vocabulary"],
  },
  {
    id: 7,
    name: "Guitar for Beginners",
    field: "music",
    duration: 40,
    pricePerMin: 6,
    teacher: "Karan Mehta",
    rating: 4.7,
    description: "Learn chords, strumming, and your first songs",
    topics: ["Chords", "Strumming", "Songs"],
  },
  {
    id: 8,
    name: "Digital Marketing Basics",
    field: "business",
    duration: 45,
    pricePerMin: 5,
    teacher: "Neha Kapoor",
    rating: 4.5,
    description: "SEO, social media, and content marketing",
    topics: ["SEO", "Social Media", "Content"],
  },
]

const bundles = [
  {
    id: 1,
    name: "Full Stack Web Dev",
    modules: [1, 2],
    discount: 15,
    description: "Python + React combo for aspiring developers",
  },
  {
    id: 2,
    name: "Math Foundations",
    modules: [4, 5],
    discount: 10,
    description: "Calculus + Linear Algebra for engineering students",
  },
]

// Mock past learning history
const pastLearning = [
  { moduleId: 1, completedAt: "2024-01-15", progress: 100 },
  { moduleId: 4, completedAt: "2024-01-10", progress: 75 },
]

type Message = {
  id: number
  sender: "user" | "murph"
  text: string
  recommendations?: typeof learningModules
  bundle?: typeof bundles[0]
  isRevisit?: boolean
}

type ConversationState = {
  stage: "greeting" | "understanding" | "clarifying" | "recommending" | "pricing" | "complete"
  field?: string
  goal?: string
  level?: string
  interests: string[]
}

export function MurphChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "murph",
      text: "Hi there! I'm Murph, your learning guide. I help you discover the right modules before you start learning. What would you like to explore today? You can tell me about a subject (like programming, math, music) or a specific skill you want to learn.",
    },
  ])
  const [input, setInput] = useState("")
  const [conversationState, setConversationState] = useState<ConversationState>({
    stage: "greeting",
    interests: [],
  })
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const addMurphMessage = (text: string, extras?: Partial<Message>) => {
    setIsTyping(true)
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          sender: "murph",
          text,
          ...extras,
        },
      ])
      setIsTyping(false)
    }, 800)
  }

  const detectIntent = (input: string): { field?: string; goal?: string; level?: string } => {
    const lower = input.toLowerCase()
    
    // Detect field
    let field: string | undefined
    if (lower.includes("python") || lower.includes("react") || lower.includes("programming") || lower.includes("code") || lower.includes("web") || lower.includes("dsa") || lower.includes("algorithm")) {
      field = "programming"
    } else if (lower.includes("math") || lower.includes("calculus") || lower.includes("algebra") || lower.includes("geometry")) {
      field = "mathematics"
    } else if (lower.includes("english") || lower.includes("language") || lower.includes("speak")) {
      field = "language"
    } else if (lower.includes("guitar") || lower.includes("music") || lower.includes("piano") || lower.includes("sing")) {
      field = "music"
    } else if (lower.includes("marketing") || lower.includes("business") || lower.includes("startup")) {
      field = "business"
    }

    // Detect level
    let level: string | undefined
    if (lower.includes("beginner") || lower.includes("start") || lower.includes("new") || lower.includes("basic")) {
      level = "beginner"
    } else if (lower.includes("intermediate") || lower.includes("some experience")) {
      level = "intermediate"
    } else if (lower.includes("advanced") || lower.includes("expert")) {
      level = "advanced"
    }

    // Detect specific goal
    let goal: string | undefined
    if (lower.includes("job") || lower.includes("career") || lower.includes("interview")) {
      goal = "career"
    } else if (lower.includes("exam") || lower.includes("test") || lower.includes("certification")) {
      goal = "exam"
    } else if (lower.includes("hobby") || lower.includes("fun") || lower.includes("interest")) {
      goal = "hobby"
    } else if (lower.includes("project") || lower.includes("build") || lower.includes("create")) {
      goal = "project"
    }

    return { field, goal, level }
  }

  const getRecommendations = (field?: string, level?: string): typeof learningModules => {
    let filtered = learningModules
    
    if (field) {
      filtered = filtered.filter((m) => m.field === field)
    }
    
    if (level === "beginner") {
      filtered = filtered.filter((m) => 
        m.name.toLowerCase().includes("beginner") || 
        m.name.toLowerCase().includes("fundamental") ||
        m.name.toLowerCase().includes("basic")
      )
    }
    
    // If no specific matches, return top rated in the field
    if (filtered.length === 0) {
      filtered = field 
        ? learningModules.filter((m) => m.field === field)
        : learningModules.slice(0, 3)
    }
    
    return filtered.slice(0, 3)
  }

  const checkForRevisits = (): typeof learningModules => {
    return pastLearning
      .filter((p) => p.progress < 100)
      .map((p) => learningModules.find((m) => m.id === p.moduleId))
      .filter(Boolean) as typeof learningModules
  }

  const findRelevantBundle = (field?: string): typeof bundles[0] | undefined => {
    if (field === "programming") return bundles[0]
    if (field === "mathematics") return bundles[1]
    return undefined
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = input.trim()
    setMessages((prev) => [
      ...prev,
      { id: prev.length + 1, sender: "user", text: userMessage },
    ])
    setInput("")

    const intent = detectIntent(userMessage)

    // Update conversation state based on detected intent
    const newState = { ...conversationState }
    if (intent.field) newState.field = intent.field
    if (intent.goal) newState.goal = intent.goal
    if (intent.level) newState.level = intent.level

    // Process based on conversation stage
    if (conversationState.stage === "greeting" || conversationState.stage === "understanding") {
      if (intent.field) {
        // We have a field, ask clarifying questions
        newState.stage = "clarifying"
        setConversationState(newState)

        if (!intent.level) {
          addMurphMessage(
            `Great choice! ${intent.field.charAt(0).toUpperCase() + intent.field.slice(1)} is a fantastic area to explore. To recommend the best modules for you, could you tell me your current level? Are you a beginner, intermediate, or looking for advanced content?`
          )
        } else {
          // We have both field and level, recommend
          newState.stage = "recommending"
          setConversationState(newState)
          const recommendations = getRecommendations(intent.field, intent.level)
          const revisits = checkForRevisits()
          const bundle = findRelevantBundle(intent.field)

          let responseText = `Based on your interest in ${intent.field} at the ${intent.level} level, here are my top recommendations:`
          
          addMurphMessage(responseText, { recommendations })

          // Follow up with bundle or revisit suggestions
          setTimeout(() => {
            if (bundle) {
              addMurphMessage(
                `I also noticed you might be interested in our "${bundle.name}" bundle which includes multiple related modules at ${bundle.discount}% off!`,
                { bundle }
              )
            }
            if (revisits.length > 0) {
              setTimeout(() => {
                addMurphMessage(
                  "You also have some incomplete modules. Would you like to revisit them at a discounted rate?",
                  { recommendations: revisits, isRevisit: true }
                )
              }, 1000)
            }
          }, 1500)
        }
      } else {
        // No clear field detected, ask clarifying question
        newState.stage = "understanding"
        setConversationState(newState)
        addMurphMessage(
          "I'd love to help you find the perfect learning path! Could you tell me more about what area interests you? For example:\n\n- Programming (Python, React, Data Structures)\n- Mathematics (Calculus, Linear Algebra)\n- Languages (English conversation)\n- Music (Guitar, Piano)\n- Business (Digital Marketing)"
        )
      }
    } else if (conversationState.stage === "clarifying") {
      // User is providing more details
      if (intent.level || userMessage.toLowerCase().includes("yes") || userMessage.length < 20) {
        newState.stage = "recommending"
        newState.level = intent.level || "beginner"
        setConversationState(newState)

        const recommendations = getRecommendations(conversationState.field, newState.level)
        const bundle = findRelevantBundle(conversationState.field)

        addMurphMessage(
          `Perfect! Here are the best ${conversationState.field} modules for ${newState.level} learners:`,
          { recommendations }
        )

        if (bundle) {
          setTimeout(() => {
            addMurphMessage(
              `Want to save money? Check out our "${bundle.name}" bundle - ${bundle.description}. You'll save ${bundle.discount}% compared to booking individually!`,
              { bundle }
            )
          }, 1500)
        }
      } else {
        // Need more clarification
        addMurphMessage(
          "Could you specify your experience level? Just say 'beginner', 'intermediate', or 'advanced' and I'll find the perfect match for you!"
        )
      }
    } else if (conversationState.stage === "recommending") {
      // User might be asking about pricing or selecting a module
      if (userMessage.toLowerCase().includes("price") || userMessage.toLowerCase().includes("cost") || userMessage.toLowerCase().includes("how much")) {
        newState.stage = "pricing"
        setConversationState(newState)
        addMurphMessage(
          "Here's how our pricing works:\n\n- You pay per minute of actual learning time\n- Rates vary by teacher (Rs. 4-7 per minute)\n- You can stop anytime - no commitments\n- Bundles offer 10-15% discounts\n- Revisiting past modules gives you 20% off\n\nThe estimated costs shown include the full module duration, but you only pay for what you use!"
        )
      } else if (userMessage.toLowerCase().includes("book") || userMessage.toLowerCase().includes("start") || userMessage.toLowerCase().includes("begin") || userMessage.toLowerCase().includes("yes")) {
        addMurphMessage(
          "Excellent choice! To start a session, simply click on any recommended module above and you'll be connected with your teacher. Remember, you can pause or stop at any time. Happy learning!"
        )
      } else {
        // New query, restart the flow
        newState.stage = "understanding"
        setConversationState(newState)
        const newIntent = detectIntent(userMessage)
        if (newIntent.field) {
          const recommendations = getRecommendations(newIntent.field)
          addMurphMessage(
            `Switching gears! Here are some great ${newIntent.field} modules for you:`,
            { recommendations }
          )
        } else {
          addMurphMessage(
            "Sure, what else would you like to explore? I can help you find modules in programming, math, languages, music, or business."
          )
        }
      }
    } else {
      // Default response
      addMurphMessage(
        "I'm here to help you discover the right learning modules! Tell me what subject interests you, and I'll recommend the best options with transparent pricing."
      )
    }
  }

  const formatPrice = (module: typeof learningModules[0]) => {
    const total = module.duration * module.pricePerMin
    return `Rs. ${total}`
  }

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <div className="p-2 rounded-xl bg-orange-100">
            <Sparkles className="w-5 h-5 text-orange-600" />
          </div>
          Ask Murph
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Your learning guide - I help you discover the right modules before you spend.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Chat Messages */}
        <div className="h-[350px] overflow-y-auto mb-4 p-4 rounded-2xl bg-gradient-to-br from-orange-50/80 to-white/80 border border-orange-100/50 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-3",
                message.sender === "user" ? "flex-row-reverse" : "flex-row"
              )}
            >
              {message.sender === "murph" && (
                <div className="p-2 rounded-xl bg-orange-100 h-fit">
                  <Sparkles className="w-4 h-4 text-orange-600" />
                </div>
              )}
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl px-4 py-3",
                  message.sender === "user"
                    ? "bg-orange-500 text-white"
                    : "bg-white border border-orange-100/50"
                )}
              >
                <p className={cn(
                  "text-sm whitespace-pre-line",
                  message.sender === "murph" && "text-gray-700"
                )}>
                  {message.text}
                </p>

                {/* Module Recommendations */}
                {message.recommendations && message.recommendations.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {message.recommendations.map((module) => (
                      <div
                        key={module.id}
                        className="p-3 rounded-xl bg-orange-50/80 border border-orange-100/50 hover:border-orange-200 transition-all cursor-pointer"
                      >
                        <div className="flex items-start justify-between mb-1">
                          <span className="text-sm font-medium text-gray-800">
                            {message.isRevisit && <RotateCcw className="w-3 h-3 inline mr-1" />}
                            {module.name}
                          </span>
                          <span className="text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full">
                            {module.rating} ★
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mb-2">{module.description}</p>
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-3 text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {module.duration} min
                            </span>
                            <span className="flex items-center gap-1">
                              <IndianRupee className="w-3 h-3" />
                              {module.pricePerMin}/min
                            </span>
                          </div>
                          <span className="font-medium text-orange-600">
                            Est. {formatPrice(module)}
                            {message.isRevisit && <span className="text-green-600 ml-1">(-20%)</span>}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400 mt-1">with {module.teacher}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Bundle Offer */}
                {message.bundle && (
                  <div className="mt-3 p-3 rounded-xl bg-gradient-to-r from-orange-100 to-amber-50 border border-orange-200">
                    <div className="flex items-center gap-2 mb-1">
                      <Package className="w-4 h-4 text-orange-600" />
                      <span className="text-sm font-medium text-gray-800">{message.bundle.name}</span>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                        {message.bundle.discount}% OFF
                      </span>
                    </div>
                    <p className="text-xs text-gray-600">{message.bundle.description}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex gap-3">
              <div className="p-2 rounded-xl bg-orange-100 h-fit">
                <Sparkles className="w-4 h-4 text-orange-600" />
              </div>
              <div className="bg-white border border-orange-100/50 rounded-2xl px-4 py-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <form onSubmit={handleSend} className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tell me what you want to learn..."
            className="flex-1 bg-white/80 border-orange-100/50 text-foreground placeholder:text-muted-foreground focus-visible:ring-orange-400"
          />
          <Button type="submit" size="icon" className="bg-orange-500 hover:bg-orange-600 text-white">
            <Send className="w-4 h-4" />
            <span className="sr-only">Send message</span>
          </Button>
        </form>

        {/* Quick Suggestions */}
        <div className="flex flex-wrap gap-2 mt-3">
          {["Learn Python", "Math help", "English speaking", "Play guitar"].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => setInput(suggestion)}
              className="text-xs px-3 py-1.5 rounded-full bg-orange-50 text-orange-600 hover:bg-orange-100 transition-colors"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
