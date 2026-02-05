"use client"

import { useState } from "react"
import { Star } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface RatingFeedbackProps {
    sessionId: string
    instructor: string
    onSubmit: (rating: number, feedback: Record<string, number>) => void
}

const questions = [
    { id: "quality", label: "Content Quality" },
    { id: "clarity", label: "Explanation Clarity" },
    { id: "pace", label: "Teaching Pace" },
    { id: "helpfulness", label: "Overall Helpfulness" }
]

export function RatingFeedback({ sessionId, instructor, onSubmit }: RatingFeedbackProps) {
    const [rating, setRating] = useState<number | null>(null)
    const [hoverRating, setHoverRating] = useState<number | null>(null)
    const [feedback, setFeedback] = useState<Record<string, number>>({})

    const isComplete = rating !== null && Object.keys(feedback).length === questions.length

    const handleSubmit = () => {
        if (isComplete && rating) {
            onSubmit(rating, feedback)
        }
    }

    return (
        <div className="space-y-6">
            {/* Overall Rating */}
            <Card className="bg-white border-slate-200 rounded-[24px]">
                <CardHeader>
                    <CardTitle className="text-slate-900">Rate Your Experience</CardTitle>
                    <p className="text-sm text-gray-500">with {instructor}</p>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col items-center space-y-4">
                        <p className="text-sm text-gray-600 font-medium">Overall Rating (Required)</p>
                        <div className="flex items-center gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    onClick={() => setRating(star)}
                                    onMouseEnter={() => setHoverRating(star)}
                                    onMouseLeave={() => setHoverRating(null)}
                                    className="transition-transform hover:scale-110"
                                >
                                    <Star
                                        className={cn(
                                            "w-12 h-12 transition-colors",
                                            (hoverRating !== null ? star <= hoverRating : star <= (rating || 0))
                                                ? "fill-yellow-400 text-yellow-400"
                                                : "text-gray-300"
                                        )}
                                    />
                                </button>
                            ))}
                        </div>
                        {rating && (
                            <p className="text-sm font-bold text-blue-600">
                                You rated: {rating} star{rating !== 1 ? 's' : ''}
                            </p>
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* Detailed Feedback Questions */}
            <Card className="bg-white border-slate-200 rounded-[24px]">
                <CardHeader>
                    <CardTitle className="text-slate-900">Quick Feedback</CardTitle>
                    <p className="text-sm text-gray-500">Help us improve (all required)</p>
                </CardHeader>
                <CardContent className="space-y-6">
                    {questions.map((question) => (
                        <div key={question.id} className="space-y-2">
                            <p className="text-sm font-semibold text-gray-700">{question.label}</p>
                            <div className="flex items-center gap-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        onClick={() => setFeedback({ ...feedback, [question.id]: star })}
                                        className="transition-transform hover:scale-110"
                                    >
                                        <Star
                                            className={cn(
                                                "w-8 h-8 transition-colors",
                                                star <= (feedback[question.id] || 0)
                                                    ? "fill-blue-500 text-blue-500"
                                                    : "text-gray-300"
                                            )}
                                        />
                                    </button>
                                ))}
                                {feedback[question.id] && (
                                    <span className="text-sm text-gray-600 ml-2">{feedback[question.id]}/5</span>
                                )}
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>

            {/* Submit Button */}
            <Button
                onClick={handleSubmit}
                disabled={!isComplete}
                className={cn(
                    "w-full h-14 text-lg font-bold rounded-full transition-all",
                    isComplete
                        ? "bg-blue-500 hover:bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-400 cursor-not-allowed"
                )}
            >
                {isComplete ? "Submit Feedback & Continue" : "Please complete all questions"}
            </Button>
        </div>
    )
}
