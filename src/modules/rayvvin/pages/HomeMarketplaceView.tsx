"use client"

import React, { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Search,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Store,
  Thermometer,
  Truck,
} from "lucide-react"
import {
  fetchMarketplaceSnapshot,
  formatGbpPence,
  SPECIALTY_LABELS,
} from "../data"
import { StorefrontCategory, StorefrontProduct, StorefrontShop } from "../types"
import { ProduceCard } from "../components/ProduceCard"
import { useRayvvinStore } from "../context/RayvvinStoreContext"

const QUICK_SEARCH_CHIPS = [
  "Yam",
  "Garri",
  "Palm Oil",
  "Plantain",
  "Fish",
  "Egusi",
  "Rice",
  "Spices",
]

const COOKING_COLLECTIONS = [
  {
    eyebrow: "SUNDAY TABLE",
    title: "Party Jollof & Suya Essentials",
    desc: "Long-grain parboiled rice, tatashe, plum tomatoes, stock cubes & authentic suya yaji.",
    query: "Rice",
    bg: "from-[#09322C] to-[#195349]",
  },
  {
    eyebrow: "COMFORT BOWLS",
    title: "Swallow Flours & Rich Soups",
    desc: "Poundo yam, Ijebu garri, egusi melon seeds, ogbono, cray-fish & unrefined red palm oil.",
    query: "Swallow",
    bg: "from-[#5A2A14] to-[#9A471D]",
  },
  {
    eyebrow: "COLD-CHAIN FRESH",
    title: "Smoked Catfish, Meats & Greens",
    desc: "Insulated ice-pack UK dispatch for fresh ugu, bitterleaf, halal meats & smoked fish.",
    query: "Fish",
    bg: "from-[#0C3B4E] to-[#135D76]",
  },
]

