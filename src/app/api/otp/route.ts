import { NextResponse } from "next/server"

// Legacy AWS SNS SMS OTP route disabled for security (previously returned raw OTP in HTTP response).
// All Rayvvin OTP verification now routes through the hardened HMAC-verified Medusa backend.
export async function GET() {
  return NextResponse.json(
    {
      error: "Deprecated endpoint. Use Rayvvin's authenticated email verification service.",
    },
    { status: 410 }
  )
}
