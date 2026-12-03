"use client"

import React from "react"
import Link from "next/link"
import { ArrowUpRight, ShieldCheck, Snowflake, Truck } from "lucide-react"

export const StorefrontFooter: React.FC = () => {
  return (
    <footer className="mt-24 border-t border-[#183C36] bg-[#07241F] text-[#CFE3DC]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src="/rayvvin_pngs/rayvvin_logo.svg"
                alt="Rayvvin"
                className="h-7 w-auto brightness-0 invert"
              />
              <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#A7E6D0]">
                UK MARKET
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A8C4BB]">
              Britain&apos;s sunlit pantry marketplace connecting African &amp; Nigerian diaspora
              households with trusted neighbourhood UK produce grocers — priced cleanly in £ GBP.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-[11px] font-semibold text-[#D6EAE3]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                <Snowflake className="h-3.5 w-3.5 text-[#7FD3EC]" /> Insulated Cold-Chain
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                <Truck className="h-3.5 w-3.5 text-[#E8A35D]" /> Royal Mail &amp; DPD UK
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#52D1A6]" /> FSA Rated Shops
              </span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-white">
              Shop Aisles
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B7D1C8]">
              <li>
                <Link href="/products" className="transition hover:text-white">
                  All UK Produce
                </Link>
              </li>
              <li>
                <Link href="/products?temp=chilled" className="transition hover:text-white">
                  Chilled &amp; Fresh Greens
                </Link>
              </li>
              <li>
                <Link href="/products?temp=frozen" className="transition hover:text-white">
                  Frozen Meats &amp; Fish
                </Link>
              </li>
              <li>
                <Link href="/stores" className="transition hover:text-white">
                  Browse UK Shops
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-white">
              UK Diaspora Hubs
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm text-[#B7D1C8]">
              {[
                "London Peckham",
                "London Brixton",
                "Manchester",
                "Birmingham",
                "Leeds",
                "Lincoln",
                "Glasgow",
                "Bristol",
              ].map((hub) => (
                <li key={hub}>
                  <Link
                    href={`/stores?q=${encodeURIComponent(hub.split(" ").pop() || hub)}`}
                    className="transition hover:text-white"
                  >
                    {hub}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-white">
              Shoppers &amp; Merchants
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B7D1C8]">
              <li>
                <Link href="/account" className="transition hover:text-white">
                  My UK Orders &amp; Tracking
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="transition hover:text-white">
                  GBP Basket &amp; Checkout
                </Link>
              </li>
              <li>
                <a
                  href="https://vendor.rayvvin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#E8A35D] transition hover:text-white"
                >
                  Open Merchant Studio <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <Link href="/privacy" className="transition hover:text-white">
                  Privacy &amp; UK GDPR
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="transition hover:text-white">
                  Terms &amp; Returns
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#7FA69B] sm:flex-row">
          <div>
            © {new Date().getFullYear()} Rayvvin UK Ltd. Authentic African produce across Britain.
          </div>
          <div className="font-mono-price">All prices in £ GBP · Nationwide UK Dispatch</div>
        </div>
      </div>
    </footer>
  )
}
