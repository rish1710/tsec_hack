"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Clock, CheckCircle } from "lucide-react"

interface PaymentSummaryProps {
    sessionDuration: number  // in seconds
    costPerMinute: number
    totalCost: number
    refundAmount: number
    finalPayment: number
    walletBalance: number
}

export function PaymentSummary({
    sessionDuration,
    costPerMinute,
    totalCost,
    refundAmount,
    finalPayment,
    walletBalance
}: PaymentSummaryProps) {
    const durationMinutes = (sessionDuration / 60).toFixed(1)

    return (
        <Card className="bg-white border-slate-200 rounded-[24px]">
            <CardHeader className="border-b border-slate-100">
                <CardTitle className="text-slate-900 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Session Complete
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
                {/* Session Details */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white rounded-lg">
                                <Clock className="w-5 h-5 text-blue-500" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 font-medium">Session Duration</p>
                                <p className="text-lg font-bold text-slate-900">{durationMinutes} min</p>
                            </div>
                        </div>
                        <p className="text-sm font-semibold text-gray-600">@ Rs. {costPerMinute}/min</p>
                    </div>
                </div>

                {/* Cost Breakdown */}
                <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Total Cost</span>
                        <span className="font-semibold text-gray-900">Rs. {totalCost.toFixed(2)}</span>
                    </div>

                    {refundAmount > 0 && (
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-green-600">Refund</span>
                            <span className="font-semibold text-green-600">- Rs. {refundAmount.toFixed(2)}</span>
                        </div>
                    )}

                    <div className="h-px bg-slate-200 my-2"></div>

                    <div className="flex items-center justify-between">
                        <span className="text-base font-bold text-slate-900">Final Payment</span>
                        <span className="text-2xl font-black text-blue-600">Rs. {finalPayment.toFixed(2)}</span>
                    </div>
                </div>

                {/* Wallet Balance */}
                <div className="pt-4 border-t border-slate-100">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white rounded-lg">
                                <DollarSign className="w-5 h-5 text-slate-600" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 font-medium">Remaining Balance</p>
                                <p className="text-lg font-bold text-slate-900">Rs. {walletBalance.toFixed(2)}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Info Note */}
                <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                    <p className="text-xs text-blue-900 leading-relaxed">
                        <span className="font-bold">Payment Successful!</span> Rs. {finalPayment.toFixed(2)} has been deducted from your wallet.
                        Thank you for learning with us!
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}
