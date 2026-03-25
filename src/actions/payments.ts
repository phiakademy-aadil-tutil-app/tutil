"use server"

import { razorpay } from "@/lib/razorpay/razorpay"
import { createClient } from "@/lib/supabase/server"

export async function createRazorpayOrder(amountInINR: number, contextId: string) {
  try {
    const options = {
      amount: amountInINR * 100, // Converts flat INR to paise per Razorpay specification
      currency: "INR",
      receipt: `receipt_${contextId}_${Date.now()}`
    }
    
    const order = await razorpay.orders.create(options)
    
    // Database linkage logic here 
    // supabase.from('payments').insert({ razorpay_order_id: order.id, amount: options.amount })
    
    return { 
      success: true, 
      orderId: order.id, 
      amount: options.amount,
      key: process.env.RAZORPAY_KEY_ID 
    }
  } catch (error: any) {
    return { error: error.message }
  }
}
