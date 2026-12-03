"use client"

import React, { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowRight,
  ArrowUpRight,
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
  "Puna Yam",
  "Ijebu Garri",
  "Red Palm Oil",
  "Plantain",
  "Smoked Catfish",
  "Egusi",
  "Parboiled Rice",
  "Suya Spice",
]

const AISLE_FALLBACK_PHOTOS = [
  "/rayvvin-editorial/hero-produce-spread.jpg",
  "/rayvvin-editorial/editorial-spices-pantry.jpg",
  "/rayvvin-editorial/editorial-coldchain-fresh.jpg",
  "/rayvvin-editorial/editorial-jollof-suya.jpg",
  "/rayvvin-editorial/editorial-swallow-egusi.jpg",
  "/rayvvin-editorial/editorial-uk-grocer.jpg",
]

const COOKING_STORIES = [
  {
    eyebrow: "SUNDAY TABLE",
    title: "Smoky Party Jollof & Beef Suya",
    desc: "Long-grain parboiled rice, tatashe, plum tomatoes, sweet dodo plantains & roasted peanut yaji.",
    tags: ["Parboiled Rice", "Suya Yaji", "Sweet Plantain"],
    query: "Rice",
    image: "/rayvvin-editorial/editorial-jollof-suya.jpg",
  },
  {
    eyebrow: "COMFORT BOWLS",
    title: "Pounded Yam & Rich Egusi",
    desc: "Silky poundo yam, ground egusi melon seeds, dried crayfish, uziza & unrefined red palm oil.",
    tags: ["Poundo Yam", "Egusi", "Palm Oil"],
    query: "Yam",
    image: "/rayvvin-editorial/editorial-swallow-egusi.jpg",
  },
  {
    eyebrow: "COLD-CHAIN HARVEST",
    title: "Fresh Okra, Greens & Catfish",
    desc: "Insulated ice-pack UK dispatch for crisp okra, fluted pumpkin leaves, ginger & whole smoked fish.",
    tags: ["Chilled 0–5°C", "Fresh Greens", "Smoked Fish"],
    query: "Fish",
    image: "/rayvvin-editorial/editorial-coldchain-fresh.jpg",
  },
]

