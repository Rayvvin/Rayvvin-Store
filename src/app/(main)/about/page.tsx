import { Metadata } from "next"
import Link from "next/link"
import { ShieldCheck, Snowflake, Store, Truck } from "lucide-react"

export const metadata: Metadata = {
  title: "About Rayvvin UK",
  description:
    "How Rayvvin connects UK African & Nigerian diaspora households with verified British neighbourhood grocers.",
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#2C7865]">
        ABOUT RAYVVIN UK
      </div>
      <h1 className="font-editorial mt-2 text-4xl font-semibold text-[#09322C]">
        Bringing Britain&apos;s trusted African grocery shops to every UK doorstep.
      </h1>
      <p className="mt-4 text-base leading-relaxed text-[#3E5851]">
        Rayvvin was built for African and Nigerian diaspora households across the United Kingdom.
        Whether you live in Peckham, Brixton, Manchester, Birmingham, Lincoln, Leeds, or Aberdeen,
        Rayvvin lets you shop authentic fresh yams, plantains, swallow flours, unrefined palm oil,
        smoked fish, halal meats, and spices directly from independent UK shops in transparent £ GBP.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {[
          {
            icon: Store,
            title: "Verified UK Neighbourhood Shops",
            desc: "Every merchant on Rayvvin trades from a registered UK storefront with clear FSA Food Hygiene ratings and opening hours.",
          },
          {
            icon: Snowflake,
            title: "Cold-Chain Quality Care",
            desc: "Fresh leafy greens, chilled meats, and frozen seafood are clearly tagged (0–5°C / -18°C) and packed with insulated gel packs.",
          },
          {
            icon: Truck,
            title: "Royal Mail, DPD & Click & Collect",
            desc: "Choose next-day UK courier delivery straight to your postcode or free in-store Click & Collect at your local shop.",
          },
          {
            icon: ShieldCheck,
            title: "Built Around £ GBP",
            desc: "Zero hidden currency conversions, server-verified GBP pricing, and Faster Payments payouts supporting independent British grocers.",
          },
        ].map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.title}
              className="rounded-3xl border border-[#DEE6E1] bg-white p-6 shadow-card"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E7F4EF] text-[#2C7865]">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-base font-extrabold text-[#09322C]">{item.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#566B65]">{item.desc}</p>
            </div>
          )
        })}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/products"
          className="rounded-full bg-[#09322C] px-7 py-3 text-sm font-bold text-white hover:bg-[#124A42]"
        >
          Shop UK Produce Aisles
        </Link>
        <Link
          href="/stores"
          className="rounded-full border border-[#09322C] px-7 py-3 text-sm font-bold text-[#09322C] hover:bg-[#E7F4EF]"
        >
          Explore Partner Shops
        </Link>
      </div>
    </div>
  )
}
