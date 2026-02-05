"use client"

import { useState, useEffect } from "react"
import { TrendingUp, TrendingDown, DollarSign } from "lucide-react"
import { cn } from "@/lib/utils"

interface Transaction {
    id: string
    transaction_type: string
    amount: number
    balance_after: number
    description: string
    created_at: string
}

interface TransactionHistoryProps {
    userId: string
}

export function TransactionHistory({ userId }: TransactionHistoryProps) {
    const [transactions, setTransactions] = useState<Transaction[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch(`http://127.0.0.1:8000/wallet/transactions/${userId}?limit=10`)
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
                const isDebit = txn.transaction_type === "session_payment"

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
                                    {isCredit ? "+" : ""}Rs. {Math.abs(txn.amount).toFixed(2)}
                                </p>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    Balance: Rs. {txn.balance_after.toFixed(2)}
                                </p>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}
