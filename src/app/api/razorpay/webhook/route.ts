import { NextRequest, NextResponse } from "next/server"
import crypto from "crypto"
import { createClient } from "@supabase/supabase-js"

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text()
    const signature = req.headers.get("x-razorpay-signature")

    if (!signature) {
       return NextResponse.json({ error: "Missing signature payload" }, { status: 400 })
    }

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET || "")
      .update(rawBody)
      .digest("hex")

    if (expectedSignature !== signature) {
       return NextResponse.json({ error: "Invalid cryptographic signature" }, { status: 400 })
    }

    const event = JSON.parse(rawBody)

    // Secure database webhook acknowledgment
    if (event.event === "payment.captured") {
        const paymentData = event.payload.payment.entity
        
        // Execute service-level overrides bypassing row-level-security
        const supabase = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL || "",
          process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
        )
        
        // Mark payment successful
        await supabase
          .from("payments")
          .update({ status: 'completed' })
          .eq('razorpay_order_id', paymentData.order_id)
    }

    return NextResponse.json({ status: "ok" })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
