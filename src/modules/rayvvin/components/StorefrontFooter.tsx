"use client"

import React from "react"
import Link from "next/link"
import { ShieldCheck, Snowflake, Truck } from "lucide-react"

export const StorefrontFooter: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-[#153E38] bg-[#09322C] text-[#CFE3DC]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <img
                src="/rayvvin_pngs/rayvvin_logo.svg"
                alt="Rayvvin"
                className="h-7 w-auto brightness-0 invert"
              />
              <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#9EE0C9]">
                UK MARKETPLACE
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A8C6BC]">
              Britain&apos;s neighbourhood marketplace connecting African &amp; Nigerian diaspora
              households with trusted UK African produce grocers — priced cleanly in £ GBP.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-[#9EE0C9]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5">
                <Snowflake className="h-3.5 w-3.5" /> Chilled &amp; Frozen Packing
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5">
                <Truck className="h-3.5 w-3.5" /> Royal Mail &amp; DPD UK
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5">
                <ShieldCheck className="h-3.5 w-3.5" /> FSA Rated Shops
              </span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-white">
              Shop Aisles
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/products" className="hover:text-white">
                  All UK Produce
                </Link>
              </li>
              <li>
                <Link href="/products?temp=chilled" className="hover:text-white">
                  Chilled &amp; Fresh Greens
                </Link>
              </li>
              <li>
                <Link href="/products?temp=frozen" className="hover:text-white">
                  Frozen Meats &amp; Fish
                </Link>
              </li>
              <li>
                <Link href="/stores" className="hover:text-white">
                  Browse UK Shops
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-white">
              UK Diaspora Hubs
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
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
                    className="hover:text-white"
                  >
                    {hub}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-white">
              Shoppers &amp; UK Merchants
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/account" className="hover:text-white">
                  My UK Orders &amp; Tracking
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-white">
                  GBP Basket &amp; Checkout
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About Rayvvin UK
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white">
                  Privacy &amp; UK GDPR
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-white">
                  Terms &amp; Returns
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#7FA69B] sm:flex-row">
          <div>© {new Date().getFullYear()} Rayvvin UK Ltd. Authentic African produce across Britain.</div>
          <div>All prices in Pound Sterling (£ GBP) · Nationwide UK Dispatch</div>
        </div>
      </div>
    </footer>
  )
}
