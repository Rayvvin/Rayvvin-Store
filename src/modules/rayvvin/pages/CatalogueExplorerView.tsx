"use client"

import React, { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Search, SlidersHorizontal, Snowflake, Thermometer, X } from "lucide-react"
import { fetchMarketplaceSnapshot } from "../data"
import { StorefrontCategory, StorefrontProduct, StorefrontShop } from "../types"
import { ProduceCard } from "../components/ProduceCard"

export const CatalogueExplorerView: React.FC<{ initialCategorySlug?: string }> = ({
  initialCategorySlug,
}) => {
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(true)
  const [products, setProducts] = useState<StorefrontProduct[]>([])
  const [categories, setCategories] = useState<StorefrontCategory[]>([])
  const [shops, setShops] = useState<StorefrontShop[]>([])

  const [query, setQuery] = useState(searchParams?.get("q") || "")
  const [selectedCat, setSelectedCat] = useState(searchParams?.get("category") || "all")
  const [selectedShop, setSelectedShop] = useState(searchParams?.get("shop") || "all")
  const [selectedTemp, setSelectedTemp] = useState(searchParams?.get("temp") || "all")
  const [sortBy, setSortBy] = useState<"newest" | "price_asc" | "price_desc">("newest")

  useEffect(() => {
    setQuery(searchParams?.get("q") || "")
    const cParam = searchParams?.get("category")
    if (cParam) setSelectedCat(cParam)
    const tParam = searchParams?.get("temp")
    if (tParam) setSelectedTemp(tParam)
    const sParam = searchParams?.get("shop")
    if (sParam) setSelectedShop(sParam)
  }, [searchParams])

  useEffect(() => {
    fetchMarketplaceSnapshot()
      .then((snap) => {
        setProducts(snap.products)
        setCategories(snap.categories)
        setShops(snap.shops)
        if (initialCategorySlug) {
          const slug = decodeURIComponent(initialCategorySlug).toLowerCase()
          const matched = snap.categories.find(
            (c) => c.handle.toLowerCase() === slug || c.name.toLowerCase() === slug
          )
          if (matched) setSelectedCat(matched.id)
        }
      })
      .finally(() => setLoading(false))
  }, [initialCategorySlug])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = products.filter((p) => {
      if (selectedCat !== "all" && !p.categories.some((c) => c.id === selectedCat)) return false
      if (selectedShop !== "all" && p.storeId !== selectedShop) return false
      if (selectedTemp !== "all" && p.storageType !== selectedTemp) return false
      if (q) {
        const hay = `${p.title} ${p.subtitle} ${p.brand} ${p.storeName} ${p.categories
          .map((c) => c.name)
          .join(" ")}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })

    if (sortBy === "price_asc") return [...list].sort((a, b) => a.pricePence - b.pricePence)
    if (sortBy === "price_desc") return [...list].sort((a, b) => b.pricePence - a.pricePence)
    return list
  }, [products, query, selectedCat, selectedShop, selectedTemp, sortBy])

  const resetAll = () => {
    setQuery("")
    setSelectedCat("all")
    setSelectedShop("all")
    setSelectedTemp("all")
    setSortBy("newest")
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#2C7865]">
            RAYVVIN UK PRODUCE AISLES
          </div>
          <h1 className="font-editorial mt-1 text-3xl font-semibold text-[#09322C] sm:text-4xl">
            Shop Authentic African Groceries
          </h1>
          <p className="mt-1 text-sm text-[#566B65]">
            {loading ? "Loading UK produce…" : `${visible.length} item(s) available in £ GBP`}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#566B65]" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="rounded-xl border border-[#DEE6E1] bg-white px-3.5 py-2 text-xs font-bold text-[#09322C] outline-none focus:border-[#2C7865]"
          >
            <option value="newest">Featured &amp; Fresh</option>
            <option value="price_asc">Price: Low to High (£)</option>
            <option value="price_desc">Price: High to Low (£)</option>
          </select>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mb-8 space-y-4 rounded-2xl border border-[#DEE6E1] bg-white p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#566B65]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search yams, garri, palm oil, fish, spices, brand…"
              className="w-full rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] py-2.5 pl-10 pr-8 text-sm outline-none focus:border-[#2C7865]"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-2.5 text-[#566B65]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <select
            value={selectedCat}
            onChange={(e) => setSelectedCat(e.target.value)}
            className="rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-bold md:col-span-3"
          >
            <option value="all">All Aisles</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.productCount})
              </option>
            ))}
          </select>

          <select
            value={selectedShop}
            onChange={(e) => setSelectedShop(e.target.value)}
            className="rounded-xl border border-[#DEE6E1] bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-bold md:col-span-4"
          >
            <option value="all">All UK Partner Shops</option>
            {shops.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.city})
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DEE6E1] pt-3">
          <div className="flex flex-wrap gap-2">
            {[
              ["all", "All Temperatures"],
              ["ambient", "Ambient Pantry"],
              ["chilled", "Chilled 0–5°C"],
              ["frozen", "Frozen -18°C"],
            ].map(([k, lbl]) => (
              <button
                key={k}
                onClick={() => setSelectedTemp(k)}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold transition ${
                  selectedTemp === k
                    ? "bg-[#09322C] text-white"
                    : "bg-[#F1F4F1] text-[#09322C] hover:bg-[#E7F4EF]"
                }`}
              >
                {k === "chilled" && <Thermometer className="h-3 w-3" />}
                {k === "frozen" && <Snowflake className="h-3 w-3" />}
                {lbl}
              </button>
            ))}
          </div>

          {(query || selectedCat !== "all" || selectedShop !== "all" || selectedTemp !== "all") && (
            <button
              onClick={resetAll}
              className="text-xs font-bold text-[#D96B27] hover:underline"
            >
              Reset all filters
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="h-72 animate-pulse rounded-2xl bg-white border border-[#DEE6E1]" />
          ))}
        </div>
      ) : visible.length === 0 ? (
        <div className="rounded-3xl border border-[#DEE6E1] bg-white p-14 text-center">
          <h3 className="font-editorial text-xl font-semibold">No UK produce matched your search</h3>
          <p className="mt-2 text-sm text-[#566B65]">
            Try clearing your temperature, aisle, or shop filters.
          </p>
          <button
            onClick={resetAll}
            className="mt-5 rounded-full bg-[#09322C] px-6 py-2.5 text-xs font-bold text-white"
          >
            View All UK Produce
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {visible.map((p) => (
            <ProduceCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}
