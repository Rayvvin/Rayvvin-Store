"use client"

import React, { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Store,
  Tag,
  Trash2,
  Truck,
} from "lucide-react"
import { toast } from "sonner"
import { useRayvvinStore } from "../context/RayvvinStoreContext"
import {
  formatGbpPence,
  formatUkPostcode,
  submitUkCheckout,
  UK_DELIVERY_OPTIONS,
} from "../data"

export const UkCheckoutView: React.FC = () => {
  const router = useRouter()
  const {
    items,
    subtotalPence,
    discountPence,
    appliedPromo,
    postcode,
    shopper,
    updateQty,
    removeItem,
    clearBasket,
    applyPromoCode,
    clearPromo,
  } = useRayvvinStore()

  const [email, setEmail] = useState(shopper?.email || "")
  const [firstName, setFirstName] = useState(shopper?.firstName || "")
  const [lastName, setLastName] = useState(shopper?.lastName || "")
  const [phone, setPhone] = useState("+44 ")
  const [address1, setAddress1] = useState("")
  const [address2, setAddress2] = useState("")
  const [city, setCity] = useState("London")
  const [county, setCounty] = useState("Greater London")
  const [ukPostcode, setUkPostcode] = useState(
    postcode && postcode !== "United Kingdom" ? postcode.replace(/^London\s+/i, "") : ""
  )
  const [deliveryMode, setDeliveryMode] = useState("uk_courier")
  const [deliveryNote, setDeliveryNote] = useState("")
  const [promoInput, setPromoInput] = useState("")
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (shopper) {
      if (!email) setEmail(shopper.email)
      if (!firstName) setFirstName(shopper.firstName)
      if (!lastName) setLastName(shopper.lastName)
    }
  }, [shopper, email, firstName, lastName])

  const hasChilledOrFrozen = useMemo(
    () => items.some((i) => i.storageType === "chilled" || i.storageType === "frozen"),
    [items]
  )

  const shopCount = useMemo(
    () => new Set(items.map((i) => i.storeId || "uk")).size,
    [items]
  )

  const shippingPence = useMemo(() => {
    if (deliveryMode === "click_collect" || subtotalPence >= 6000 || items.length === 0) {
      return 0
    }
    return 495 * Math.max(1, shopCount)
  }, [deliveryMode, subtotalPence, items.length, shopCount])

  const grandTotalPence = Math.max(0, subtotalPence - discountPence + shippingPence)

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault()
    if (items.length === 0) {
      toast.error("Your UK basket is empty.")
      return
    }
    if (!email.trim() || !firstName.trim() || !address1.trim() || !city.trim() || ukPostcode.trim().length < 4) {
      toast.error("Complete your recipient name, email, UK street address, city, and postcode.")
      return
    }
    setSubmitting(true)
    try {
      const result = await submitUkCheckout({
        email: email.trim().toLowerCase(),
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phone: phone.trim(),
        address1: address1.trim(),
        address2: address2.trim(),
        city: city.trim(),
        county: county.trim(),
        postcode: formatUkPostcode(ukPostcode),
        deliveryMode,
        deliveryNote: deliveryNote.trim(),
        promoCode: appliedPromo?.code,
        items: items.map((i) => ({ variant_id: i.variantId, quantity: i.quantity })),
      })

      try {
        sessionStorage.setItem("rayvvin_last_uk_order", JSON.stringify(result))
      } catch {}

      clearBasket()
      toast.success("Order confirmed on Rayvvin UK!")
      router.push(`/order/confirmed/${encodeURIComponent(result.primary_order_id || "success")}`)
    } catch (err: any) {
      toast.error(err?.message || "Checkout failed. Please check your details.")
    } finally {
      setSubmitting(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E7F4EF] text-[#2C7865]">
          <ShoppingBag className="h-7 w-7" />
        </div>
        <h1 className="font-editorial text-3xl font-semibold text-[#09322C]">
          Your UK Basket is Empty
        </h1>
        <p className="mt-2 text-sm text-[#566B65]">
          Add authentic African groceries and fresh produce from UK shops to check out in £ GBP.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex rounded-full bg-[#09322C] px-7 py-3 text-sm font-bold text-white hover:bg-[#124A42]"
        >
          Browse UK Produce Aisles
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/products"
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#566B65] hover:text-[#09322C]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Continue Shopping
      </Link>

      <div className="mb-6 sm:mb-8">
        <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#2C7865]">
          PROTECTED UK CHECKOUT · £ GBP
        </div>
        <h1 className="font-editorial mt-1 text-2xl font-semibold text-[#09322C] sm:text-3xl">
          Delivery &amp; UK Fulfilment
        </h1>
      </div>

      {/* Compact Mobile Order Total Strip */}
      <div className="mb-5 flex items-center justify-between rounded-2xl border border-[#DEE6E1] bg-[#E7F4EF]/70 px-4 py-3 lg:hidden">
        <div className="text-xs font-semibold text-[#09322C]">
          <span className="font-extrabold">
            {items.reduce((s, i) => s + i.quantity, 0)} item(s)
          </span>{" "}
          from {shopCount} UK shop{shopCount > 1 ? "s" : ""}
        </div>
        <div className="text-base font-extrabold text-[#09322C]">
          {formatGbpPence(grandTotalPence)}
        </div>
      </div>

      <form onSubmit={handleCheckout} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Delivery Details + Fulfilment Mode */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-3xl border border-[#DEE6E1] bg-white p-6">
            <h2 className="text-base font-extrabold text-[#09322C]">
              1. UK Recipient &amp; Delivery Address
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#566B65]">First Name *</label>
                <input
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#2C7865]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-[#566B65]">Last Name</label>
                <input
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#2C7865]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-[#566B65]">
                  Email (for UK tracking) *
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.co.uk"
                  className="w-full rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#2C7865]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-[#566B65]">UK Phone</label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+44 7700 900123"
                  className="w-full rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#2C7865]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-bold text-[#566B65]">
                  UK Street Address *
                </label>
                <input
                  required
                  value={address1}
                  onChange={(e) => setAddress1(e.target.value)}
                  placeholder="Flat 4, 28 Peckham High Street"
                  className="w-full rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#2C7865]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-bold text-[#566B65]">
                  Address Line 2 (optional)
                </label>
                <input
                  value={address2}
                  onChange={(e) => setAddress2(e.target.value)}
                  placeholder="Building, buzzer, or concierge"
                  className="w-full rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#2C7865]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-[#566B65]">UK City *</label>
                <input
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="London"
                  className="w-full rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#2C7865]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-[#566B65]">
                  UK Postcode *
                </label>
                <input
                  required
                  value={ukPostcode}
                  onChange={(e) => setUkPostcode(e.target.value.toUpperCase())}
                  placeholder="SE15 5DP"
                  className="w-full rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-bold uppercase outline-none focus:border-[#2C7865]"
                />
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#DEE6E1] bg-white p-6">
            <h2 className="text-base font-extrabold text-[#09322C]">
              2. UK Delivery or Click &amp; Collect
            </h2>
            {hasChilledOrFrozen && (
              <div className="mt-2 rounded-xl bg-sky-50 px-3.5 py-2 text-xs font-semibold text-sky-800">
                Your basket includes chilled/frozen items — insulated ice-pack courier or Click &amp;
                Collect is recommended.
              </div>
            )}
            <div className="mt-4 space-y-2.5">
              {UK_DELIVERY_OPTIONS.map((opt) => {
                const selected = deliveryMode === opt.id
                return (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border p-4 transition ${
                      selected
                        ? "border-[#09322C] bg-[#E7F4EF]/50"
                        : "border-[#DEE6E1] hover:border-[#2C7865]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="deliveryMode"
                        checked={selected}
                        onChange={() => setDeliveryMode(opt.id)}
                        className="h-4 w-4 accent-[#09322C]"
                      />
                      <div>
                        <div className="text-sm font-bold text-[#09322C]">{opt.label}</div>
                        <div className="text-xs text-[#566B65]">{opt.eta}</div>
                      </div>
                    </div>
                    <div className="text-sm font-extrabold text-[#09322C]">
                      {opt.feePence === 0 || subtotalPence >= 6000
                        ? "FREE"
                        : formatGbpPence(opt.feePence)}
                    </div>
                  </label>
                )
              })}
            </div>

            <div className="mt-4">
              <label className="mb-1 block text-xs font-bold text-[#566B65]">
                Packing or Delivery Note for the UK Shop (optional)
              </label>
              <textarea
                rows={2}
                value={deliveryNote}
                onChange={(e) => setDeliveryNote(e.target.value)}
                placeholder="e.g. Please pick slightly ripe plantains, leave with concierge if out…"
                className="w-full rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] p-3 text-sm outline-none focus:border-[#2C7865]"
              />
            </div>
          </div>
        </div>

        {/* Right: Basket Summary & Place GBP Order */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-[#DEE6E1] bg-white p-6 shadow-card">
            <h2 className="font-editorial text-xl font-semibold text-[#09322C]">
              Order Summary ({items.reduce((s, i) => s + i.quantity, 0)} items)
            </h2>

            <div className="mt-4 max-h-80 divide-y divide-[#DEE6E1] overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.variantId} className="flex items-center gap-3 py-3">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#DEE6E1] bg-[#F1F4F1]">
                    {item.thumbnail ? (
                      <img src={item.thumbnail} alt={item.title} className="h-full w-full object-cover" />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-bold text-[#09322C]">{item.title}</div>
                    <div className="flex items-center gap-1 text-[11px] text-[#2C7865]">
                      <Store className="h-3 w-3" /> {item.storeName}
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="inline-flex items-center rounded-full border border-[#DEE6E1] text-xs">
                        <button
                          type="button"
                          onClick={() => updateQty(item.variantId, item.quantity - 1)}
                          className="px-2 py-0.5"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-1.5 font-bold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.variantId, item.quantity + 1)}
                          className="px-2 py-0.5"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.variantId)}
                        className="text-[#8FA8A0] hover:text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="text-xs font-extrabold">
                    {formatGbpPence(item.unitPricePence * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            {/* Promo Code */}
            <div className="mt-4 border-t border-[#DEE6E1] pt-4">
              {appliedPromo ? (
                <div className="flex items-center justify-between rounded-xl bg-[#E7F4EF] px-3 py-2 text-xs font-bold text-[#09322C]">
                  <span className="inline-flex items-center gap-1.5">
                    <Tag className="h-3.5 w-3.5 text-[#2C7865]" />
                    {appliedPromo.code} (−{formatGbpPence(discountPence)})
                  </span>
                  <button type="button" onClick={clearPromo} className="text-rose-600 hover:underline">
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                    placeholder="UK Promo Code"
                    className="flex-1 rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] px-3 py-2 text-xs font-bold outline-none"
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      if (!promoInput.trim()) return
                      const ok = await applyPromoCode(promoInput)
                      if (ok) setPromoInput("")
                    }}
                    className="rounded-xl border border-[#09322C] px-3.5 py-2 text-xs font-bold text-[#09322C] hover:bg-[#09322C] hover:text-white"
                  >
                    Apply
                  </button>
                </div>
              )}
            </div>

            {/* Totals */}
            <div className="mt-4 space-y-2 border-t border-[#DEE6E1] pt-4 text-sm">
              <div className="flex justify-between text-[#566B65]">
                <span>Produce Subtotal</span>
                <span className="font-bold text-[#09322C]">{formatGbpPence(subtotalPence)}</span>
              </div>
              {discountPence > 0 && (
                <div className="flex justify-between text-[#2C7865]">
                  <span>Promo Savings</span>
                  <span className="font-bold">−{formatGbpPence(discountPence)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#566B65]">
                <span className="inline-flex items-center gap-1">
                  <Truck className="h-3.5 w-3.5" /> UK Delivery ({shopCount} shop{shopCount > 1 ? "s" : ""})
                </span>
                <span className="font-bold text-[#09322C]">
                  {shippingPence === 0 ? "FREE" : formatGbpPence(shippingPence)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#DEE6E1] pt-3 text-lg font-extrabold text-[#09322C]">
                <span>Total (GBP)</span>
                <span>{formatGbpPence(grandTotalPence)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#09322C] py-4 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#124A42] disabled:opacity-60"
            >
              <Lock className="h-4 w-4 text-[#9EE0C9]" />
              <span>
                {submitting
                  ? "Confirming UK Order…"
                  : `Place Order — ${formatGbpPence(grandTotalPence)}`}
              </span>
            </button>

            <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#566B65]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#2C7865]" />
              Server-verified GBP prices · Dispatched directly by UK partner shops
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
