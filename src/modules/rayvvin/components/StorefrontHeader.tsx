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
      {/* Top UK Utility Strip */}
      <div className="bg-[#09322C] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                setPcInput(postcode)
                setPostcodeModalOpen(true)
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 font-semibold text-[#9EE0C9] transition hover:bg-white/20"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Delivering to {postcode}</span>
              <span className="underline opacity-80">Change</span>
            </button>
            <span className="hidden items-center gap-1.5 text-[#CFE3DC] md:inline-flex">
              <Truck className="h-3.5 w-3.5 text-[#52D1A6]" />
              Next-day UK Courier, DPD Chilled &amp; Free Click &amp; Collect
            </span>
          </div>
          <div className="flex items-center gap-4 text-[#CFE3DC]">
            <Link href="/stores" className="hover:text-white">
              UK Partner Shops
            </Link>
            <span className="opacity-30">|</span>
            <Link href="/about" className="hidden hover:text-white sm:inline">
              Our Cold-Chain Promise
            </Link>
            <span className="hidden opacity-30 sm:inline">|</span>
            <span className="font-bold text-white">£ GBP · UK</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Editorial Masthead */}
      <header className="sticky top-0 z-40 border-b border-[#DEE6E1] bg-[#FAF9F6]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <img
              src="/rayvvin_pngs/rayvvin_logo.svg"
              alt="Rayvvin"
              className="h-7 w-auto"
            />
            <span className="hidden rounded bg-[#E7F4EF] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#09322C] sm:inline-block">
              UK MARKET
            </span>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="relative hidden flex-1 md:block">
            <Search className="pointer-events-none absolute left-4 top-3 h-4 w-4 text-[#566B65]" />
            <input
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search Puna yam, Ijebu garri, smoked catfish, palm oil, or UK shops…"
              className="w-full rounded-full border border-[#DEE6E1] bg-white py-2.5 pl-11 pr-24 text-sm text-[#09322C] shadow-xs outline-none transition placeholder:text-[#788D86] focus:border-[#2C7865]"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1.5 rounded-full bg-[#09322C] px-4 py-1.5 text-xs font-bold text-white transition hover:bg-[#124A42]"
            >
              Search
            </button>
          </form>

          {/* Primary Nav Links */}
          <nav className="ml-auto flex items-center gap-1 sm:gap-2">
            <Link
              href="/products"
              className="hidden rounded-full px-3 py-2 text-xs font-bold text-[#09322C] hover:bg-[#E7F4EF] lg:inline-block"
            >
              Aisles
            </Link>
            <Link
              href="/stores"
              className="hidden rounded-full px-3 py-2 text-xs font-bold text-[#09322C] hover:bg-[#E7F4EF] sm:inline-flex sm:items-center sm:gap-1"
            >
              <Store className="h-3.5 w-3.5 text-[#2C7865]" />
              UK Shops
            </Link>
            <Link
              href="/products?temp=chilled"
              className="hidden rounded-full px-3 py-2 text-xs font-bold text-[#09322C] hover:bg-[#E7F4EF] xl:inline-flex xl:items-center xl:gap-1"
            >
              <Thermometer className="h-3.5 w-3.5 text-sky-600" />
              Chilled &amp; Fresh
            </Link>

            <Link
              href="/account"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DEE6E1] bg-white px-3 py-2 text-xs font-bold text-[#09322C] transition hover:border-[#2C7865]"
            >
              <User className="h-3.5 w-3.5 text-[#2C7865]" />
              <span className="hidden sm:inline">
                {shopper ? shopper.firstName : "Sign In"}
              </span>
            </Link>

            <button
              onClick={() => setBasketOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#09322C] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#124A42]"
            >
              <ShoppingBag className="h-4 w-4 text-[#9EE0C9]" />
              <span>{formatGbpPence(Math.max(0, subtotalPence - discountPence))}</span>
              <span className="rounded-full bg-[#2C7865] px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                {itemCount}
              </span>
            </button>
          </nav>
        </div>

        {/* Mobile Search Bar */}
        <div className="border-t border-[#DEE6E1]/70 px-4 py-2 md:hidden">
          <form onSubmit={handleSearch} className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-[#566B65]" />
            <input
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search UK African groceries & shops…"
              className="w-full rounded-full border border-[#DEE6E1] bg-white py-2 pl-10 pr-4 text-xs outline-none focus:border-[#2C7865]"
            />
          </form>
        </div>
      </header>

      {/* Slide-Over GBP Basket Drawer */}
      {basketOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-[#051B18]/55 backdrop-blur-[2px]"
            onClick={() => setBasketOpen(false)}
          />
          <div className="relative z-10 flex h-[100dvh] w-full max-w-md flex-col bg-[#FAF9F6] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#DEE6E1] bg-white px-5 py-4">
              <div>
                <h2 className="font-editorial text-xl font-semibold text-[#09322C]">
                  Your UK Basket
                </h2>
                <p className="text-xs text-[#566B65]">
                  {itemCount} item(s) · Priced in £ GBP
                </p>
              </div>
              <button
                onClick={() => setBasketOpen(false)}
                className="rounded-full p-2 text-[#566B65] hover:bg-[#F1F4F1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free UK Delivery Meter */}
            {items.length > 0 && (
              <div className="border-b border-[#DEE6E1] bg-[#E7F4EF]/70 px-5 py-3">
                <div className="flex items-center justify-between text-xs font-semibold text-[#09322C]">
                  <span>
                    {remainingForFree === 0
                      ? "Unlocked FREE UK Nationwide Delivery!"
                      : `Add ${formatGbpPence(remainingForFree)} more for FREE UK delivery`}
                  </span>
                  <span>{freeProgressPct}%</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#CEE4DB]">
                  <div
                    className="h-full rounded-full bg-[#2C7865] transition-all"
                    style={{ width: `${freeProgressPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Basket Lines Grouped by UK Shop */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E7F4EF] text-[#2C7865]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="font-editorial text-lg font-semibold">
                    Your basket is empty
                  </h3>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#566B65]">
                    Fill your basket with fresh yams, plantains, swallow flours, palm oil, and
                    smoked fish from verified UK African grocers.
                  </p>
                  <button
                    onClick={() => {
                      setBasketOpen(false)
                      router.push("/products")
                    }}
                    className="mt-5 rounded-full bg-[#09322C] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#124A42]"
                  >
                    Explore UK Aisles
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {groupedByShop.map(([sid, group]) => (
                    <div
                      key={sid}
                      className="overflow-hidden rounded-2xl border border-[#DEE6E1] bg-white"
                    >
                      <div className="flex items-center gap-2 border-b border-[#DEE6E1] bg-[#F1F4F1]/70 px-4 py-2.5 text-xs font-bold text-[#09322C]">
                        <Store className="h-3.5 w-3.5 text-[#2C7865]" />
                        <span>{group.storeName}</span>
                      </div>
                      <div className="divide-y divide-[#DEE6E1]">
                        {group.lines.map((line) => (
                          <div key={line.variantId} className="flex gap-3 p-3.5">
                            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#DEE6E1] bg-[#F1F4F1]">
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
                                  className="truncate text-sm font-bold text-[#09322C] hover:text-[#2C7865]"
                                >
                                  {line.title}
                                </Link>
                                <button
                                  onClick={() => removeItem(line.variantId)}
                                  className="text-[#8FA8A0] hover:text-rose-600"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#566B65]">
                                <span>{line.variantTitle}</span>
                                {line.storageType !== "ambient" && (
                                  <span className="inline-flex items-center gap-0.5 rounded bg-sky-50 px-1.5 py-0.5 font-semibold text-sky-700">
                                    <Snowflake className="h-2.5 w-2.5" />
                                    {line.storageType}
                                  </span>
                                )}
                              </div>
                              <div className="mt-2 flex items-center justify-between">
                                <div className="inline-flex items-center rounded-full border border-[#DEE6E1] bg-[#FAF9F6]">
                                  <button
                                    onClick={() => updateQty(line.variantId, line.quantity - 1)}
                                    className="px-2.5 py-1 hover:text-[#2C7865]"
                                  >
                                    <Minus className="h-3 w-3" />
                                  </button>
                                  <span className="px-2 text-xs font-bold">{line.quantity}</span>
                                  <button
                                    onClick={() => updateQty(line.variantId, line.quantity + 1)}
                                    className="px-2.5 py-1 hover:text-[#2C7865]"
                                  >
                                    <Plus className="h-3 w-3" />
                                  </button>
                                </div>
                                <span className="text-sm font-extrabold">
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
              <div className="border-t border-[#DEE6E1] bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                {appliedPromo ? (
                  <div className="mb-3 flex items-center justify-between rounded-xl bg-[#E7F4EF] px-3 py-2 text-xs font-bold text-[#09322C]">
                    <span className="inline-flex items-center gap-1.5">
                      <Tag className="h-3.5 w-3.5 text-[#2C7865]" />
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
                      className="flex-1 rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] px-3 py-2 text-xs font-semibold outline-none focus:border-[#2C7865]"
                    />
                    <button
                      type="submit"
                      disabled={checkingPromo}
                      className="rounded-xl border border-[#09322C] px-3.5 py-2 text-xs font-bold text-[#09322C] hover:bg-[#09322C] hover:text-white"
                    >
                      {checkingPromo ? "…" : "Apply"}
                    </button>
                  </form>
                )}

                <div className="mb-4 flex items-baseline justify-between">
                  <span className="text-sm font-semibold text-[#566B65]">Estimated Total (GBP)</span>
                  <span className="text-xl font-extrabold text-[#09322C]">
                    {formatGbpPence(Math.max(0, subtotalPence - discountPence))}
                  </span>
                </div>

                <button
                  onClick={() => {
                    setBasketOpen(false)
                    router.push("/checkout")
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#09322C] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#124A42]"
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
            className="fixed inset-0 bg-[#051B18]/60 backdrop-blur-[2px]"
            onClick={() => setPostcodeModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-[#DEE6E1] bg-white p-6 shadow-2xl">
            <h3 className="font-editorial text-xl font-semibold text-[#09322C]">
              Set Your UK Delivery Postcode
            </h3>
            <p className="mt-1 text-xs text-[#566B65]">
              We deliver authentic African produce nationwide via Royal Mail, DPD Chilled, and local
              borough vans.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setPostcode(pcInput)
                setPostcodeModalOpen(false)
              }}
              className="mt-4 space-y-3"
            >
              <input
                value={pcInput}
                onChange={(e) => setPcInput(e.target.value.toUpperCase())}
                placeholder="e.g. SE15 5BS, SW9 7AP, M14 5TP"
                className="w-full rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] px-4 py-3 text-sm font-bold uppercase outline-none focus:border-[#2C7865]"
              />
              <div className="flex flex-wrap gap-1.5">
                {["London SE15", "Brixton SW9", "Manchester M14", "Birmingham B12", "Leeds LS7"].map(
                  (preset) => (
                    <button
                      type="button"
                      key={preset}
                      onClick={() => setPcInput(preset)}
                      className="rounded-full border border-[#DEE6E1] px-2.5 py-1 text-[11px] font-semibold text-[#566B65] hover:border-[#2C7865] hover:text-[#09322C]"
                    >
                      {preset}
                    </button>
                  )
                )}
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-[#09322C] py-3 text-sm font-bold text-white hover:bg-[#124A42]"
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
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-[#DEE6E1] bg-white/95 px-1 pt-1.5 backdrop-blur-md safe-pb md:hidden"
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
                tab.active ? "bg-[#E7F4EF] text-[#09322C]" : "text-[#566B65]"
              }`}
            >
              <Icon
                className={`mb-0.5 h-[18px] w-[18px] ${
                  tab.active ? "text-[#2C7865]" : "text-[#566B65]"
                }`}
              />
              <span>{tab.label}</span>
            </Link>
          )
        })}

        <button
          type="button"
          onClick={() => setBasketOpen(true)}
          className="relative flex min-h-[46px] flex-col items-center justify-center rounded-xl text-[10px] font-bold text-[#566B65] active:bg-[#E7F4EF]"
        >
          <ShoppingBag className="mb-0.5 h-[18px] w-[18px] text-[#09322C]" />
          <span>Basket</span>
          {itemCount > 0 && (
            <span className="absolute right-3 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#D96B27] px-1 text-[9px] font-extrabold text-white">
              {itemCount > 99 ? "99+" : itemCount}
            </span>
          )}
        </button>

        <Link
          href="/account"
          className={`flex min-h-[46px] flex-col items-center justify-center rounded-xl text-[10px] font-bold transition ${
            pathname.startsWith("/account") ? "bg-[#E7F4EF] text-[#09322C]" : "text-[#566B65]"
          }`}
        >
          <User
            className={`mb-0.5 h-[18px] w-[18px] ${
              pathname.startsWith("/account") ? "text-[#2C7865]" : "text-[#566B65]"
            }`}
          />
          <span>{shopper ? "Orders" : "Account"}</span>
        </Link>
      </nav>
    </>
  )
}
