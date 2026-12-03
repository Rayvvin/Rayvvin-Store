"use client"

import React, { useMemo, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  ArrowRight,
  Home,
  LayoutGrid,
  MapPin,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Snowflake,
  Sparkles,
  Store,
  Tag,
  Thermometer,
  Trash2,
  Truck,
  User,
  X,
} from "lucide-react"
import { useRayvvinStore } from "../context/RayvvinStoreContext"
import { formatGbpPence } from "../data"

const FREE_DELIVERY_PENCE = 6000

export const StorefrontHeader: React.FC = () => {
  const router = useRouter()
  const pathname = usePathname() || "/"
  const {
    items,
    itemCount,
    subtotalPence,
    discountPence,
    appliedPromo,
    basketOpen,
    setBasketOpen,
    postcode,
    setPostcode,
    postcodeModalOpen,
    setPostcodeModalOpen,
    updateQty,
    removeItem,
    applyPromoCode,
    clearPromo,
    shopper,
  } = useRayvvinStore()

  const [searchText, setSearchText] = useState("")
  const [pcInput, setPcInput] = useState(postcode)
  const [promoInput, setPromoInput] = useState("")
  const [checkingPromo, setCheckingPromo] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const q = searchText.trim()
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products")
  }

  const groupedByShop = useMemo(() => {
    const map = new Map<string, { storeName: string; lines: typeof items }>()
    for (const item of items) {
      const key = item.storeId || "uk"
      const cur = map.get(key) || { storeName: item.storeName, lines: [] }
      cur.lines.push(item)
      map.set(key, cur)
    }
    return Array.from(map.entries())
  }, [items])

  const freeProgressPct = Math.min(100, Math.round((subtotalPence / FREE_DELIVERY_PENCE) * 100))
  const remainingForFree = Math.max(0, FREE_DELIVERY_PENCE - subtotalPence)

  return (
    <>
      {/* Top UK Editorial Utility Ribbon */}
      <div className="bg-[#0A2E28] text-[#DCEAE4]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-[11px] sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => {
                setPcInput(postcode)
                setPostcodeModalOpen(true)
              }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 font-semibold text-[#A7E6D0] transition hover:bg-white/20"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#52D1A6]" />
              <MapPin className="h-3 w-3" />
              <span className="truncate">{postcode}</span>
              <span className="hidden underline opacity-75 sm:inline">Change</span>
            </button>
            <span className="hidden items-center gap-1.5 text-[#CFE3DC] md:inline-flex">
              <Truck className="h-3.5 w-3.5 text-[#E8A35D]" />
              Free nationwide UK delivery over £60 · Chilled DPD &amp; Click &amp; Collect
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-3.5">
            <a
              href="https://vendor.rayvvin.com"
              target="_blank"
              rel="noreferrer"
              className="hidden font-semibold text-[#CFE3DC] transition hover:text-white lg:inline"
            >
              Sell on Rayvvin UK
            </a>
            <span className="hidden opacity-25 lg:inline">|</span>
            <Link href="/stores" className="hidden font-semibold hover:text-white sm:inline">
              Partner Shops
            </Link>
            <span className="hidden opacity-25 sm:inline">|</span>
            <span className="font-mono-price font-bold tracking-tight text-white">£ GBP · UK</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Sunlit Linen Masthead */}
      <header className="sticky top-0 z-40 border-b border-[#E6DFD3] bg-[#FBF8F2]/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:gap-6 lg:px-8">
          <Link href="/" className="group flex shrink-0 items-center gap-2.5">
            <img
              src="/rayvvin_pngs/rayvvin_logo.svg"
              alt="Rayvvin"
              className="h-7 w-auto transition group-hover:opacity-85"
            />
            <span className="hidden border-l border-[#D8CEBE] pl-2.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#5B7069] sm:inline-block">
              Britain&apos;s Grocer
            </span>
          </Link>

          {/* Sculpted Editorial Search Capsule */}
          <form onSubmit={handleSearch} className="relative hidden flex-1 md:block">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7E77]" />
            <input
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search Puna yam, Ijebu garri, smoked catfish, red palm oil, or UK shops…"
              className="w-full rounded-full border border-[#DFD7C9] bg-white py-2.5 pl-11 pr-24 text-sm text-[#0A2E28] shadow-[0_2px_10px_-4px_rgba(10,46,40,0.08)] outline-none transition placeholder:text-[#82938C] focus:border-[#1F6E5C] focus:ring-2 focus:ring-[#1F6E5C]/15"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-[#0A2E28] px-4 py-1.5 text-xs font-bold text-white transition hover:bg-[#164A41]"
            >
              Search
            </button>
          </form>

          {/* Refined Navigation + Basket */}
          <nav className="ml-auto flex items-center gap-1 sm:gap-2">
            <Link
              href="/products"
              className={`hidden rounded-full px-3.5 py-2 text-xs font-bold transition lg:inline-block ${
                pathname.startsWith("/products")
                  ? "bg-[#EFE7DA] text-[#0A2E28]"
                  : "text-[#37514B] hover:bg-[#F3ECE0] hover:text-[#0A2E28]"
              }`}
            >
              Aisles
            </Link>
            <Link
              href="/stores"
              className={`hidden rounded-full px-3.5 py-2 text-xs font-bold transition sm:inline-flex sm:items-center sm:gap-1.5 ${
                pathname.startsWith("/stores")
                  ? "bg-[#EFE7DA] text-[#0A2E28]"
                  : "text-[#37514B] hover:bg-[#F3ECE0] hover:text-[#0A2E28]"
              }`}
            >
              <Store className="h-3.5 w-3.5 text-[#1F6E5C]" />
              UK Shops
            </Link>
            <Link
              href="/products?temp=chilled"
              className="hidden rounded-full px-3.5 py-2 text-xs font-bold text-[#37514B] transition hover:bg-[#F3ECE0] hover:text-[#0A2E28] xl:inline-flex xl:items-center xl:gap-1.5"
            >
              <Thermometer className="h-3.5 w-3.5 text-sky-700" />
              Chilled
            </Link>

            <Link
              href="/account"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD7C9] bg-white px-3 py-2 text-xs font-bold text-[#0A2E28] transition hover:border-[#0A2E28]"
            >
              <User className="h-3.5 w-3.5 text-[#1F6E5C]" />
              <span className="hidden sm:inline">{shopper ? shopper.firstName : "Sign In"}</span>
            </Link>

            <button
              onClick={() => setBasketOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#0A2E28] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#14473E] sm:px-4"
            >
              <ShoppingBag className="h-4 w-4 text-[#A7E6D0]" />
              <span className="font-mono-price">
                {formatGbpPence(Math.max(0, subtotalPence - discountPence))}
              </span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#C9582B] px-1.5 text-[10px] font-extrabold text-white">
                {itemCount}
              </span>
            </button>
          </nav>
        </div>

        {/* Mobile Search Bar */}
        <div className="border-t border-[#E6DFD3]/80 px-4 py-2 md:hidden">
          <form onSubmit={handleSearch} className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7E77]" />
            <input
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search yams, garri, palm oil, UK shops…"
              className="w-full rounded-full border border-[#DFD7C9] bg-white py-2 pl-10 pr-4 text-xs outline-none focus:border-[#1F6E5C]"
            />
          </form>
        </div>
      </header>

      {/* Slide-Over GBP Basket Drawer */}
      {basketOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-[#061D19]/55 backdrop-blur-[3px]"
            onClick={() => setBasketOpen(false)}
          />
          <div className="relative z-10 flex h-[100dvh] w-full max-w-md flex-col bg-[#FBF8F2] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E6DFD3] bg-white px-5 py-4">
              <div>
                <h2 className="font-editorial text-xl font-semibold text-[#0A2E28]">
                  Your UK Basket
                </h2>
                <p className="text-xs text-[#5B7069]">
                  {itemCount} item(s) · Priced cleanly in £ GBP
                </p>
              </div>
              <button
                onClick={() => setBasketOpen(false)}
                className="rounded-full p-2 text-[#5B7069] transition hover:bg-[#F3ECE0]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free UK Delivery Meter */}
            {items.length > 0 && (
              <div className="border-b border-[#E6DFD3] bg-[#EFF6F2] px-5 py-3">
                <div className="flex items-center justify-between text-xs font-bold text-[#0A2E28]">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-[#C9582B]" />
                    {remainingForFree === 0
                      ? "Unlocked FREE UK Nationwide Delivery!"
                      : `Add ${formatGbpPence(remainingForFree)} more for FREE UK delivery`}
                  </span>
                  <span className="font-mono-price text-[11px]">{freeProgressPct}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#D5E7DF]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#1F6E5C] to-[#C9582B] transition-all duration-300"
                    style={{ width: `${freeProgressPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Basket Lines Grouped by UK Shop */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EFE7DA] text-[#0A2E28]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="font-editorial text-xl font-semibold text-[#0A2E28]">
                    Your basket is empty
                  </h3>
                  <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#5B7069]">
                    Fill your basket with fresh Puna yams, plantains, swallow flours, red palm oil,
                    and smoked fish from verified UK neighbourhood grocers.
                  </p>
                  <button
                    onClick={() => {
                      setBasketOpen(false)
                      router.push("/products")
                    }}
                    className="mt-5 rounded-full bg-[#0A2E28] px-6 py-2.5 text-xs font-bold text-white transition hover:bg-[#14473E]"
                  >
                    Explore UK Aisles
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {groupedByShop.map(([sid, group]) => (
                    <div
                      key={sid}
                      className="overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white shadow-card-warm"
                    >
                      <div className="flex items-center gap-2 border-b border-[#E6DFD3] bg-[#F7F2E8] px-4 py-2.5 text-xs font-bold text-[#0A2E28]">
                        <Store className="h-3.5 w-3.5 text-[#C9582B]" />
                        <span>{group.storeName}</span>
                      </div>
                      <div className="divide-y divide-[#EFE9DE]">
                        {group.lines.map((line) => (
                          <div key={line.variantId} className="flex gap-3 p-3.5">
                            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#E6DFD3] bg-[#F4EFE6]">
                              {line.thumbnail ? (
                                <img
                                  src={line.thumbnail}
                                  alt={line.title}
                                  className="h-full w-full object-cover"
                                />
                              ) : null}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <Link
                                  href={`/products/${line.handle}`}
                                  onClick={() => setBasketOpen(false)}
                                  className="truncate text-sm font-bold text-[#0A2E28] hover:text-[#C9582B]"
                                >
                                  {line.title}
                                </Link>
                                <button
                                  onClick={() => removeItem(line.variantId)}
                                  className="text-[#8FA09A] transition hover:text-rose-600"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#5B7069]">
                                <span>{line.variantTitle}</span>
                                {line.storageType !== "ambient" && (
                                  <span className="inline-flex items-center gap-0.5 rounded bg-sky-50 px-1.5 py-0.5 font-semibold text-sky-700">
                                    <Snowflake className="h-2.5 w-2.5" />
                                    {line.storageType}
                                  </span>
                                )}
                              </div>
                              <div className="mt-2 flex items-center justify-between">
                                <div className="inline-flex items-center rounded-full border border-[#DFD7C9] bg-[#FBF8F2]">
                                  <button
                                    onClick={() => updateQty(line.variantId, line.quantity - 1)}
                                    className="px-2.5 py-1 hover:text-[#C9582B]"
                                  >
                                    <Minus className="h-3 w-3" />
                                  </button>
                                  <span className="font-mono-price px-2 text-xs font-bold">
                                    {line.quantity}
                                  </span>
                                  <button
                                    onClick={() => updateQty(line.variantId, line.quantity + 1)}
                                    className="px-2.5 py-1 hover:text-[#C9582B]"
                                  >
                                    <Plus className="h-3 w-3" />
                                  </button>
                                </div>
                                <span className="font-mono-price text-sm font-bold text-[#0A2E28]">
                                  {formatGbpPence(line.unitPricePence * line.quantity)}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Totals + Promo + Checkout */}
            {items.length > 0 && (
              <div className="border-t border-[#E6DFD3] bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                {appliedPromo ? (
                  <div className="mb-3 flex items-center justify-between rounded-xl bg-[#EFF6F2] px-3 py-2 text-xs font-bold text-[#0A2E28]">
                    <span className="inline-flex items-center gap-1.5">
                      <Tag className="h-3.5 w-3.5 text-[#1F6E5C]" />
                      {appliedPromo.code} (−{formatGbpPence(discountPence)})
                    </span>
                    <button onClick={clearPromo} className="text-rose-600 hover:underline">
                      Remove
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      if (!promoInput.trim()) return
                      setCheckingPromo(true)
                      const ok = await applyPromoCode(promoInput)
                      setCheckingPromo(false)
                      if (ok) setPromoInput("")
                    }}
                    className="mb-3 flex gap-2"
                  >
                    <input
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                      placeholder="UK Promo Code"
                      className="flex-1 rounded-xl border border-[#DFD7C9] bg-[#FBF8F2] px-3 py-2 text-xs font-semibold outline-none focus:border-[#1F6E5C]"
                    />
                    <button
                      type="submit"
                      disabled={checkingPromo}
                      className="rounded-xl border border-[#0A2E28] px-3.5 py-2 text-xs font-bold text-[#0A2E28] transition hover:bg-[#0A2E28] hover:text-white"
                    >
                      {checkingPromo ? "…" : "Apply"}
                    </button>
                  </form>
                )}

                <div className="mb-4 flex items-baseline justify-between">
                  <span className="text-sm font-semibold text-[#5B7069]">Estimated Total (GBP)</span>
                  <span className="font-mono-price text-xl font-bold text-[#0A2E28]">
                    {formatGbpPence(Math.max(0, subtotalPence - discountPence))}
                  </span>
                </div>

                <button
                  onClick={() => {
                    setBasketOpen(false)
                    router.push("/checkout")
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C9582B] px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#B24A21]"
                >
                  <span>Proceed to UK Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* UK Delivery Postcode Modal */}
      {postcodeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#061D19]/60 backdrop-blur-[3px]"
            onClick={() => setPostcodeModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md rounded-3xl border border-[#E6DFD3] bg-[#FBF8F2] p-6 shadow-2xl">
            <h3 className="font-editorial text-2xl font-semibold text-[#0A2E28]">
              Set Your UK Delivery Postcode
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5B7069]">
              We deliver authentic African produce nationwide via Royal Mail, DPD Chilled cold-chain
              boxes, and neighbourhood borough vans.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setPostcode(pcInput)
                setPostcodeModalOpen(false)
              }}
              className="mt-5 space-y-3"
            >
              <input
                value={pcInput}
                onChange={(e) => setPcInput(e.target.value.toUpperCase())}
                placeholder="e.g. SE15 5BS, SW9 7AP, M14 5TP"
                className="font-mono-price w-full rounded-2xl border border-[#DFD7C9] bg-white px-4 py-3 text-sm font-bold uppercase outline-none focus:border-[#1F6E5C]"
              />
              <div className="flex flex-wrap gap-1.5">
                {["London SE15", "Brixton SW9", "Manchester M14", "Birmingham B12", "Leeds LS7"].map(
                  (preset) => (
                    <button
                      type="button"
                      key={preset}
                      onClick={() => setPcInput(preset)}
                      className="rounded-full border border-[#DFD7C9] bg-white px-3 py-1 text-[11px] font-semibold text-[#4B635C] transition hover:border-[#0A2E28] hover:text-[#0A2E28]"
                    >
                      {preset}
                    </button>
                  )
                )}
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-[#0A2E28] py-3 text-sm font-bold text-white transition hover:bg-[#14473E]"
              >
                Save UK Postcode
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Native Sticky Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-[#E6DFD3] bg-[#FBF8F2]/95 px-1 pt-1.5 backdrop-blur-xl safe-pb md:hidden"
      >
        {[
          { href: "/", label: "Home", icon: Home, active: pathname === "/" },
          {
            href: "/products",
            label: "Aisles",
            icon: LayoutGrid,
            active: pathname.startsWith("/products") || pathname.startsWith("/store"),
          },
          {
            href: "/stores",
            label: "UK Shops",
            icon: Store,
            active: pathname.startsWith("/stores"),
          },
        ].map((tab) => {
          const Icon = tab.icon
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex min-h-[46px] flex-col items-center justify-center rounded-xl text-[10px] font-bold transition ${
                tab.active ? "bg-[#EFE7DA] text-[#0A2E28]" : "text-[#5B7069]"
              }`}
            >
              <Icon
                className={`mb-0.5 h-[18px] w-[18px] ${
                  tab.active ? "text-[#C9582B]" : "text-[#5B7069]"
                }`}
              />
              <span>{tab.label}</span>
            </Link>
          )
        })}

        <button
          type="button"
          onClick={() => setBasketOpen(true)}
          className="relative flex min-h-[46px] flex-col items-center justify-center rounded-xl text-[10px] font-bold text-[#5B7069] active:bg-[#EFE7DA]"
        >
          <ShoppingBag className="mb-0.5 h-[18px] w-[18px] text-[#0A2E28]" />
          <span>Basket</span>
          {itemCount > 0 && (
            <span className="absolute right-3 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C9582B] px-1 text-[9px] font-extrabold text-white">
              {itemCount > 99 ? "99+" : itemCount}
            </span>
          )}
        </button>

        <Link
          href="/account"
          className={`flex min-h-[46px] flex-col items-center justify-center rounded-xl text-[10px] font-bold transition ${
            pathname.startsWith("/account") ? "bg-[#EFE7DA] text-[#0A2E28]" : "text-[#5B7069]"
          }`}
        >
          <User
            className={`mb-0.5 h-[18px] w-[18px] ${
              pathname.startsWith("/account") ? "text-[#C9582B]" : "text-[#5B7069]"
            }`}
          />
          <span>{shopper ? "Orders" : "Account"}</span>
        </Link>
      </nav>
    </>
  )
}
