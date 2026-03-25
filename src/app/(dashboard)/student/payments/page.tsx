"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { createRazorpayOrder } from "@/actions/payments"
import Script from "next/script"
import { toast } from "sonner"
import { CreditCard, Loader2, Download } from "lucide-react"

export default function PaymentsPage() {
  const [loading, setLoading] = useState(false)
  const [successReceipt, setSuccessReceipt] = useState<string | null>(null)

  const handlePayment = async () => {
    setLoading(true)
    const result = await createRazorpayOrder(15000, "course_123")
    
    if (result.error) {
       toast.error(result.error)
       setLoading(false)
       return
    }

    const options = {
      key: result.key,
      amount: result.amount,
      currency: "INR",
      name: "TUTIL Education Platform",
      description: "Foundation Course Fee",
      order_id: result.orderId,
      handler: function (response: any) {
         toast.success("Payment successful! Receipt ID: " + response.razorpay_payment_id)
         setSuccessReceipt(response.razorpay_payment_id)
         setLoading(false)
      },
      prefill: {
        name: "Aadil Student",
        email: "student@tutil.test",
        contact: "9999999999"
      },
      theme: { color: "#0ea5e9" }
    }

    const rzp = new (window as any).Razorpay(options)
    rzp.on("payment.failed", function (response: any) {
       toast.error("Payment Failed: " + response.error.description)
       setLoading(false)
    })
    rzp.open()
  }

  const printReceipt = () => {
     window.print()
  }

  return (
    <div className="space-y-6">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Financial Hub</h1>
          <p className="text-slate-500">View upcoming fee targets and previous receipts.</p>
        </div>
      </div>
      
      {!successReceipt ? (
        <Card className="max-w-md shadow-sm border dark:border-slate-800">
           <CardHeader>
              <CardTitle>Pending Fee - Spring Batch</CardTitle>
           </CardHeader>
           <CardContent>
              <div className="text-4xl font-bold mb-2">₹15,000</div>
              <p className="text-sm text-slate-500">Due by April 15th, 2026</p>
           </CardContent>
           <CardFooter>
              <Button onClick={handlePayment} disabled={loading} className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold h-12 shadow-sm">
                 {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin"/> : <CreditCard className="mr-2 h-5 w-5"/>}
                 Pay Now Securely
              </Button>
           </CardFooter>
        </Card>
      ) : (
        <Card className="max-w-md shadow-sm border-emerald-200 bg-emerald-50 dark:bg-emerald-950/20 dark:border-emerald-900/50 print:shadow-none print:border-none">
           <CardHeader>
              <CardTitle className="text-emerald-700 dark:text-emerald-400">Payment Successful</CardTitle>
           </CardHeader>
           <CardContent className="space-y-4 text-emerald-900 dark:text-emerald-300">
              <p>Your payment for the Spring Batch has been processed and logged in the database by verification.</p>
              <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border text-sm font-mono break-all text-slate-700 dark:text-slate-300">
                 Receipt / TXN: {successReceipt}
              </div>
           </CardContent>
           <CardFooter className="print:hidden">
              <Button onClick={printReceipt} className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white">
                 <Download className="mr-2 h-4 w-4" /> Download PDF Receipt
              </Button>
           </CardFooter>
        </Card>
      )}
    </div>
  )
}
