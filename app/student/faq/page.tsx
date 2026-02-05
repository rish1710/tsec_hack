"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
    {
        question: "What makes Murph different from other learning platforms?",
        answer: "Murph uses AI to understand your learning goals and recommends personalized modules before you even start. We focus on transparency with real-time cost tracking, pay-per-minute pricing, and instant access to expert instructors - no subscriptions, no hidden fees."
    },
    {
        question: "How does the pay-per-minute pricing work?",
        answer: "You only pay for the exact time you spend learning. Each module shows the estimated duration and cost upfront. Your wallet is charged based on actual viewing time, and you can pause or stop anytime. No commitment, complete flexibility."
    },
    {
        question: "What is the wallet system and how do I add funds?",
        answer: "Your wallet stores funds for learning sessions. You can add money anytime through our secure payment gateway. All transactions are tracked in real-time, and you can view your complete history on the Payments page. Funds never expire."
    },
    {
        question: "Can I get a refund if I don't like a module?",
        answer: "Yes! If you stop watching within the first 2 minutes, you'll receive a full refund automatically. After that, you're only charged for the time you actually watched. We believe in fair pricing and quality content."
    },
    {
        question: "How does Murph select instructors?",
        answer: "All our instructors are verified experts in their fields. They undergo a rigorous vetting process and must maintain high student ratings. Every session includes a feedback system so you can rate quality, clarity, pace, and helpfulness."
    },
    {
        question: "Is my learning progress saved?",
        answer: "Absolutely! All your completed modules, watch history, and progress are automatically saved. You can resume from where you left off anytime, and track your learning journey through your dashboard."
    },
    {
        question: "What subjects does Murph cover?",
        answer: "Murph covers a wide range of subjects including programming, data science, AI/ML, cybersecurity, mathematics, design, and more. Our AI analyzes your query and recommends the best modules from our growing library of expert-led content."
    },
    {
        question: "How accurate is the cost estimation?",
        answer: "Very accurate! Cost estimates are based on actual module durations. The final charge reflects your exact viewing time. You'll see real-time cost updates during sessions, so there are never any surprises."
    }
]

export default function FAQPage() {
    const [openIndex, setOpenIndex] = useState<number | null>(0)

    return (
        <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Frequently Asked Questions</h1>
                <p className="text-gray-600 font-medium">Everything you need to know about Murph</p>
            </div>

            <div className="space-y-3">
                {faqs.map((faq, index) => (
                    <Card
                        key={index}
                        className="bg-white border-slate-200 overflow-hidden transition-all hover:shadow-md"
                    >
                        <button
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            className="w-full text-left"
                        >
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                                <CardTitle className="text-base font-bold text-slate-900 pr-4">
                                    {faq.question}
                                </CardTitle>
                                <ChevronDown
                                    className={cn(
                                        "w-5 h-5 text-blue-600 transition-transform flex-shrink-0",
                                        openIndex === index && "rotate-180"
                                    )}
                                />
                            </CardHeader>
                        </button>
                        {openIndex === index && (
                            <CardContent className="pt-0 pb-4 animate-in slide-in-from-top-2 duration-200">
                                <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                            </CardContent>
                        )}
                    </Card>
                ))}
            </div>
        </div>
    )
}
