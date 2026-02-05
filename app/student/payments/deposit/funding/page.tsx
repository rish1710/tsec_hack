"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, CreditCard, ShieldCheck, Wallet } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function DepositFundingPage() {
    const router = useRouter()
    const [amount, setAmount] = useState<string>("")
    const [loading, setLoading] = useState(false)

    const handleDeposit = async () => {
        if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
            alert("Please enter a valid amount")
            return
        }

        setLoading(true)
        try {
            // Call Deposit API
            const res = await fetch("http://127.0.0.1:8000/api/wallet/deposit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    user_id: "student_1",
                    amount: Number(amount)
                })
            })

            const data = await res.json()

            if (data.success) {
                alert(`Deposit Successful! New Balance: Rs. ${data.new_balance}`)
                router.push("/student/payments")
            } else {
                alert("Failed to initiate deposit: " + (data.detail || "Unknown error"))
            }
        } catch (error) {
            console.error("Deposit error:", error)
            alert("An error occurred while processing your deposit.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
            <button
                onClick={() => router.back()}
                className="flex items-center text-slate-500 hover:text-slate-900 transition-colors mb-4"
            >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Payments
            </button>

            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">Deposit Funds</h1>
                <p className="text-gray-600 font-medium">Add money to your secure wallet via Finternet</p>
            </div>

            <Card className="bg-white border-slate-200 rounded-[24px] shadow-sm">
                <CardHeader className="border-b border-slate-100 pb-6">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                            <Wallet className="w-5 h-5 text-blue-600" />
                        </div>
                        <CardTitle className="text-xl text-slate-900">Enter Amount</CardTitle>
                    </div>
                    <CardDescription>
                        Secure payment processing powered by <span className="font-semibold text-slate-700">Finternet</span>
                    </CardDescription>
                </CardHeader>
                <CardContent className="pt-8 space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Deposit Amount (USD)</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-lg">$</span>
                            <Input
                                type="number"
                                placeholder="0.00"
                                className="pl-10 h-14 text-lg font-bold border-slate-200 focus:border-blue-500 rounded-xl"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-xl flex gap-3 text-sm text-slate-600">
                        <ShieldCheck className="w-5 h-5 text-green-600 shrink-0" />
                        <p>
                            Your funds are held in a secure escrow account until released.
                            This transaction is processed instantly.
                        </p>
                    </div>

                    <Button
                        onClick={handleDeposit}
                        disabled={loading}
                        className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-lg shadow-lg shadow-blue-200 transition-all hover:translate-y-[-2px] disabled:opacity-50 disabled:hover:translate-y-0"
                    >
                        {loading ? (
                            <span className="flex items-center gap-2">
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                Processing...
                            </span>
                        ) : (
                            <span className="flex items-center gap-2">
                                <CreditCard className="w-5 h-5" />
                                Proceed to Pay
                            </span>
                        )}
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
