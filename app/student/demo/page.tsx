"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { MockVideoPlayer } from "@/components/student/mock-video-player"
import { RatingFeedback } from "@/components/student/rating-feedback"
import { PaymentSummary } from "@/components/student/payment-summary"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

type FlowStep = "video" | "rating" | "payment" | "complete"

export default function ActiveModuleDemoPage() {
    const router = useRouter()
    const [step, setStep] = useState<FlowStep>("video")
    const [sessionId] = useState(`session_${Date.now()}`)
    const [paymentData, setPaymentData] = useState<any>(null)

    const handleVideoComplete = () => {
        setStep("rating")
    }

    const handleFeedbackSubmit = async (rating: number, feedback: Record<string, number>) => {
        // Submit feedback to backend
        try {
            await fetch("http://127.0.0.1:8000/feedback/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    session_id: sessionId,
                    user_id: "demo_user",
                    teacher_id: "teacher_1",
                    rating,
                    feedback_answers: feedback
                })
            })

            // Process payment
            const paymentRes = await fetch("http://127.0.0.1:8000/session/end-with-payment", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    session_id: sessionId,
                    user_id: "demo_user",
                    duration_seconds: 10  // 10 second demo
                })
            })

            const paymentResult = await paymentRes.json()
            setPaymentData(paymentResult)
            setStep("payment")
        } catch (err) {
            console.error("Error submitting feedback:", err)
        }
    }

    const handleComplete = () => {
        router.push("/student")
    }

    return (
        <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => router.push("/student")}
                    className="text-gray-600"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Dashboard
                </Button>
            </div>

            {/* Progress Indicator */}
            <div className="flex items-center justify-center gap-2 mb-8">
                {["video", "rating", "payment"].map((s, idx) => (
                    <div
                        key={s}
                        className={`flex items-center ${idx > 0 ? "ml-2" : ""}`}
                    >
                        {idx > 0 && (
                            <div className={`h-0.5 w-12 ${step === "payment" || (step === "rating" && idx < 2) ? "bg-blue-500" : "bg-gray-200"
                                }`} />
                        )}
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step === s || (step === "payment" && s !== "payment") || (step === "rating" && s === "video")
                                ? "bg-blue-500 text-white"
                                : "bg-gray-200 text-gray-500"
                            }`}>
                            {idx + 1}
                        </div>
                    </div>
                ))}
            </div>

            {/* Content Based on Step */}
            {step === "video" && (
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 mb-4">Watch Demo Session</h1>
                    <MockVideoPlayer
                        videoTitle="Introduction to Python"
                        instructor="Your Instructor"
                        duration={10}
                        onComplete={handleVideoComplete}
                    />
                </div>
            )}

            {step === "rating" && (
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 mb-4">Rate Your Experience</h1>
                    <RatingFeedback
                        sessionId={sessionId}
                        instructor="Your Instructor"
                        onSubmit={handleFeedbackSubmit}
                    />
                </div>
            )}

            {step === "payment" && paymentData && (
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 mb-4">Payment Summary</h1>
                    <PaymentSummary
                        sessionDuration={paymentData.session_duration_seconds}
                        costPerMinute={paymentData.cost_per_minute}
                        totalCost={paymentData.total_cost}
                        refundAmount={paymentData.refund_amount}
                        finalPayment={paymentData.final_payment}
                        walletBalance={paymentData.new_balance}
                    />
                    <Button
                        onClick={handleComplete}
                        className="w-full mt-6 bg-blue-500 hover:bg-blue-600 text-white h-14 text-lg font-bold rounded-full"
                    >
                        Return to Dashboard
                    </Button>
                </div>
            )}
        </div>
    )
}
