"use client"

import { Lock, Sparkles, ChevronRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface PaywallCardProps {
    featureName: string
    isUnlocked: boolean
    message: string
}

export function PaywallCard({ featureName, isUnlocked, message }: PaywallCardProps) {
    const handleClick = () => {
        if (!isUnlocked) {
            alert("This feature is available on upgrade. (Demo Paywall)")
        }
    }

    return (
        <Card
            onClick={handleClick}
            className="relative overflow-hidden border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer group rounded-[32px]"
        >
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5 pointer-events-none" />

            <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4">
                <div className="p-4 rounded-full bg-slate-200 group-hover:bg-slate-300 transition-colors mb-2">
                    <Lock className="w-8 h-8 text-slate-500" />
                </div>

                <div className="space-y-2 max-w-md">
                    <h3 className="text-xl font-bold text-slate-900 flex items-center justify-center gap-2">
                        {featureName}
                        <Sparkles className="w-4 h-4 text-emerald-500" />
                    </h3>
                    <p className="text-slate-500 font-medium text-sm">
                        {message}
                    </p>
                </div>

                <Button className="mt-4 bg-slate-900 text-white hover:bg-slate-800 rounded-full px-8 font-bold text-xs tracking-widest uppercase">
                    Upgrade to Unlock <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
            </CardContent>

            {/* Visual Blur Effect Overlay (Simulated) */}
            <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
        </Card>
    )
}