export const HomeMarketplaceView: React.FC = () => {
  const router = useRouter()
  const { postcode, setPostcodeModalOpen } = useRayvvinStore()
  const [loading, setLoading] = useState(true)
  const [shops, setShops] = useState<StorefrontShop[]>([])
  const [categories, setCategories] = useState<StorefrontCategory[]>([])
  const [products, setProducts] = useState<StorefrontProduct[]>([])
  const [heroSearch, setHeroSearch] = useState("")
  const [selectedAisle, setSelectedAisle] = useState("all")
  const [selectedTemp, setSelectedTemp] = useState<"all" | "ambient" | "chilled" | "frozen">("all")

  useEffect(() => {
    fetchMarketplaceSnapshot()
      .then((snap) => {
        setShops(snap.shops)
        setCategories(snap.categories)
        setProducts(snap.products)
      })
      .finally(() => setLoading(false))
  }, [])

  const heroMosaic = useMemo(
    () => products.filter((p) => p.thumbnail).slice(0, 4),
    [products]
  )

  const featuredShops = useMemo(() => {
    const sorted = [...shops].sort((a, b) => {
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1
      return b.productCount - a.productCount
    })
    return sorted.slice(0, 6)
  }, [shops])

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (selectedAisle !== "all" && !p.categories.some((c) => c.id === selectedAisle)) {
          return false
        }
        if (selectedTemp !== "all" && p.storageType !== selectedTemp) {
          return false
        }
        return true
      })
      .slice(0, 16)
  }, [products, selectedAisle, selectedTemp])

  return (
    <div>
      {/* 1. Asymmetric Botanical Editorial Hero */}
      <section className="relative overflow-hidden bg-[#09322C] text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#52D1A6]/12 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#D96B27]/12 blur-3xl" />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-16">
          <div className="lg:col-span-7">
            <button
              onClick={() => setPostcodeModalOpen(true)}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#52D1A6]/30 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-[#9EE0C9] transition hover:bg-white/10"
            >
              <MapPin className="h-3.5 w-3.5 text-[#52D1A6]" />
              <span>UK Diaspora Produce Marketplace · Delivering to {postcode}</span>
            </button>

            <h1 className="font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[54px]">
              Taste home, delivered from Britain&apos;s finest African grocers.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#C2DCD3]">
              Shop fresh yams, swallow flours, unrefined palm oil, smoked fish, spices, and
              heritage essentials directly from verified UK neighbourhood shops — priced cleanly in{" "}
              <strong className="text-white">£ GBP</strong> with next-day courier &amp; Click &amp;
              Collect.
            </p>

            {/* Hero Instant Search */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                const q = heroSearch.trim()
                router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products")
              }}
              className="mt-7 flex max-w-xl flex-col gap-2.5 sm:flex-row"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-[#566B65]" />
                <input
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="What are you cooking tonight? (e.g. Puna yam, garri…)"
                  className="w-full rounded-full bg-white py-3.5 pl-11 pr-4 text-sm text-[#09322C] shadow-lg outline-none placeholder:text-[#6B8079]"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D96B27] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#C05B1D]"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Popular Diaspora Chips (horizontal swipe rail on mobile) */}
            <div className="no-scrollbar mt-4 flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
              <span className="shrink-0 text-xs font-semibold text-[#8FB3A7]">Popular:</span>
              {QUICK_SEARCH_CHIPS.map((term) => (
                <Link
                  key={term}
                  href={`/products?q=${encodeURIComponent(term)}`}
                  className="shrink-0 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-[#D6EAE3] transition hover:border-[#52D1A6] hover:bg-white/10"
                >
                  {term}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Live Produce Showcase Mosaic */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3.5">
              {loading
                ? Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-44 animate-pulse rounded-2xl bg-white/10"
                    />
                  ))
                : heroMosaic.map((p, idx) => (
                    <Link
                      key={p.id}
                      href={`/products/${encodeURIComponent(p.handle)}`}
                      className={`group relative overflow-hidden rounded-2xl border border-white/15 bg-[#0E3F37] transition hover:-translate-y-1 ${
                        idx === 1 ? "sm:translate-y-4" : idx === 2 ? "sm:-translate-y-2" : ""
                      }`}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={p.thumbnail}
                          alt={p.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-3">
                        <div className="truncate text-xs font-bold text-white">{p.title}</div>
                        <div className="mt-0.5 flex items-center justify-between text-[11px]">
                          <span className="truncate text-[#9EE0C9]">{p.storeName}</span>
                          <span className="font-extrabold text-white">
                            {formatGbpPence(p.pricePence)}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. UK Cold-Chain & Assurance Strip */}
      <section className="border-b border-[#DEE6E1] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-5 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            {
              icon: Store,
              title: "100% UK-Based Shops",
              sub: "London, Manchester, Birmingham, Lincoln & nationwide",
            },
            {
              icon: Snowflake,
              title: "Chilled & Frozen Care",
              sub: "Insulated gel-pack cold-chain for fresh greens & meats",
            },
            {
              icon: Truck,
              title: "Royal Mail, DPD & Collect",
              sub: "Next-day UK courier or free in-store Click & Collect",
            },
            {
              icon: ShieldCheck,
              title: "Transparent £ GBP",
              sub: "No surprise FX fees · Free UK delivery over £60",
            },
          ].map((b) => {
            const Icon = b.icon
            return (
              <div key={b.title} className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7F4EF] text-[#09322C]">
                  <Icon className="h-5 w-5 text-[#2C7865]" />
                </div>
                <div>
                  <div className="text-xs font-extrabold text-[#09322C] sm:text-sm">
                    {b.title}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-snug text-[#566B65]">{b.sub}</div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* 3. Shop by Rayvvin Aisle */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#2C7865]">
              BROWSE BY AISLE
            </div>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#09322C] sm:text-3xl">
              Shop Britain&apos;s African Pantry
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-xs font-extrabold text-[#2C7865] hover:underline"
          >
            All Aisles <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${encodeURIComponent(cat.id)}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#DEE6E1] bg-white p-4 transition hover:-translate-y-0.5 hover:border-[#2C7865] hover:bg-[#E7F4EF]/40"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E7F4EF] text-sm font-extrabold text-[#09322C] transition group-hover:bg-[#09322C] group-hover:text-white">
                {cat.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="mt-4">
                <div className="truncate text-sm font-extrabold text-[#09322C]">{cat.name}</div>
                <div className="text-[11px] text-[#566B65]">{cat.productCount} items</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Featured UK Diaspora Shops */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#2C7865]">
              TRUSTED NEIGHBOURHOOD GROCERS
            </div>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#09322C] sm:text-3xl">
              Shop Direct from UK Stores
            </h2>
          </div>
          <Link
            href="/stores"
            className="inline-flex items-center gap-1 text-xs font-extrabold text-[#2C7865] hover:underline"
          >
            All {shops.length} UK Shops <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredShops.map((shop) => (
            <Link
              key={shop.id}
              href={`/stores/${shop.id}`}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DEE6E1] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#2C7865] hover:shadow-elevated"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#DEE6E1] bg-[#E7F4EF]">
                      {shop.logoUrl ? (
                        <img
                          src={shop.logoUrl}
                          alt={shop.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <Store className="h-5 w-5 text-[#2C7865]" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="truncate text-base font-extrabold text-[#09322C] group-hover:text-[#2C7865]">
                          {shop.name}
                        </h3>
                        {shop.isVerified && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2C7865]" />
                        )}
                      </div>
                      <p className="truncate text-xs text-[#566B65]">
                        {SPECIALTY_LABELS[shop.specialty] || shop.tagline}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      shop.tradingStatus === "open"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {shop.tradingStatus}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#566B65]">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#09322C]">
                    <MapPin className="h-3.5 w-3.5 text-[#2C7865]" />
                    {[shop.city, shop.postcode].filter(Boolean).join(" · ")}
                  </span>
                  {shop.foodHygieneRating && shop.foodHygieneRating !== "na" && (
                    <span className="rounded-md bg-[#E7F4EF] px-2 py-0.5 text-[10px] font-extrabold text-[#09322C]">
                      FSA Hygiene {shop.foodHygieneRating}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#DEE6E1] pt-3 text-xs">
                <span className="font-semibold text-[#566B65]">
                  {shop.productCount} produce items ·{" "}
                  {shop.deliveryModes.includes("click_collect")
                    ? "UK Courier & Collect"
                    : "UK Courier"}
                </span>
                <span className="font-extrabold text-[#2C7865] group-hover:translate-x-0.5 transition">
                  Visit Shop →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Filterable Curated UK Produce Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#2C7865]">
              FRESH ARRIVALS &amp; PANTRY STAPLES
            </div>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#09322C] sm:text-3xl">
              Popular Across UK Households
            </h2>
          </div>

          {/* Temperature Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ["all", "All Temps"],
                ["ambient", "Pantry"],
                ["chilled", "Chilled 0–5°C"],
                ["frozen", "Frozen -18°C"],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                onClick={() => setSelectedTemp(k)}
                className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  selectedTemp === k
                    ? "bg-[#09322C] text-white"
                    : "border border-[#DEE6E1] bg-white text-[#566B65] hover:border-[#2C7865]"
                }`}
              >
                {k === "chilled" && <Thermometer className="h-3 w-3" />}
                {k === "frozen" && <Snowflake className="h-3 w-3" />}
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {/* Aisle Quick Tabs */}
        <div className="no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedAisle("all")}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition ${
              selectedAisle === "all"
                ? "bg-[#2C7865] text-white"
                : "bg-[#F1F4F1] text-[#09322C] hover:bg-[#E7F4EF]"
            }`}
          >
            All Aisles
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedAisle(c.id)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition ${
                selectedAisle === c.id
                  ? "bg-[#2C7865] text-white"
                  : "bg-[#F1F4F1] text-[#09322C] hover:bg-[#E7F4EF]"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-72 animate-pulse rounded-2xl border border-[#DEE6E1] bg-white"
              />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-[#DEE6E1] bg-white p-12 text-center">
            <p className="font-editorial text-lg font-semibold">
              No items in this exact temperature &amp; aisle filter yet.
            </p>
            <button
              onClick={() => {
                setSelectedAisle("all")
                setSelectedTemp("all")
              }}
              className="mt-4 rounded-full bg-[#09322C] px-5 py-2 text-xs font-bold text-white"
            >
              Show All UK Produce
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((p) => (
              <ProduceCard key={p.id} product={p} />
            ))}
          </div>
        )}

        <div className="mt-8 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-[#09322C] bg-white px-7 py-3 text-sm font-extrabold text-[#09322C] transition hover:bg-[#09322C] hover:text-white"
          >
            Explore Full UK Catalogue ({products.length}+ items)
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 6. Diaspora Cooking Collections */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="mb-6">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#2C7865]">
            CURATED FOR THE KITCHEN
          </div>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#09322C] sm:text-3xl">
            Diaspora Cooking Inspirations
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {COOKING_COLLECTIONS.map((col) => (
            <Link
              key={col.title}
              href={`/products?q=${encodeURIComponent(col.query)}`}
              className={`group flex flex-col justify-between rounded-3xl bg-gradient-to-br ${col.bg} p-7 text-white shadow-card transition hover:-translate-y-1`}
            >
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest">
                  <Sparkles className="h-3 w-3" /> {col.eyebrow}
                </div>
                <h3 className="font-editorial mt-4 text-2xl font-semibold leading-snug">
                  {col.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{col.desc}</p>
              </div>
              <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#9EE0C9] group-hover:translate-x-1 transition">
                Shop Ingredients <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. UK Merchant Partner Band */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#DEE6E1] bg-[#E7F4EF] p-8 sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#2C7865]">
                FOR UK AFRICAN GROCERY OWNERS
              </div>
              <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#09322C]">
                Run an African produce shop in the UK? Reach thousands of diaspora households.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#3E5851]">
                List your catalogue in £ GBP, dispatch via Royal Mail, DPD Chilled or in-store
                Click &amp; Collect, and receive automated UK Faster Payments payouts straight to
                your UK business bank account.
              </p>
            </div>
            <Link
              href="/stores"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#09322C] px-7 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#124A42]"
            >
              See Partner Shops <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
