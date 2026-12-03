"use client"

import React, { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Search,
  Snowflake,
  Store,
  Truck,
} from "lucide-react"
import { fetchMarketplaceSnapshot, SPECIALTY_LABELS } from "../data"
import { StorefrontProduct, StorefrontShop } from "../types"
import { ProduceCard } from "../components/ProduceCard"

/* ═══════════════════════════════════════════════════════════════════════════
 * UK DIASPORA SHOPS DIRECTORY (/stores)
 * ═══════════════════════════════════════════════════════════════════════════ */
export const UkShopsDirectoryView: React.FC = () => {
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(true)
  const [shops, setShops] = useState<StorefrontShop[]>([])
  const [query, setQuery] = useState(searchParams?.get("q") || "")
  const [modeFilter, setModeFilter] = useState("all")

  useEffect(() => {
    fetchMarketplaceSnapshot()
      .then((snap) => setShops(snap.shops))
      .finally(() => setLoading(false))
  }, [])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return shops.filter((s) => {
      if (modeFilter !== "all" && !s.deliveryModes.includes(modeFilter)) return false
      if (q) {
        const hay = `${s.name} ${s.city} ${s.postcode} ${s.county} ${s.tagline}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [shops, query, modeFilter])

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 overflow-hidden rounded-[28px] border border-[#E6DFD3] bg-white shadow-card-warm">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="p-6 sm:p-8 lg:col-span-7">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#C9582B]">
              VERIFIED BRITISH NEIGHBOURHOOD GROCERS
            </div>
            <h1 className="font-editorial mt-1.5 text-3xl font-semibold text-[#0A2E28] sm:text-4xl">
              UK African <span className="italic font-normal">Produce Shops</span>
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5B7069]">
              Discover trusted African &amp; Nigerian supermarkets, halal butchers, fresh produce
              grocers, and herbal stores across London, Manchester, Birmingham, Lincoln, Leeds, and
              beyond.
            </p>
          </div>
          <div className="relative hidden lg:col-span-5 lg:block">
            <img
              src="/rayvvin-editorial/editorial-uk-grocer.jpg"
              alt="Sunlit UK African produce shop interior"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mb-8 flex flex-col gap-3 rounded-2xl border border-[#DEE6E1] bg-white p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#566B65]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by UK shop name, borough, city, or postcode (e.g. Lambeth, SW9, Lincoln)…"
            className="w-full rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#2C7865]"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            ["all", "All Shops"],
            ["uk_courier", "UK Courier"],
            ["chilled_courier", "Chilled Box"],
            ["click_collect", "Click & Collect"],
          ].map(([k, lbl]) => (
            <button
              key={k}
              onClick={() => setModeFilter(k)}
              className={`rounded-full px-3.5 py-2 text-xs font-bold transition ${
                modeFilter === k
                  ? "bg-[#09322C] text-white"
                  : "bg-[#F1F4F1] text-[#09322C] hover:bg-[#E7F4EF]"
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-56 animate-pulse rounded-3xl bg-white border border-[#DEE6E1]" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((shop) => (
            <Link
              key={shop.id}
              href={`/stores/${shop.id}`}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#DEE6E1] bg-white transition hover:-translate-y-0.5 hover:border-[#2C7865] hover:shadow-elevated"
            >
              <div>
                <div className="relative h-32 w-full overflow-hidden bg-[#EFE7DA]">
                  <img
                    src={shop.bannerUrl || "/rayvvin-editorial/editorial-uk-grocer.jpg"}
                    alt={shop.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07241F]/65 via-transparent to-transparent" />
                  <div className="absolute right-3 top-3 flex gap-1.5">
                    {shop.foodHygieneRating && shop.foodHygieneRating !== "na" && (
                      <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-[#0A2E28]">
                        FSA {shop.foodHygieneRating}
                      </span>
                    )}
                    <span className="rounded-full bg-[#0A2E28]/90 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#A7E6D0]">
                      {shop.tradingStatus}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#DEE6E1] bg-[#E7F4EF]">
                      {shop.logoUrl ? (
                        <img src={shop.logoUrl} alt={shop.name} className="h-full w-full object-cover" />
                      ) : (
                        <Store className="h-5 w-5 text-[#2C7865]" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h2 className="truncate text-lg font-extrabold text-[#09322C] group-hover:text-[#2C7865]">
                          {shop.name}
                        </h2>
                        {shop.isVerified && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2C7865]" />
                        )}
                      </div>
                      <div className="truncate text-xs text-[#566B65]">
                        {SPECIALTY_LABELS[shop.specialty] || shop.tagline}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#09322C]">
                    <MapPin className="h-3.5 w-3.5 text-[#2C7865]" />
                    <span>{[shop.city, shop.postcode].filter(Boolean).join(" · ")}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#DEE6E1] bg-[#FAF9F6] px-5 py-3 text-xs">
                <span className="font-semibold text-[#566B65]">
                  {shop.productCount} live GBP listings
                </span>
                <span className="font-extrabold text-[#2C7865]">Browse Shop →</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
 * INDIVIDUAL UK SHOPFRONT PAGE (/stores/[id])
 * ═══════════════════════════════════════════════════════════════════════════ */
export const UkShopfrontView: React.FC<{ storeId: string }> = ({ storeId }) => {
  const [loading, setLoading] = useState(true)
  const [shop, setShop] = useState<StorefrontShop | null>(null)
  const [products, setProducts] = useState<StorefrontProduct[]>([])
  const [query, setQuery] = useState("")
  const [showHours, setShowHours] = useState(false)

  useEffect(() => {
    fetchMarketplaceSnapshot()
      .then((snap) => {
        const cleanId = decodeURIComponent(storeId)
        const found = snap.shops.find(
          (s) => s.id === cleanId || s.name.toLowerCase() === cleanId.toLowerCase()
        )
        setShop(found || null)
        if (found) {
          setProducts(snap.products.filter((p) => p.storeId === found.id))
        }
      })
      .finally(() => setLoading(false))
  }, [storeId])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return products
    return products.filter((p) =>
      `${p.title} ${p.subtitle} ${p.brand}`.toLowerCase().includes(q)
    )
  }, [products, query])

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#566B65]">
        Loading UK shopfront…
      </div>
    )
  }

  if (!shop) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-editorial text-2xl font-semibold">UK Shop not found</h1>
        <Link
          href="/stores"
          className="mt-5 inline-flex rounded-full bg-[#09322C] px-6 py-2.5 text-xs font-bold text-white"
        >
          Browse All UK Shops
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/stores"
        className="mb-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#566B65] hover:text-[#09322C]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> All UK Shops
      </Link>

      {/* Shop Banner Card */}
      <div className="overflow-hidden rounded-[28px] border border-[#E6DFD3] bg-white shadow-editorial">
        <div className="relative h-44 w-full overflow-hidden bg-[#EFE7DA] sm:h-56">
          <img
            src={shop.bannerUrl || "/rayvvin-editorial/editorial-uk-grocer.jpg"}
            alt={shop.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07241F]/55 via-transparent to-transparent" />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#DEE6E1] bg-[#E7F4EF]">
                {shop.logoUrl ? (
                  <img src={shop.logoUrl} alt={shop.name} className="h-full w-full object-cover" />
                ) : (
                  <Store className="h-7 w-7 text-[#2C7865]" />
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-editorial text-2xl font-semibold text-[#09322C] sm:text-3xl">
                    {shop.name}
                  </h1>
                  {shop.isVerified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E7F4EF] px-2.5 py-0.5 text-[11px] font-bold text-[#09322C]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2C7865]" /> Verified UK Shop
                    </span>
                  )}
                  {shop.foodHygieneRating && shop.foodHygieneRating !== "na" && (
                    <span className="rounded-full bg-[#09322C] px-2.5 py-0.5 text-[11px] font-bold text-[#9EE0C9]">
                      FSA Hygiene {shop.foodHygieneRating}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-[#566B65]">
                  {shop.description || shop.tagline}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#566B65]">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#09322C]">
                    <MapPin className="h-3.5 w-3.5 text-[#2C7865]" />
                    {[shop.address, shop.city, shop.postcode].filter(Boolean).join(", ")}
                  </span>
                  {shop.phone && (
                    <span className="inline-flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5 text-[#2C7865]" /> {shop.phone}
                    </span>
                  )}
                  <button
                    onClick={() => setShowHours((h) => !h)}
                    className="inline-flex items-center gap-1 font-bold text-[#2C7865] hover:underline"
                  >
                    <Clock className="h-3.5 w-3.5" />{" "}
                    {showHours ? "Hide Opening Hours" : "UK Opening Hours"}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FAF9F6] border border-[#DEE6E1] px-3 py-2 text-xs font-bold text-[#09322C]">
                <Truck className="h-4 w-4 text-[#2C7865]" /> Free delivery over £
                {shop.freeDeliveryThresholdGbp}
              </span>
              {shop.deliveryModes.includes("chilled_courier") && (
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-sky-50 border border-sky-200 px-3 py-2 text-xs font-bold text-sky-800">
                  <Snowflake className="h-4 w-4" /> Cold-Chain Available
                </span>
              )}
            </div>
          </div>

          {showHours && (
            <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl bg-[#FAF9F6] p-4 text-xs sm:grid-cols-4 lg:grid-cols-7">
              {Object.entries(shop.openingHours).map(([day, hrs]) => (
                <div key={day} className="rounded-xl bg-white p-2.5 border border-[#DEE6E1]">
                  <div className="font-bold uppercase text-[#2C7865]">{day}</div>
                  <div className="mt-0.5 font-semibold text-[#09322C]">{hrs}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Shop Catalogue Search & Grid */}
      <div className="mt-10">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-editorial text-2xl font-semibold text-[#09322C]">
            In-Store Produce ({visible.length})
          </h2>
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-[#566B65]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search inside ${shop.name}…`}
              className="w-full rounded-full border border-[#DEE6E1] bg-white py-2 pl-10 pr-4 text-xs outline-none focus:border-[#2C7865]"
            />
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="rounded-2xl border border-[#DEE6E1] bg-white p-12 text-center text-sm text-[#566B65]">
            No published GBP items found in this shop yet.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {visible.map((p) => (
              <ProduceCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
