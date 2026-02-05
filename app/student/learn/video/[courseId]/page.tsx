"use client"

import { useState, useRef, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Play, Lock, AlertCircle, X, CheckCircle, Clock, Award, DollarSign, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"

// --- Mock Quiz Data for Demo ---
const QUIZZES = [
    {
        timestamp: 10,
        id: 1,
        question: "What is the primary goal of this module?",
        options: ["To confuse you", "To build a foundation", "To waste time", "Rocket Science"],
        correct: 1
    },
    {
        timestamp: 45,
        id: 2,
        question: "Which concept was just explained?",
        options: ["Polymorphism", "Quantum Entanglement", "Basic Syntax", "Cooking"],
        correct: 2
    }
]

export default function VideoSessionPage() {
    const params = useParams()
    const router = useRouter()

    // Fix: Param name matches folder name [courseId]
    const courseId = params.courseId as string
    const videoRef = useRef<HTMLVideoElement>(null)

    // State
    const [phase, setPhase] = useState<"preview" | "locked" | "active" | "quiz" | "summary">("preview")

    // Default mock course to show immediately
    // Fix: Handle potential undefined courseId gracefully
    const defaultTitle = courseId ? courseId.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase()) : "Course"

    const [course, setCourse] = useState<any>({
        id: courseId || "demo",
        title: defaultTitle,
        category: "Module",
        description: "Introduction to " + defaultTitle,
        duration_minutes: 45,
        price_per_minute: 5.0,
        teacher: "Murph AI",
        level: "Beginner"
    })

    const [sessionId, setSessionId] = useState<string | null>(null)
    const [balance, setBalance] = useState(500.0) // Optimistic balance, default to 500
    const [paymentProcessing, setPaymentProcessing] = useState(false)
    const [activeQuiz, setActiveQuiz] = useState<any>(null)
    const [quizMetrics, setQuizMetrics] = useState<{ shown: number[], correct: number, total: number }>({ shown: [], correct: 0, total: 0 })

    // Restored/New State
    const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({})
    const [rating, setRating] = useState(0)
    const [feedback, setFeedback] = useState("")

    const [startTime, setStartTime] = useState<number | null>(null)
    const [elapsedTime, setElapsedTime] = useState(0)
    const [totalCost, setTotalCost] = useState(0)
    const [refundAmount, setRefundAmount] = useState(0)

    const [detailedRatings, setDetailedRatings] = useState({
        clarity: 0,
        pace: 0,
        usefulness: 0,
        depth: 0
    })
    const [isSubmitting, setIsSubmitting] = useState(false)

    // Load Course (Background refresh)
    useEffect(() => {
        if (courseId) {
            // Try to fetch real details, but don't block UI
            fetch(`http://127.0.0.1:8000/courses/${courseId}`)
                .then(res => {
                    if (res.ok) return res.json()
                    throw new Error("Not found")
                })
                .then(data => setCourse(data))
                .catch(() => console.log("Using default course data"))

            // Check balance
            fetch("http://127.0.0.1:8000/api/wallet/balance")
                .then(res => res.json())
                .then(data => setBalance(parseFloat(data.availableBalance || "0")))
                .catch(err => console.error("Failed to load balance", err))
        }
    }, [courseId])

    // Video Logic
    const handleTimeUpdate = () => {
        if (!videoRef.current) return
        const time = videoRef.current.currentTime

        // 1. Preview Lock Logic
        if (phase === "preview" && time >= 20) {
            videoRef.current.pause()
            setPhase("locked")
            return
        }

        // 2. Quiz Trigger Logic
        if (phase === "active") {
            const nextQuiz = QUIZZES.find(q => Math.abs(q.timestamp - time) < 0.5 && !quizMetrics.shown.includes(q.id))
            if (nextQuiz) {
                videoRef.current.pause()
                setActiveQuiz(nextQuiz)
                setPhase("quiz")
                setQuizMetrics(prev => ({ ...prev, shown: [...prev.shown, nextQuiz.id] }))
            }
        }
    }

    const handlePayment = async () => {
        setPaymentProcessing(true)

        // Pre-check balance
        const requiredAmount = course.estimated_cost || 0
        if (balance < requiredAmount) {
            alert(`Insufficient funds! This course costs Rs. ${requiredAmount}. Please deposit (Current: ${balance})`)
            router.push("/student/payments/deposit/funding")
            setPaymentProcessing(false)
            return
        }

        try {
            // Start Session via Backend
            const res = await fetch("http://127.0.0.1:8000/api/session/start", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    amount: String(course.estimated_cost || 500),
                    rate_per_minute: course?.price_per_minute || 5.0,
                    session_title: course?.title || "Live Session",
                    user_id: "student_1",
                    total_duration_seconds: (course?.duration_minutes || 45) * 60
                })
            })
            const data = await res.json()

            if (data.session_id) {
                setSessionId(data.session_id)
                setStartTime(Date.now())
                setPhase("active")
                videoRef.current?.play()
            } else {
                alert("Payment Failed! Insufficient funds.")
                router.push("/student/payments/deposit/funding")
            }
        } catch (e) {
            console.error("Payment error", e)
            alert("Connection error during payment.")
        } finally {
            setPaymentProcessing(false)
        }
    }

    const handleQuizAnswer = (optionIndex: number) => {
        const isCorrect = optionIndex === activeQuiz.correct
        setQuizMetrics(prev => ({
            ...prev,
            correct: prev.correct + (isCorrect ? 1 : 0),
            total: prev.total + 1
        }))
        setQuizAnswers(prev => ({ ...prev, [activeQuiz.id]: optionIndex }))

        // Wait a moment then resume
        setTimeout(() => {
            setActiveQuiz(null)
            setPhase("active")
            videoRef.current?.play()
        }, 1000)
    }

    const handleEndSession = async () => {
        if (!sessionId || !startTime) return

        // Calculate final stats locally first for immediate UI
        const now = Date.now()
        const durationSec = (now - startTime) / 1000
        setElapsedTime(durationSec)

        // End Session via Backend
        try {
            const res = await fetch("http://127.0.0.1:8000/api/session/end", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    session_id: sessionId,
                    user_id: "student_1",
                    duration_seconds: durationSec
                })
            })
            const data = await res.json()

            // Backend returns: { summary: { amount_charged, amount_refunded } }
            const summary = data.summary || {}
            setTotalCost(summary.amount_charged || 0)
            setRefundAmount(summary.amount_refunded || 0)
            setPhase("summary")
        } catch (e) {
            console.error("End session error", e)
            setPhase("summary") // Force summary anyway
        }
    }

    const handleFeedbackSubmit = async () => {
        if (!sessionId) {
            router.push("/student")
            return
        }

        setIsSubmitting(true)
        try {
            // Default to 5 if 0 to avoid punishing teacher for skipped ratings
            // or maybe alert user to rate? Let's assume defaults for smooth UX
            const getRating = (val: number) => val || rating || 5

            await fetch("http://127.0.0.1:8000/api/session/feedback", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    session_id: sessionId,
                    teacher_id: "murph_ai", // Normalized ID for consistent lookup
                    rating_inputs: {
                        overall_rating: rating || 5, // fallback
                        clarity_rating: getRating(detailedRatings.clarity),
                        pace_rating: getRating(detailedRatings.pace),
                        usefulness_rating: getRating(detailedRatings.usefulness),
                        depth_rating: getRating(detailedRatings.depth)
                    },
                    feedback_note: feedback
                })
            })
            // Success!
            router.push("/student")
        } catch (e) {
            console.error("Feedback submission error", e)
            // Navigate anyway so user isn't stuck
            router.push("/student")
        } finally {
            setIsSubmitting(false)
        }
    }

    // Star Input Component Helper
    const StarRating = ({ label, value, onChange }: { label: string, value: number, onChange: (v: number) => void }) => (
        <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600 capitalize">{label}</span>
            <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                    <button key={s} onClick={() => onChange(s)} className="focus:outline-none transition-transform hover:scale-110">
                        <Star className={`w-4 h-4 ${value >= s ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'}`} />
                    </button>
                ))}
            </div>
        </div>
    )

    return (
        <div className="min-h-screen bg-white">
            {/* Top Bar */}
            <header className="h-16 border-b border-slate-100 flex items-center justify-between px-6 bg-white sticky top-0 z-50">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => router.back()}>
                        <ArrowLeft className="w-5 h-5 text-slate-500" />
                    </Button>
                    <h1 className="font-bold text-slate-900 truncate max-w-md">{course.title.toLowerCase()}</h1>
                </div>
                {phase === "active" && (
                    <Button
                        onClick={handleEndSession}
                        className="bg-red-500 hover:bg-red-600 text-white font-bold rounded-full px-6 shadow-md animate-pulse"
                    >
                        End Session
                    </Button>
                )}
            </header>

            {/* Main Video Area */}
            <main className="max-w-5xl mx-auto p-6 space-y-6">

                {/* Phase: Locked Overlay */}
                <Dialog open={phase === "locked"}>
                    <DialogContent className="sm:max-w-md bg-white border-2 border-slate-100 shadow-2xl rounded-3xl">
                        <DialogHeader>
                            <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                                <Lock className="w-6 h-6 text-blue-600" />
                            </div>
                            <DialogTitle className="text-center text-2xl font-bold text-slate-900">Unlock Full Access</DialogTitle>
                            <DialogDescription className="text-center text-slate-500">
                                You've watched the free preview. Unlock the full course and interactive quizzes now.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="flex justify-between items-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                                <span className="font-medium text-slate-700">Wallet Balance</span>
                                <Badge variant="outline" className="text-slate-900 border-slate-300">Rs. {balance.toFixed(2)}</Badge>
                            </div>
                            <div className="flex justify-between items-center px-4">
                                <span className="font-bold text-slate-500 text-sm uppercase tracking-wide">Rate</span>
                                <span className="font-bold text-blue-600">Rs. {course.price_per_minute}/min</span>
                            </div>
                        </div>
                        <DialogFooter className="flex flex-col gap-3 sm:flex-col sm:space-x-0 sm:justify-center w-full mt-4">
                            <Button
                                onClick={handlePayment}
                                disabled={paymentProcessing}
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-6 text-lg rounded-2xl shadow-xl shadow-blue-200"
                            >
                                {paymentProcessing ? "Processing (Finternet)..." : `Pay & Unlock`}
                            </Button>
                            <Button variant="ghost" onClick={() => router.push("/student")} className="w-full text-slate-400 hover:text-slate-600 font-medium hover:bg-transparent">
                                no thanks, take me back
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* Phase: Quiz Overlay */}
                <Dialog open={phase === "quiz"}>
                    <DialogContent className="sm:max-w-lg bg-white border-2 border-blue-100 shadow-2xl rounded-3xl" onInteractOutside={(e) => e.preventDefault()}>
                        <DialogHeader>
                            <div className="mx-auto w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
                                <Clock className="w-6 h-6 text-yellow-600" />
                            </div>
                            <DialogTitle className="text-center text-xl font-bold text-slate-900">Quick Check!</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-6 py-2">
                            <p className="text-center text-lg font-medium text-slate-700">{activeQuiz?.question}</p>
                            <div className="grid gap-3">
                                {activeQuiz?.options.map((opt: string, idx: number) => (
                                    <Button
                                        key={idx}
                                        onClick={() => handleQuizAnswer(idx)}
                                        variant="outline"
                                        className="justify-start h-auto py-4 px-6 text-left border-slate-200 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 transition-all rounded-xl"
                                    >
                                        <span className="w-6 h-6 rounded-full border border-slate-300 flex items-center justify-center mr-3 text-xs font-bold text-slate-400">
                                            {String.fromCharCode(65 + idx)}
                                        </span>
                                        {opt}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>

                {/* Phase: Summary */}
                {phase === "summary" && (
                    <div className="fixed inset-0 z-50 bg-white/90 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                        <div className="max-w-2xl w-full bg-white shadow-2xl rounded-[32px] overflow-hidden my-8 border border-slate-100 animate-in fade-in zoom-in duration-300">

                            {/* Header */}
                            <div className="bg-slate-900 p-8 text-center relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
                                <h2 className="text-3xl font-black text-white tracking-tight mb-2 relative z-10">Session Complete!</h2>
                                <p className="text-slate-400 font-medium relative z-10">Here's your learning summary</p>
                            </div>

                            <div className="p-8 space-y-8">
                                {/* Top Stats Row */}
                                <div className="flex flex-col md:flex-row gap-6 items-stretch">

                                    {/* Circular Score Chart */}
                                    <Card className="flex-1 bg-slate-50 border-slate-100 rounded-3xl p-6 flex items-center gap-6">
                                        <div className="relative w-24 h-24 flex-shrink-0">
                                            {/* Simple SVG Donut Chart */}
                                            <svg viewBox="0 0 36 36" className="w-full h-full rotate-[-90deg]">
                                                <path
                                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                                    fill="none"
                                                    stroke="#e2e8f0"
                                                    strokeWidth="4"
                                                />
                                                <path
                                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                                    fill="none"
                                                    stroke={quizMetrics.correct === quizMetrics.total ? "#10b981" : "#3b82f6"}
                                                    strokeWidth="4"
                                                    strokeDasharray={`${(quizMetrics.correct / (quizMetrics.total || 1)) * 100}, 100`}
                                                    className="transition-all duration-1000 ease-out"
                                                />
                                            </svg>
                                            <div className="absolute inset-0 flex items-center justify-center flex-col">
                                                <span className="text-lg font-black text-slate-900">{Math.round((quizMetrics.correct / (quizMetrics.total || 1)) * 100)}%</span>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Overall Score</p>
                                            <p className="text-slate-600 font-medium">You got {quizMetrics.correct} out of {quizMetrics.total} questions right.</p>
                                        </div>
                                    </Card>

                                    {/* Stats Grid */}
                                    <div className="flex-1 grid grid-cols-2 gap-4">
                                        <div className="bg-green-50 p-4 rounded-3xl border border-green-100">
                                            <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Refunded</p>
                                            <p className="text-2xl font-black text-green-700">Rs. {(refundAmount || 0).toFixed(0)}</p>
                                        </div>
                                        <div className="bg-blue-50 p-4 rounded-3xl border border-blue-100">
                                            <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">Time</p>
                                            <p className="text-2xl font-black text-blue-700">{(elapsedTime / 60).toFixed(1)}m</p>
                                        </div>
                                        <div className="col-span-2 bg-slate-50 p-4 rounded-3xl border border-slate-100 flex justify-between items-center">
                                            <div>
                                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Cost</p>
                                                <p className="text-xl font-black text-slate-900">Rs. {totalCost.toFixed(2)}</p>
                                            </div>
                                            <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center">
                                                <DollarSign className="w-5 h-5 text-slate-500" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Quiz Review List */}
                                <div className="space-y-4">
                                    <h3 className="font-bold text-slate-900">Quiz Analysis</h3>
                                    <div className="space-y-3 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                                        {[...new Set(quizMetrics.shown)].map((qId) => {
                                            const quiz = QUIZZES.find(q => q.id === qId)
                                            if (!quiz) return null
                                            const usersChoice = quizAnswers[qId]
                                            const isCorrect = usersChoice === quiz.correct

                                            return (
                                                <div key={qId} className={`p-4 rounded-2xl border ${isCorrect ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
                                                    <p className="font-medium text-slate-900 mb-2">{quiz.question}</p>
                                                    <div className="flex justify-between text-sm">
                                                        <span className={isCorrect ? 'text-green-700 font-bold' : 'text-red-700 font-bold'}>
                                                            Your Answer: {quiz.options[usersChoice]}
                                                        </span>
                                                        {!isCorrect && (
                                                            <span className="text-green-700 font-bold">
                                                                Correct: {quiz.options[quiz.correct]}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            )
                                        })}
                                        {quizMetrics.shown.length === 0 && (
                                            <p className="text-slate-400 italic text-center py-4">No quizzes taken this session.</p>
                                        )}
                                    </div>
                                </div>

                                {/* Rating & Feedback */}
                                <div className="pt-6 border-t border-slate-100 space-y-4">
                                    <div className="grid md:grid-cols-2 gap-8">
                                        {/* Left: Overall Rating */}
                                        <div className="text-center space-y-2">
                                            <h3 className="font-bold text-slate-900">Overall Rating</h3>
                                            <div className="flex justify-center gap-2">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <button
                                                        key={star}
                                                        onClick={() => setRating(star)}
                                                        className="transition-transform hover:scale-110 focus:outline-none"
                                                    >
                                                        <Star
                                                            className={`w-8 h-8 ${rating >= star ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'}`}
                                                        />
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Right: Detailed Ratings */}
                                        <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                            <StarRating label="clarity" value={detailedRatings.clarity} onChange={(v) => setDetailedRatings(prev => ({ ...prev, clarity: v }))} />
                                            <StarRating label="pace" value={detailedRatings.pace} onChange={(v) => setDetailedRatings(prev => ({ ...prev, pace: v }))} />
                                            <StarRating label="usefulness" value={detailedRatings.usefulness} onChange={(v) => setDetailedRatings(prev => ({ ...prev, usefulness: v }))} />
                                            <StarRating label="depth" value={detailedRatings.depth} onChange={(v) => setDetailedRatings(prev => ({ ...prev, depth: v }))} />
                                        </div>
                                    </div>

                                    {/* Feedback Note */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">What did you learn? (Optional)</label>
                                        <Textarea
                                            placeholder="Tell us about your experience..."
                                            value={feedback}
                                            onChange={(e) => setFeedback(e.target.value)}
                                            className="resize-none bg-slate-50 border-slate-200 focus:border-blue-500 rounded-xl"
                                        />
                                    </div>
                                </div>

                                <Button
                                    onClick={handleFeedbackSubmit}
                                    disabled={isSubmitting}
                                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-6 text-lg rounded-2xl shadow-xl transition-all"
                                >
                                    {isSubmitting ? "Submitting..." : "Submit & Return to Dashboard"}
                                </Button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Video Player */}
                <div className="relative aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl shadow-slate-200">
                    <video
                        ref={videoRef}
                        src="/videos/course.mp4"
                        className="w-full h-full object-cover cursor-pointer"
                        controls={false} // Disable native controls
                        autoPlay
                        onTimeUpdate={handleTimeUpdate}
                        onClick={() => {
                            // Simple play/pause toggle
                            if (videoRef.current) {
                                if (videoRef.current.paused) videoRef.current.play()
                                else videoRef.current.pause()
                            }
                        }}
                    />

                    {/* Preview Badge */}
                    {phase === "preview" && (
                        <div className="absolute top-4 left-4 bg-yellow-400 text-black font-black text-xs px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                            Preview Mode
                        </div>
                    )}
                </div>

                {/* Course Info */}
                <div className="space-y-4">
                    <div className="flex items-start justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-2">Module 1: Introduction</h2>
                            <p className="text-slate-500">Unit 1.1 • {course.title.toLowerCase()}</p>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    )
}
