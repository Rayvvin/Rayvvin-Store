import { NextResponse } from "next/server"
import { transporter } from "@lib/mailer"
import {
  buildOrderEmailContext,
  buildCustSignupContext,
  buildNewsletterContext,
} from "@lib/context-builders"
import pug from "pug"
import path from "path"

const emailRateMap = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const hits = (emailRateMap.get(ip) || []).filter((ts) => now - ts < 15 * 60 * 1000)
  if (hits.length >= 6) return true
  hits.push(now)
  emailRateMap.set(ip, hits)
  if (emailRateMap.size > 2000) emailRateMap.clear()
  return false
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { message: "Too many email requests. Please try again later." },
      { status: 429 }
    )
  }

  // Require either same-origin browser request or explicit internal API secret
  const origin = req.headers.get("origin") || ""
  const host = req.headers.get("host") || ""
  const internalKey = req.headers.get("x-rayvvin-internal-key") || ""
  const hasInternalSecret =
    Boolean(process.env.INTERNAL_EMAIL_API_KEY) &&
    internalKey === process.env.INTERNAL_EMAIL_API_KEY
  const isSameOrigin =
    Boolean(origin && host) &&
    (origin.includes(host) || /^https:\/\/([a-z0-9-]+\.)*rayvvin\.com$/i.test(origin))

  if (!hasInternalSecret && !isSameOrigin) {
    return NextResponse.json({ message: "Forbidden." }, { status: 403 })
  }

  const { type, data } = await req.json()
  if (!type || !data || typeof data.email !== "string" || !data.email.includes("@")) {
    return NextResponse.json({ message: "Missing valid type or recipient email." }, { status: 400 })
  }

  let templateName = ""
  let subject = ""
  const toEmail = data.email.trim().toLowerCase()
  let context: any

  try {
    switch (type) {
      case "order":
        templateName = "orderPlaced"
        subject = `Rayvvin UK Order Confirmation - ${String(data.id || "").slice(0, 40)}`
        context = buildOrderEmailContext(data)
        break
      case "customer_signup":
        templateName = "customerSignup"
        subject = "Welcome to Rayvvin UK!"
        context = buildCustSignupContext(data)
        break
      case "newsletter":
        templateName = "newsletter"
        subject = "Welcome to Rayvvin UK Produce Updates"
        context = buildNewsletterContext(data)
        break
      default:
        return NextResponse.json({ message: "Unsupported email type." }, { status: 400 })
    }

    const templatePath = path.join(process.cwd(), "templates", templateName, "html.pug")
    const htmlContent = pug.renderFile(templatePath, context)

    await transporter.sendMail({
      from: `"Rayvvin UK" <${process.env.SMTP_USER}>`,
      to: toEmail,
      subject,
      html: htmlContent,
    })

    return NextResponse.json({ message: "Email dispatched." }, { status: 200 })
  } catch (error: any) {
    console.error("Email error:", error?.message || error)
    return NextResponse.json({ message: "Email delivery failed." }, { status: 500 })
  }
}
