"use client"

import { useState, useEffect } from "react"
import { TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface Transaction {
    id: string
    transaction_type: string
    amount: number
    balance_after: number
    description: string
    created_at: string
}

function TransactionHistory({ userId }: { userId: string }) {
    const [transactions, setTransactions] = useState<Transaction[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Use persistence endpoint
        fetch(`http://127.0.0.1:8000/api/wallet/transactions/student_1?limit=10`)
            .then(res => res.json())
            .then(data => {
                setTransactions(data.transactions || [])
                setLoading(false)
            })
            .catch(err => {
                console.error("Failed to fetch transactions:", err)
                setLoading(false)
            })
    }, [userId])

    if (loading) {
        return (
            <div className="p-8 text-center text-gray-400">
                Loading transactions...
            </div>
        )
    }

    if (transactions.length === 0) {
        return (
            <div className="p-8 text-center text-gray-400">
                <p>No transactions yet</p>
                <p className="text-sm mt-1">Start learning to see your payment history here!</p>
            </div>
        )
    }

    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-IN', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    return (
        <div className="divide-y divide-slate-100">
            {transactions.map((txn) => {
                const isCredit = txn.transaction_type === "add_funds" || txn.transaction_type === "refund"

                return (
                    <div key={txn.id} className="p-5 hover:bg-slate-50 transition-colors">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={cn(
                                    "w-10 h-10 rounded-full flex items-center justify-center",
                                    isCredit ? "bg-green-50" : "bg-red-50"
                                )}>
                                    {isCredit ? (
                                        <TrendingUp className="w-5 h-5 text-green-600" />
                                    ) : (
                                        <TrendingDown className="w-5 h-5 text-red-600" />
                                    )}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-900">{txn.description}</p>
                                    <p className="text-xs text-gray-500 mt-0.5">{formatDate(txn.created_at)}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className={cn(
                                    "text-base font-black",
                                    isCredit ? "text-green-600" : "text-red-600"
                                )}>
                                    {isCredit ? "+" : ""}₹ {Math.abs(txn.amount).toFixed(2)}
                                </p>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    Balance: ₹ {txn.balance_after.toFixed(2)}
                                </p>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default function PaymentsPage() {
    const [balance, setBalance] = useState<number>(0)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch(`http://127.0.0.1:8000/api/wallet/balance`)
            .then(res => res.json())
            .then(data => {
                setBalance(parseFloat(data.availableBalance || "0"))
                setLoading(false)
            })
            .catch(err => {
                console.error("Failed to fetch balance:", err)
                setLoading(false)
            })
    }, [])

    return (
        <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">My Payments</h1>
                <p className="text-gray-600 font-medium">Manage your wallet and view transaction history</p>
            </div>

            {/* Wallet Balance Card */}
            <Card className="bg-white border-slate-200 rounded-[24px]">
                <CardHeader className="border-b border-slate-100">
                    <CardTitle className="text-slate-900">Wallet Balance</CardTitle>
                    <CardDescription>Your current available balance</CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                    <div className="flex items-center justify-between p-6 bg-blue-50 rounded-xl">
                        <div>
                            <p className="text-sm text-gray-600 font-medium mb-2">Available Balance</p>
                            <p className="text-4xl font-black text-blue-600">₹ {loading ? "..." : balance.toFixed(2)}</p>
                        </div>
                        <div className="p-4 bg-white rounded-full">
                            <span className="text-4xl">₹</span>
                        </div>
                    </div>

                    <button
                        onClick={() => window.location.href = "/student/payments/deposit/funding"}
                        className="w-full py-4 px-6 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
                    >
                        <span className="text-xl">+</span>
                        <span>Deposit Funds</span>
                    </button>
                </CardContent>
            </Card>

            {/* Transaction History */}
            <Card className="bg-white border-slate-200 rounded-[24px]">
                <CardHeader className="border-b border-slate-100">
                    <CardTitle className="text-slate-900">Transaction History</CardTitle>
                    <CardDescription>Your recent wallet activity</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                    <TransactionHistory userId="student_1" />
                </CardContent>
            </Card>
        </div>
    )
}
