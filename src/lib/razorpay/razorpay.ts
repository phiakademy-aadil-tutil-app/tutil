import Razorpay from 'razorpay'

// Ensure we don't crash the server instance if keys are missing in CI
export const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'dummy_test_key',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'dummy_test_secret',
})