const UK_BOROUGH_HUBS = [
  { label: "Peckham SE15", query: "London" },
  { label: "Brixton SW9", query: "London" },
  { label: "Manchester M14", query: "Manchester" },
  { label: "Birmingham B12", query: "Birmingham" },
  { label: "Leeds LS7", query: "Leeds" },
  { label: "Lincoln LN5", query: "Lincoln" },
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

  const heroSpotlight = useMemo(
    () => products.find((p) => p.thumbnail && p.pricePence > 0) || products[0] || null,
    [products]
  )

  const aislePhotos = useMemo(() => {
    const map: Record<string, string> = {}
    categories.forEach((cat, idx) => {
      const match = products.find(
        (p) => p.thumbnail && p.categories.some((c) => c.id === cat.id)
      )
      map[cat.id] = match?.thumbnail || AISLE_FALLBACK_PHOTOS[idx % AISLE_FALLBACK_PHOTOS.length]
    })
    return map
  }, [categories, products])

  const shopThumbCollages = useMemo(() => {
    const map: Record<string, string[]> = {}
    for (const p of products) {
      if (!p.storeId || !p.thumbnail) continue
      if (!map[p.storeId]) map[p.storeId] = []
      if (map[p.storeId].length < 3) map[p.storeId].push(p.thumbnail)
    }
    return map
  }, [products])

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
    <div className="bg-[#FBF8F2] text-[#0A2E28]">
      {/* ═══════════════════════════════════════════════════════════════════
          1. SUNLIT EDITORIAL SPLIT HERO
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden border-b border-[#E6DFD3]">
        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#E8A35D]/15 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-[#1F6E5C]/10 blur-3xl" />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 pb-12 pt-7 sm:px-6 sm:pb-16 sm:pt-10 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <button
              onClick={() => setPostcodeModalOpen(true)}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#DFD7C9] bg-white px-3.5 py-1.5 text-xs font-bold text-[#0A2E28] shadow-xs transition hover:border-[#1F6E5C]"
            >
              <span className="h-2 w-2 rounded-full bg-[#1F6E5C]" />
              <MapPin className="h-3.5 w-3.5 text-[#C9582B]" />
              <span>Delivering to {postcode}</span>
              <span className="text-[#6B7E77]">· UK Nationwide</span>
            </button>

            <h1 className="font-editorial text-[38px] font-semibold leading-[1.03] tracking-[-0.02em] text-[#0A2E28] sm:text-5xl lg:text-[58px]">
              Taste home, from{" "}
              <span className="italic font-normal text-[#C9582B]">Britain&apos;s finest</span>{" "}
              African grocers.
            </h1>

            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#4B635C] sm:text-base">
              Fresh Nigerian Puna yams, Ijebu garri, unrefined red palm oil, crisp okra, smoked
              catfish &amp; heritage spices—picked by verified UK neighbourhood shops and priced
              cleanly in <strong className="font-bold text-[#0A2E28]">£ GBP</strong>.
            </p>

            {/* Floating Editorial Search Capsule */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                const q = heroSearch.trim()
                router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products")
              }}
              className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:rounded-full sm:border sm:border-[#DFD7C9] sm:bg-white sm:p-1.5 sm:shadow-editorial"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7E77]" />
                <input
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="What are you cooking tonight? (e.g. Yam, egusi, suya…)"
                  className="w-full rounded-full border border-[#DFD7C9] bg-white py-3.5 pl-11 pr-4 text-sm text-[#0A2E28] outline-none placeholder:text-[#7E9089] sm:border-0 sm:bg-transparent sm:py-3"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C9582B] px-7 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-[#B24A21] sm:py-3"
              >
                <span>Shop Pantry</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Swipeable Ingredient Pills */}
            <div className="no-scrollbar mt-4 flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
              <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.14em] text-[#7A8D86]">
                Trending:
              </span>
              {QUICK_SEARCH_CHIPS.map((term) => (
                <Link
                  key={term}
                  href={`/products?q=${encodeURIComponent(term)}`}
                  className="shrink-0 rounded-full border border-[#E6DFD3] bg-[#F3ECE0]/70 px-3 py-1 text-xs font-semibold text-[#2A443E] transition hover:border-[#0A2E28] hover:bg-white hover:text-[#0A2E28]"
                >
                  {term}
                </Link>
              ))}
            </div>

            {/* Editorial Trust Footnote */}
            <div className="mt-7 grid grid-cols-3 gap-3 border-t border-[#E6DFD3] pt-5 text-xs">
              <div>
                <div className="font-mono-price text-base font-bold text-[#0A2E28] sm:text-lg">
                  {shops.length > 0 ? `${shops.length}+` : "UK"}
                </div>
                <div className="text-[11px] font-medium text-[#5B7069]">Verified UK Shops</div>
              </div>
              <div>
                <div className="font-mono-price text-base font-bold text-[#0A2E28] sm:text-lg">
                  0–5°C
                </div>
                <div className="text-[11px] font-medium text-[#5B7069]">Gel-Pack Cold Chain</div>
              </div>
              <div>
                <div className="font-mono-price text-base font-bold text-[#0A2E28] sm:text-lg">
                  £60+
                </div>
                <div className="text-[11px] font-medium text-[#5B7069]">Free UK Delivery</div>
              </div>
            </div>
          </div>

          {/* Right Sunlit Hero Editorial Photography Frame */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-[28px] border border-[#E6DFD3] bg-[#EFE7DA] shadow-editorial">
                <div className="relative aspect-[16/11] w-full sm:aspect-[16/11]">
                  <img
                    src="/rayvvin-editorial/hero-produce-spread.jpg"
                    alt="Fresh Nigerian Puna yams, plantains, ruby-red palm oil, scotch bonnets, garri, egusi and leafy greens in a sunlit UK kitchen"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A2E28]/55 via-transparent to-transparent" />

                  {/* Top-Right Cold-Chain Editorial Seal */}
                  <div className="absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-[#FBF8F2]/92 px-3 py-1.5 text-[11px] font-extrabold text-[#0A2E28] shadow-md backdrop-blur-md">
                    <Snowflake className="h-3.5 w-3.5 text-sky-700" />
                    <span>Next-Day Chilled UK</span>
                  </div>

                  {/* Bottom-Left Live Produce Spotlight Card */}
                  {heroSpotlight && (
                    <Link
                      href={`/products/${encodeURIComponent(heroSpotlight.handle)}`}
                      className="group absolute bottom-3.5 left-3.5 right-3.5 flex items-center gap-3 rounded-2xl border border-white/30 bg-[#FBF8F2]/94 p-2.5 shadow-lg backdrop-blur-md transition hover:bg-white sm:right-auto sm:max-w-xs"
                    >
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#E6DFD3] bg-[#F4EFE6]">
                        {heroSpotlight.thumbnail && (
                          <img
                            src={heroSpotlight.thumbnail}
                            alt={heroSpotlight.title}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#C9582B]">
                          Fresh in Stock · {heroSpotlight.storeName}
                        </div>
                        <div className="truncate font-editorial text-sm font-semibold text-[#0A2E28]">
                          {heroSpotlight.title}
                        </div>
                        <div className="font-mono-price text-xs font-bold text-[#1F6E5C]">
                          {formatGbpPence(heroSpotlight.pricePence)}
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#0A2E28] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  )}
                </div>
              </div>

              {/* Quiet UK Neighbourhood Hubs Strip beneath hero photo */}
              <div className="no-scrollbar mt-3.5 flex flex-nowrap items-center gap-2 overflow-x-auto pb-1">
                <span className="shrink-0 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#7A8D86]">
                  UK Hubs:
                </span>
                {UK_BOROUGH_HUBS.map((hub) => (
                  <Link
                    key={hub.label}
                    href={`/stores?q=${encodeURIComponent(hub.query)}`}
                    className="shrink-0 rounded-full border border-[#E6DFD3] bg-white px-3 py-1 text-[11px] font-semibold text-[#3A544D] transition hover:border-[#C9582B] hover:text-[#C9582B]"
                  >
                    {hub.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          2. VISUAL PHOTOGRAPHIC AISLES RAIL
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#C9582B]">
              CURATED PANTRY AISLES
            </div>
            <h2 className="font-editorial mt-1.5 text-2xl font-semibold tracking-tight text-[#0A2E28] sm:text-3xl">
              Walk Britain&apos;s African <span className="italic font-normal">Market Aisles</span>
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-extrabold text-[#0A2E28] underline-offset-4 hover:text-[#C9582B] hover:underline"
          >
            All Aisles <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="no-scrollbar -mx-4 flex gap-3.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-44 w-44 shrink-0 animate-pulse rounded-[22px] bg-[#EFE7DA] sm:w-auto"
                />
              ))
            : categories.slice(0, 6).map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${encodeURIComponent(cat.id)}`}
                  className="group relative h-44 w-44 shrink-0 overflow-hidden rounded-[22px] border border-[#E6DFD3] bg-[#0A2E28] shadow-card-warm transition duration-300 hover:-translate-y-1 hover:shadow-editorial sm:h-48 sm:w-auto"
                >
                  <img
                    src={aislePhotos[cat.id]}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07241F]/90 via-[#07241F]/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                    <div className="font-editorial text-base font-semibold leading-tight">
                      {cat.name}
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-[#CFE3DC]">
                      {cat.productCount} {cat.productCount === 1 ? "item" : "items"} →
                    </div>
                  </div>
                </Link>
              ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          3. TONIGHT'S TABLE — EDITORIAL CULINARY PHOTOGRAPHY TRIO
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#1F6E5C]">
              COOK FROM SCRATCH IN THE UK
            </div>
            <h2 className="font-editorial mt-1.5 text-2xl font-semibold tracking-tight text-[#0A2E28] sm:text-4xl">
              What&apos;s on the table <span className="italic font-normal">this weekend?</span>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#5B7069]">
            One-tap ingredient baskets curated from London, Manchester, Birmingham &amp; nationwide
            African grocers.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {COOKING_STORIES.map((story) => (
            <Link
              key={story.title}
              href={`/products?q=${encodeURIComponent(story.query)}`}
              className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[28px] border border-[#E6DFD3] bg-[#0A2E28] shadow-card-warm transition duration-500 hover:-translate-y-1 hover:shadow-editorial sm:min-h-[390px]"
            >
              <img
                src={story.image}
                alt={story.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061F1B]/95 via-[#061F1B]/45 to-transparent" />

              <div className="relative z-10 p-6 text-white">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/12 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#F4D9B6] backdrop-blur-md">
                  <Sparkles className="h-3 w-3" /> {story.eyebrow}
                </div>
                <h3 className="font-editorial mt-3 text-2xl font-semibold leading-snug text-white">
                  {story.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#D7E6E0]">{story.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {story.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/12 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#F4B982] transition group-hover:translate-x-1">
                  Shop the Ingredients <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          4. CURATED UK PRODUCE SHELF (LIVE FILTERABLE)
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#C9582B]">
              FRESH ARRIVALS &amp; HOUSEHOLD STAPLES
            </div>
            <h2 className="font-editorial mt-1.5 text-2xl font-semibold tracking-tight text-[#0A2E28] sm:text-4xl">
              Popular Across <span className="italic font-normal">UK Kitchens</span>
            </h2>
          </div>

          {/* Cold-Chain Segmented Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-[#E6DFD3] bg-white p-1 shadow-xs">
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
                    ? "bg-[#0A2E28] text-white shadow-xs"
                    : "text-[#5B7069] hover:text-[#0A2E28]"
                }`}
              >
                {k === "chilled" && <Thermometer className="h-3 w-3" />}
                {k === "frozen" && <Snowflake className="h-3 w-3" />}
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Aisle Filter Rail */}
        <div className="no-scrollbar mb-7 flex gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedAisle("all")}
            className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-bold transition ${
              selectedAisle === "all"
                ? "border-[#C9582B] bg-[#C9582B] text-white"
                : "border-[#E6DFD3] bg-white text-[#2B4640] hover:border-[#0A2E28]"
            }`}
          >
            All Aisles
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedAisle(c.id)}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                selectedAisle === c.id
                  ? "border-[#C9582B] bg-[#C9582B] text-white"
                  : "border-[#E6DFD3] bg-white text-[#2B4640] hover:border-[#0A2E28]"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-72 animate-pulse rounded-[22px] border border-[#E6DFD3] bg-white"
              />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-[#E6DFD3] bg-white p-12 text-center shadow-card-warm">
            <p className="font-editorial text-xl font-semibold text-[#0A2E28]">
              No items in this exact temperature &amp; aisle filter yet.
            </p>
            <button
              onClick={() => {
                setSelectedAisle("all")
                setSelectedTemp("all")
              }}
              className="mt-4 rounded-full bg-[#0A2E28] px-6 py-2.5 text-xs font-bold text-white transition hover:bg-[#14473E]"
            >
              Show All UK Produce
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {filteredProducts.map((p) => (
              <ProduceCard key={p.id} product={p} />
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-[#0A2E28] bg-white px-8 py-3.5 text-sm font-extrabold text-[#0A2E28] shadow-xs transition hover:bg-[#0A2E28] hover:text-white"
          >
            Explore Full UK Catalogue ({products.length}+ items)
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          5. NEIGHBOURHOOD UK SHOPS — LIVE PRODUCE COLLAGE CARDS
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="mt-20 border-y border-[#E6DFD3] bg-[#F3ECE0]/65 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#1F6E5C]">
                HIGH-STREET &amp; SPECIALTY MERCHANTS
              </div>
              <h2 className="font-editorial mt-1.5 text-2xl font-semibold tracking-tight text-[#0A2E28] sm:text-4xl">
                Shop Direct from <span className="italic font-normal">UK Neighbourhood Stores</span>
              </h2>
            </div>
            <Link
              href="/stores"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-extrabold text-[#0A2E28] underline-offset-4 hover:text-[#C9582B] hover:underline"
            >
              All {shops.length} UK Shops <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredShops.map((shop) => {
              const collage = shopThumbCollages[shop.id] || []
              return (
                <Link
                  key={shop.id}
                  href={`/stores/${shop.id}`}
                  className="group flex flex-col overflow-hidden rounded-[24px] border border-[#E6DFD3] bg-white shadow-card-warm transition duration-300 hover:-translate-y-1 hover:border-[#C9BFA9] hover:shadow-editorial"
                >
                  {/* Mini Visual Storefront Collage Header */}
                  <div className="relative h-32 w-full overflow-hidden bg-[#EFE7DA]">
                    {collage.length >= 2 ? (
                      <div className="grid h-full w-full grid-cols-3 gap-0.5">
                        {[0, 1, 2].map((idx) => (
                          <img
                            key={idx}
                            src={
                              collage[idx] ||
                              shop.bannerUrl ||
                              "/rayvvin-editorial/editorial-uk-grocer.jpg"
                            }
                            alt=""
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        ))}
                      </div>
                    ) : (
                      <img
                        src={shop.bannerUrl || "/rayvvin-editorial/editorial-uk-grocer.jpg"}
                        alt={shop.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07241F]/65 via-transparent to-transparent" />

                    <div className="absolute right-3 top-3 flex items-center gap-1.5">
                      {shop.foodHygieneRating && shop.foodHygieneRating !== "na" && (
                        <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-[#0A2E28] shadow-xs">
                          FSA {shop.foodHygieneRating}
                        </span>
                      )}
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase backdrop-blur-md ${
                          shop.tradingStatus === "open"
                            ? "bg-[#0A2E28]/90 text-[#A7E6D0]"
                            : "bg-amber-900/90 text-amber-100"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            shop.tradingStatus === "open" ? "bg-[#52D1A6]" : "bg-amber-300"
                          }`}
                        />
                        {shop.tradingStatus}
                      </span>
                    </div>
                  </div>

                  {/* Overlapping Shop Emblem & Info */}
                  <div className="relative flex flex-1 flex-col p-5 pt-4">
                    <div className="flex items-start gap-3">
                      <div className="-mt-9 flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-white bg-[#F3ECE0] shadow-md">
                        {shop.logoUrl ? (
                          <img
                            src={shop.logoUrl}
                            alt={shop.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <Store className="h-6 w-6 text-[#1F6E5C]" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <h3 className="truncate font-editorial text-lg font-semibold text-[#0A2E28] transition group-hover:text-[#C9582B]">
                            {shop.name}
                          </h3>
                          {shop.isVerified && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1F6E5C]" />
                          )}
                        </div>
                        <p className="truncate text-xs text-[#5B7069]">
                          {SPECIALTY_LABELS[shop.specialty] || shop.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#0A2E28]">
                      <MapPin className="h-3.5 w-3.5 text-[#C9582B]" />
                      <span className="truncate">
                        {[shop.city, shop.postcode].filter(Boolean).join(" · ")}
                      </span>
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-[#F0EAE0] pt-3.5 text-xs">
                      <span className="font-semibold text-[#5B7069]">
                        {shop.productCount} produce items ·{" "}
                        {shop.deliveryModes.includes("click_collect")
                          ? "Courier & Collect"
                          : "UK Courier"}
                      </span>
                      <span className="font-extrabold text-[#C9582B] transition group-hover:translate-x-0.5">
                        Step Inside →
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          6. UK COLD-CHAIN PROMISE + ARCHITECTURAL PARTNER FEATURE
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="mb-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              icon: Store,
              title: "100% UK-Based Shops",
              sub: "London, Manchester, Birmingham, Lincoln & nationwide",
            },
            {
              icon: Snowflake,
              title: "Gel-Pack Cold Chain",
              sub: "Insulated liners for fresh ugu, bitterleaf, meats & fish",
            },
            {
              icon: Truck,
              title: "DPD, Royal Mail & Collect",
              sub: "Tracked next-day UK courier or free in-store pickup",
            },
            {
              icon: ShieldCheck,
              title: "Transparent £ GBP",
              sub: "Zero FX markups · Free UK shipping on baskets over £60",
            },
          ].map((b) => {
            const Icon = b.icon
            return (
              <div
                key={b.title}
                className="rounded-2xl border border-[#E6DFD3] bg-white p-5 shadow-card-warm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3ECE0] text-[#0A2E28]">
                  <Icon className="h-5 w-5 text-[#C9582B]" />
                </div>
                <div className="mt-3.5 font-editorial text-base font-semibold text-[#0A2E28]">
                  {b.title}
                </div>
                <div className="mt-1 text-xs leading-relaxed text-[#5B7069]">{b.sub}</div>
              </div>
            )
          })}
        </div>

        {/* Split Editorial Feature for UK African Grocery Owners */}
        <div className="overflow-hidden rounded-[32px] border border-[#183C36] bg-[#0A2E28] text-white shadow-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative min-h-[260px] lg:col-span-5 lg:min-h-[380px]">
              <img
                src="/rayvvin-editorial/editorial-uk-grocer.jpg"
                alt="Sunlit modern London African produce grocery interior with baskets of yams, plantains and greens"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7">
              <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#E8A35D]">
                FOR UK AFRICAN GROCERY OWNERS
              </div>
              <h2 className="font-editorial mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Bring your high-street shop to{" "}
                <span className="italic font-normal text-[#A7E6D0]">every diaspora table</span> in
                Britain.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#C2DCD3]">
                List your catalogue in £ GBP, print UK packing slips, dispatch via Royal Mail, DPD
                Chilled, or Click &amp; Collect, and receive automated UK Faster Payments payouts
                straight to your UK business bank account.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="https://vendor.rayvvin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C9582B] px-7 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-[#B24A21]"
                >
                  Open Merchant Studio <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  href="/stores"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/15"
                >
                  Browse Partner Shops <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
