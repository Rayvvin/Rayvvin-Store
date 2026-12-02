"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { ExternalLink, LogOut, Package, Store, Truck, User } from "lucide-react"
import { toast } from "sonner"
import { useRayvvinStore } from "../context/RayvvinStoreContext"
import { fetchMyUkOrders, formatGbpPence, getStoreSupabase } from "../data"

export const ShopperAccountView: React.FC = () => {
  const { shopper, refreshShopper, signOutShopper } = useRayvvinStore()
  const [isRegister, setIsRegister] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [busy, setBusy] = useState(false)
  const [orders, setOrders] = useState<any[]>([])
  const [loadingOrders, setLoadingOrders] = useState(false)

  useEffect(() => {
    if (!shopper) return
    setLoadingOrders(true)
    fetchMyUkOrders()
      .then((rows) => setOrders(rows))
      .finally(() => setLoadingOrders(false))
  }, [shopper])

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    const sb = getStoreSupabase()
    setBusy(true)
    try {
      if (isRegister) {
        const { error } = await sb.auth.signUp({
          email: email.trim().toLowerCase(),
          password,
          options: {
            data: {
              first_name: firstName.trim(),
              last_name: lastName.trim(),
              country: "gb",
            },
          },
        })
        if (error) throw error
        toast.success("Account created! Check your email or sign in.")
      } else {
        const { error } = await sb.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
          password,
        })
        if (error) throw error
        toast.success("Welcome back to Rayvvin UK!")
      }
      await refreshShopper()
    } catch (err: any) {
      toast.error(err?.message || "Authentication failed")
    } finally {
      setBusy(false)
    }
  }

  if (!shopper) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-3xl border border-[#DEE6E1] bg-white p-8 shadow-card">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#2C7865]">
            RAYVVIN UK SHOPPER ACCOUNT
          </div>
          <h1 className="font-editorial mt-1 text-3xl font-semibold text-[#09322C]">
            {isRegister ? "Create UK Account" : "Sign In"}
          </h1>
          <p className="mt-1 text-xs text-[#566B65]">
            Track Royal Mail &amp; DPD chilled parcels and reorder your favourite African groceries.
          </p>

          <form onSubmit={handleAuth} className="mt-6 space-y-3.5">
            {isRegister && (
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First name"
                  className="rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#2C7865]"
                />
                <input
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last name"
                  className="rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#2C7865]"
                />
              </div>
            )}
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.co.uk"
              className="w-full rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#2C7865]"
            />
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password (min 6 chars)"
              className="w-full rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#2C7865]"
            />
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-[#09322C] py-3 text-sm font-extrabold text-white hover:bg-[#124A42] disabled:opacity-60"
            >
              {busy ? "Please wait…" : isRegister ? "Create UK Account" : "Sign In"}
            </button>
          </form>

          <div className="mt-5 text-center text-xs text-[#566B65]">
            {isRegister ? "Already have a Rayvvin account?" : "New to Rayvvin UK?"}{" "}
            <button
              onClick={() => setIsRegister((r) => !r)}
              className="font-extrabold text-[#2C7865] hover:underline"
            >
              {isRegister ? "Sign In" : "Create Account"}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-[#DEE6E1] bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#09322C] text-white">
            <User className="h-5 w-5 text-[#9EE0C9]" />
          </div>
          <div>
            <h1 className="font-editorial text-2xl font-semibold text-[#09322C]">
              Hello, {shopper.firstName}
            </h1>
            <p className="text-xs text-[#566B65]">{shopper.email} · UK Shopper (£ GBP)</p>
          </div>
        </div>
        <button
          onClick={signOutShopper}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#DEE6E1] px-4 py-2 text-xs font-bold text-[#09322C] hover:border-rose-300 hover:text-rose-600"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </div>

      <h2 className="font-editorial mb-4 text-2xl font-semibold text-[#09322C]">
        Your UK Orders &amp; Parcel Tracking
      </h2>

      {loadingOrders ? (
        <div className="py-12 text-center text-sm text-[#566B65]">Loading your UK orders…</div>
      ) : orders.length === 0 ? (
        <div className="rounded-3xl border border-[#DEE6E1] bg-white p-12 text-center">
          <Package className="mx-auto mb-3 h-8 w-8 text-[#2C7865]" />
          <p className="font-editorial text-lg font-semibold">No UK orders placed yet</p>
          <p className="mt-1 text-xs text-[#566B65]">
            Once you check out from any UK shop on Rayvvin, your parcel tracking appears here.
          </p>
          <Link
            href="/products"
            className="mt-5 inline-flex rounded-full bg-[#09322C] px-6 py-2.5 text-xs font-bold text-white"
          >
            Start Shopping (£)
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div
              key={o.id}
              className="overflow-hidden rounded-3xl border border-[#DEE6E1] bg-white p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DEE6E1] pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-sm font-extrabold">Order #{o.display_id}</span>
                  <span className="rounded-full bg-[#E7F4EF] px-2.5 py-0.5 text-[11px] font-bold capitalize text-[#09322C]">
                    {String(o.fulfillment_status || "not_fulfilled").replace(/_/g, " ")}
                  </span>
                  {o.store_name && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2C7865]">
                      <Store className="h-3.5 w-3.5" /> {o.store_name}
                    </span>
                  )}
                </div>
                <div className="text-right">
                  <div className="text-base font-extrabold">{formatGbpPence(o.total_pence)}</div>
                  <div className="text-[11px] text-[#566B65]">
                    {new Date(o.created_at).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-3 space-y-1.5 text-xs text-[#3E5851]">
                {(o.items || []).map((li: any) => (
                  <div key={li.id} className="flex justify-between">
                    <span>
                      {li.quantity} × {li.title}
                    </span>
                    <span className="font-bold">
                      {formatGbpPence(Number(li.unit_price || 0) * Number(li.quantity || 1))}
                    </span>
                  </div>
                ))}
              </div>

              {(o.shipments || []).length > 0 && (
                <div className="mt-4 rounded-2xl bg-[#FAF9F6] p-3.5 text-xs">
                  {o.shipments.map((s: any) => {
                    const carrier = s.metadata?.carrier || "UK Courier"
                    const track = s.metadata?.tracking_number || s.tracking_number
                    const url = s.metadata?.tracking_url || s.url
                    return (
                      <div key={s.id} className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-bold text-[#09322C]">
                          <Truck className="h-3.5 w-3.5 text-[#2C7865]" />
                          {carrier} {track ? `· ${track}` : ""}
                        </span>
                        {url && (
                          <a
                            href={url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-extrabold text-[#2C7865] hover:underline"
                          >
                            Track Parcel <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
