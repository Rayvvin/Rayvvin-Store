"use client"

import React, { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Snowflake,
  Store,
  Thermometer,
  Truck,
} from "lucide-react"
import {
  fetchMarketplaceSnapshot,
  fetchProductGalleryUrls,
  formatGbpPence,
  ORIGIN_NAMES,
} from "../data"
import { StorefrontProduct, StorefrontVariant } from "../types"
import { useRayvvinStore } from "../context/RayvvinStoreContext"
import { ProduceCard } from "../components/ProduceCard"

export const ProductDetailView: React.FC<{ handle: string }> = ({ handle }) => {
  const { addItem, setBasketOpen } = useRayvvinStore()
  const [loading, setLoading] = useState(true)
  const [product, setProduct] = useState<StorefrontProduct | null>(null)
  const [related, setRelated] = useState<StorefrontProduct[]>([])
  const [gallery, setGallery] = useState<string[]>([])
  const [activeImg, setActiveImg] = useState("")
  const [selectedVariant, setSelectedVariant] = useState<StorefrontVariant | null>(null)
  const [qty, setQty] = useState(1)

  useEffect(() => {
    const cleanHandle = decodeURIComponent(handle).toLowerCase()
    setLoading(true)
    fetchMarketplaceSnapshot()
      .then(async (snap) => {
        const found = snap.products.find(
          (p) => p.handle.toLowerCase() === cleanHandle || p.id.toLowerCase() === cleanHandle
        )
        if (!found) {
          setProduct(null)
          return
        }
        setProduct(found)
        const defVar = found.variants.find((v) => v.pricePence > 0) || found.variants[0] || null
        setSelectedVariant(defVar)

        const extraImgs = await fetchProductGalleryUrls(found.id)
        const merged = Array.from(new Set([found.thumbnail, ...extraImgs].filter(Boolean)))
        setGallery(merged)
        setActiveImg(merged[0] || "")

        const rel = snap.products
          .filter(
            (p) =>
              p.id !== found.id &&
              (p.storeId === found.storeId ||
                p.categories.some((c) => found.categories.some((fc) => fc.id === c.id)))
          )
          .slice(0, 4)
        setRelated(rel)
      })
      .finally(() => setLoading(false))
  }, [handle])

  const unitPrice = useMemo(
    () => selectedVariant?.pricePence || product?.pricePence || 0,
    [selectedVariant, product]
  )

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#566B65]">
        Loading UK produce details…
      </div>
    )
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-editorial text-2xl font-semibold">Produce item not found</h1>
        <p className="mt-2 text-sm text-[#566B65]">
          This listing may have sold out or been archived by the UK shop.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex rounded-full bg-[#09322C] px-6 py-2.5 text-xs font-bold text-white"
        >
          Back to UK Aisles
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/products"
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#566B65] hover:text-[#09322C]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to UK Aisles
      </Link>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Gallery */}
        <div className="lg:col-span-6">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-[#DEE6E1] bg-[#F1F4F1]">
            {activeImg ? (
              <img
                src={activeImg}
                alt={product.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-[#8FA8A0]">
                Rayvvin UK Produce
              </div>
            )}
          </div>
          {gallery.length > 1 && (
            <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
              {gallery.map((url) => (
                <button
                  key={url}
                  onClick={() => setActiveImg(url)}
                  className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                    activeImg === url ? "border-[#2C7865]" : "border-[#DEE6E1]"
                  }`}
                >
                  <img src={url} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Details & Buy Box */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            {product.categories.map((c) => (
              <Link
                key={c.id}
                href={`/products?category=${c.id}`}
                className="rounded-full bg-[#E7F4EF] px-3 py-1 text-[11px] font-bold text-[#09322C]"
              >
                {c.name}
              </Link>
            ))}
            {product.storageType === "chilled" && (
              <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-3 py-1 text-[11px] font-bold text-sky-800">
                <Thermometer className="h-3 w-3" /> Chilled 0–5°C
              </span>
            )}
            {product.storageType === "frozen" && (
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-100 px-3 py-1 text-[11px] font-bold text-indigo-800">
                <Snowflake className="h-3 w-3" /> Frozen -18°C
              </span>
            )}
          </div>

          <h1 className="font-editorial mt-3 text-3xl font-semibold text-[#09322C] sm:text-4xl">
            {product.title}
          </h1>
          {product.subtitle && (
            <p className="mt-1 text-sm text-[#566B65]">{product.subtitle}</p>
          )}

          {/* Shop Provenance Pill */}
          <Link
            href={product.storeId ? `/stores/${product.storeId}` : "/stores"}
            className="mt-4 flex items-center justify-between rounded-2xl border border-[#DEE6E1] bg-white p-3.5 transition hover:border-[#2C7865]"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7F4EF] text-[#2C7865]">
                <Store className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-sm font-extrabold text-[#09322C]">
                  {product.storeName}
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#2C7865]" />
                </div>
                <div className="flex items-center gap-1 text-xs text-[#566B65]">
                  <MapPin className="h-3 w-3" />
                  {product.storeLocation}
                </div>
              </div>
            </div>
            <span className="text-xs font-extrabold text-[#2C7865]">Visit Shop →</span>
          </Link>

          {/* Price */}
          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-[#09322C]">
              {formatGbpPence(unitPrice)}
            </span>
            <span className="text-xs font-semibold text-[#566B65]">
              GBP · Incl. UK VAT where applicable
            </span>
          </div>

          {/* Multi-Pack Variant Selector */}
          {product.variants.length > 0 && (
            <div className="mt-5">
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#566B65]">
                Select Pack Size
              </div>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => {
                  const active = selectedVariant?.id === v.id
                  return (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariant(v)}
                      className={`rounded-xl border px-4 py-2.5 text-left transition ${
                        active
                          ? "border-[#09322C] bg-[#09322C] text-white"
                          : "border-[#DEE6E1] bg-white text-[#09322C] hover:border-[#2C7865]"
                      }`}
                    >
                      <div className="text-xs font-bold">{v.title}</div>
                      <div
                        className={`text-xs font-extrabold ${
                          active ? "text-[#9EE0C9]" : "text-[#2C7865]"
                        }`}
                      >
                        {formatGbpPence(v.pricePence)}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Quantity + Add to Basket */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <div className="inline-flex items-center justify-between rounded-full border border-[#DEE6E1] bg-white px-2">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-3 text-[#09322C] hover:text-[#2C7865]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm font-extrabold">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(30, q + 1))}
                className="p-3 text-[#09322C] hover:text-[#2C7865]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              disabled={!product.inStock}
              onClick={() => {
                addItem(product, selectedVariant || undefined, qty)
                setBasketOpen(true)
              }}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#09322C] px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#124A42] disabled:opacity-50"
            >
              <ShoppingBag className="h-4 w-4 text-[#9EE0C9]" />
              <span>
                {product.inStock
                  ? `Add to UK Basket — ${formatGbpPence(unitPrice * qty)}`
                  : "Currently Out of Stock"}
              </span>
            </button>
          </div>

          {/* Description & UK Food Compliance Specs */}
          {product.description && (
            <div className="mt-7 border-t border-[#DEE6E1] pt-5">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#566B65]">
                About This Produce
              </h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#3E5851]">
                {product.description}
              </p>
            </div>
          )}

          <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-[#DEE6E1] bg-white p-4 text-xs">
            <div>
              <div className="text-[#566B65]">Origin</div>
              <div className="mt-0.5 font-bold">
                {ORIGIN_NAMES[product.originCountry] || product.originCountry}
              </div>
            </div>
            <div>
              <div className="text-[#566B65]">Storage Handling</div>
              <div className="mt-0.5 font-bold capitalize">{product.storageType}</div>
            </div>
            {product.weightGrams && (
              <div>
                <div className="text-[#566B65]">Weight</div>
                <div className="mt-0.5 font-bold">{product.weightGrams}g</div>
              </div>
            )}
            {product.shelfLife && (
              <div>
                <div className="text-[#566B65]">Shelf Life</div>
                <div className="mt-0.5 font-bold">{product.shelfLife}</div>
              </div>
            )}
          </div>

          {product.allergens && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <div>
                <span className="font-bold">UK Allergen Info (Natasha&apos;s Law): </span>
                {product.allergens}
              </div>
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-4 text-xs text-[#566B65]">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-4 w-4 text-[#2C7865]" /> Royal Mail / DPD UK Dispatch
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#2C7865]" /> Protected GBP Checkout
            </span>
          </div>
        </div>
      </div>

      {/* Related UK Produce */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-[#DEE6E1] pt-12">
          <h2 className="font-editorial mb-6 text-2xl font-semibold text-[#09322C]">
            More From This Shop &amp; Aisle
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {related.map((p) => (
              <ProduceCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Sticky Mobile Quick-Add Bar above Mobile Bottom Nav */}
      {product.inStock && (
        <div className="fixed inset-x-0 bottom-[60px] z-30 border-t border-[#DEE6E1] bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-md md:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="truncate text-xs font-bold text-[#09322C]">{product.title}</div>
              <div className="text-sm font-extrabold text-[#2C7865]">
                {formatGbpPence(unitPrice * qty)}
              </div>
            </div>
            <button
              onClick={() => {
                addItem(product, selectedVariant || undefined, qty)
                setBasketOpen(true)
              }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#09322C] px-5 py-2.5 text-xs font-extrabold text-white"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#9EE0C9]" />
              Add ({qty})
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
