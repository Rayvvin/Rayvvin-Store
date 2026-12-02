"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Package, Store } from "lucide-react"
import { formatGbpPence } from "../data"

export const OrderConfirmedView: React.FC<{ orderId: string }> = ({ orderId }) => {
  const [receipt, setReceipt] = useState<any>(null)

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("rayvvin_last_uk_order")
      if (saved) setReceipt(JSON.parse(saved))
    } catch {}
  }, [])

  const orders: any[] = receipt?.orders || []

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <div className="overflow-hidden rounded-3xl border border-[#DEE6E1] bg-white shadow-card">
        <div className="bg-[#09322C] px-8 py-10 text-center text-white">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#52D1A6]/20 text-[#52D1A6]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#9EE0C9]">
            ORDER CONFIRMED · £ GBP
          </div>
          <h1 className="font-editorial mt-2 text-3xl font-semibold">
            Your UK produce order is on the packing desk!
          </h1>
          <p className="mt-2 text-sm text-[#C2DCD3]">
            We&apos;ve emailed your receipt and notified the UK shop to pack your items.
          </p>
        </div>

        <div className="p-8">
          {orders.length > 0 ? (
            <div className="space-y-3">
              {orders.map((o) => (
                <div
                  key={o.id}
                  className="flex items-center justify-between rounded-2xl border border-[#DEE6E1] bg-[#FAF9F6] p-4"
                >
                  <div>
                    <div className="flex items-center gap-2 text-sm font-extrabold text-[#09322C]">
                      <Package className="h-4 w-4 text-[#2C7865]" />
                      Order #{o.display_id}
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 text-xs text-[#566B65]">
                      <Store className="h-3.5 w-3.5 text-[#2C7865]" />
                      {o.store_name} · {o.items_count} item(s)
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-extrabold text-[#09322C]">
                      {formatGbpPence(o.total_pence)}
                    </div>
                    <div className="text-[11px] font-semibold capitalize text-[#2C7865]">
                      {String(o.delivery_mode || "uk_courier").replace(/_/g, " ")}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#DEE6E1] bg-[#FAF9F6] p-4 text-center text-sm text-[#566B65]">
              Order reference: <strong className="font-mono text-[#09322C]">{orderId}</strong>
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/account"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#09322C] px-5 py-3 text-sm font-bold text-white hover:bg-[#124A42]"
            >
              Track My UK Orders <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/products"
              className="flex flex-1 items-center justify-center rounded-full border border-[#09322C] px-5 py-3 text-sm font-bold text-[#09322C] hover:bg-[#E7F4EF]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
