"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { CheckCircle, IndianRupee, Star, TrendingUp, Shield, RefreshCcw, DollarSign } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { cn } from "@/lib/utils"

type SessionSummary = {
    session_id: string
    watched_minutes: number
    total_module_time: number
    watch_ratio: number
    amount_charged: number
    amount_refunded: number
    engagement_score: number
    credibility_weight: string
}

export default function SummaryPage() {
    const searchParams = useSearchParams()
    const sessionId = searchParams.get("sessionId")
    const [summary, setSummary] = useState<SessionSummary | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (sessionId) {
            fetch("http://127.0.0.1:8000/session/end", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ session_id: sessionId })
            })
                .then(res => res.json())
                .then(data => {
                    setSummary(data)
                    setLoading(false)
                })
                .catch(err => {
                    console.error(err)
                    setLoading(false)
                })
        }
    }, [sessionId])

    if (loading) return <div className="p-8 text-center text-cyan-600 font-bold">calculating session metrics...</div>
    if (!summary) return <div className="p-8 text-center text-slate-400">session data not found.</div>

    return (
        <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
            <div className="text-center mb-10 animate-in fade-in duration-700">
                <div className="inline-flex items-center justify-center p-4 bg-emerald-50 rounded-3xl border border-emerald-500/20 mb-6 shadow-sm">
                    <CheckCircle className="w-10 h-10 text-emerald-600" />
                </div>
                <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-3">session complete!</h1>
                <p className="text-slate-500 font-medium">here's your learning summary and engagement score.</p>
            </div>

            {/* Financial Summary */}
            <Card className="bg-white/80 backdrop-blur-xl border-emerald-500/20 shadow-xl rounded-[32px] overflow-hidden">
                <CardHeader className="bg-emerald-50 border-b border-black/5">
                    <CardTitle className="flex items-center gap-2 text-slate-900 font-bold tracking-tight">
                        <IndianRupee className="w-5 h-5 text-emerald-600" />
                        payment summary
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-5 rounded-2xl bg-black/5 border border-black/5 shadow-inner">
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">total cost</p>
                            <p className="text-2xl font-black text-slate-900 tracking-tighter">Rs. {summary.amount_charged}</p>
                        </div>
                        <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-500/10 shadow-inner group">
                            <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600/70 mb-1">refunded</p>
                            <p className="text-2xl font-black text-emerald-600 tracking-tighter">Rs. {summary.amount_refunded}</p>
                            <div className="text-[10px] font-bold text-emerald-600/60 mt-2 flex items-center gap-1.5 uppercase tracking-tight">
                                <RefreshCcw className="w-3.5 h-3.5" />
                                auto-processed
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Engagement Stats */}
            <Card className="bg-white/80 backdrop-blur-xl border-cyan-500/10 shadow-xl rounded-[32px] overflow-hidden">
                <CardHeader className="bg-cyan-50 border-b border-black/5">
                    <CardTitle className="flex items-center gap-2 text-slate-900 font-bold tracking-tight">
                        <TrendingUp className="w-5 h-5 text-cyan-600" />
                        engagement analysis
                    </CardTitle>
                    <CardDescription className="text-slate-500 font-medium">
                        your activity determines your credibility score
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-5">
                    <div className="flex items-center justify-between p-4 bg-black/5 rounded-2xl border border-black/5 transition-all group">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest transition-colors">watch ratio</span>
                        <span className="text-lg font-black text-slate-900 tabular-nums">{(summary.watch_ratio * 100).toFixed(1)}%</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-black/5 rounded-2xl border border-black/5 transition-all group">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest transition-colors">revisit factor</span>
                        <span className="text-lg font-black text-slate-900 tabular-nums tracking-tighter">high (simulated)</span>
                    </div>

                    <div className="pt-6 border-t border-black/5 mt-4">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-black uppercase tracking-widest text-slate-400">engagement score</span>
                            <span className={cn(
                                "text-3xl font-black tracking-tighter tabular-nums",
                                summary.engagement_score > 0.7 ? "text-emerald-600" : "text-cyan-600"
                            )}>
                                {summary.engagement_score.toFixed(2)} / 1.00
                            </span>
                        </div>
                        <div className="flex items-start gap-3 p-4 rounded-2xl bg-cyan-50 border border-cyan-500/10 shadow-sm">
                            <Shield className="w-5 h-5 text-cyan-600 mt-0.5 shrink-0" />
                            <p className="text-xs text-slate-500 leading-relaxed font-medium">
                                your feedback weight: <strong className="text-cyan-600 font-black uppercase tracking-wider">{summary.credibility_weight}</strong>. higher engagement means your reviews have more impact on teacher growth.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="flex justify-center pt-8">
                <Button asChild className="bg-cyan-500 hover:bg-cyan-400 text-black font-black px-12 h-14 rounded-full shadow-[0_8px_25px_rgba(6,182,212,0.3)] hover:scale-105 transition-all text-sm uppercase tracking-widest">
                    <Link href="/student">back to dashboard</Link>
                </Button>
            </div>
        </div>
    )
}
