"use client"

import { useState, useEffect } from "react"
import { TrendingUp, TrendingDown, Plus } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface WalletBalanceProps {
    userId: string
    onAddFunds?: () => void
}

export function WalletBalance({ userId, onAddFunds }: WalletBalanceProps) {
    const [balance, setBalance] = useState<number>(0)
    const [stats, setStats] = useState({ added: 0, spent: 0 })
    const [loading, setLoading] = useState(true)
    const [isHovered, setIsHovered] = useState(false)

    useEffect(() => {
        const fetchBalance = () => {
            fetch(`http://127.0.0.1:8000/api/wallet/balance?user_id=student_1`)
                .then(res => res.json())
                .then(data => {
                    const val = parseFloat(data.availableBalance || "0")
                    setBalance(val)
                    setStats({
                        added: parseFloat(data.totalAdded || "0"),
                        spent: parseFloat(data.totalSpent || "0")
                    })
                    setLoading(false)
                })
                .catch(err => {
                    console.error("Failed to fetch balance:", err)
                    setLoading(false)
                })
        }

        fetchBalance() // Initial fetch
        const interval = setInterval(fetchBalance, 3000) // Poll every 3s

        return () => clearInterval(interval)
    }, [])

    if (loading) {
        return <div className="text-sm text-gray-400">Loading...</div>
    }

    return (
        <div
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Main Balance Display */}
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 hover:bg-blue-100 transition-colors">
                <span className="text-lg font-bold text-blue-600">₹</span>
                <span className="text-sm font-bold text-blue-900">
                    {isHovered ? balance.toFixed(2) : "₹₹₹"}
                </span>
            </button>

            {/* Hover Card - Shows detailed info */}
            {isHovered && (
                <Card className={cn(
                    "absolute top-full right-0 mt-2 w-72 bg-white border-slate-200 shadow-xl z-50",
                    "animate-in fade-in slide-in-from-top-2 duration-200"
                )}>
                    <CardContent className="p-4 space-y-4">
                        {/* Balance Header */}
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs text-gray-500 font-medium">Wallet Balance</p>
                                <p className="text-2xl font-black text-slate-900">₹ {balance.toFixed(2)}</p>
                            </div>
                            <div className="p-3 bg-blue-50 rounded-full">
                                <span className="text-2xl">₹</span>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-2 gap-3">
                            <div className="p-3 bg-green-50 rounded-lg">
                                <div className="flex items-center gap-1 text-green-600 mb-1">
                                    <TrendingUp className="w-3 h-3" />
                                    <span className="text-[10px] font-bold uppercase">Added</span>
                                </div>
                                <p className="text-sm font-bold text-green-900">₹ {stats.added.toFixed(0)}</p>
                            </div>
                            <div className="p-3 bg-red-50 rounded-lg">
                                <div className="flex items-center gap-1 text-red-600 mb-1">
                                    <TrendingDown className="w-3 h-3" />
                                    <span className="text-[10px] font-bold uppercase">Spent</span>
                                </div>
                                <p className="text-sm font-bold text-red-900">₹ {stats.spent.toFixed(0)}</p>
                            </div>
                        </div>

                        {/* Add Funds Button */}
                        {onAddFunds && (
                            <Button
                                onClick={onAddFunds}
                                className="w-full bg-blue-500 hover:bg-blue-600 text-white"
                            >
                                <Plus className="w-4 h-4 mr-2" />
                                Add Funds
                            </Button>
                        )}
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
