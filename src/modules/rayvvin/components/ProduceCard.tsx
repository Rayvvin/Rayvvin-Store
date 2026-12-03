"use client"

import React from "react"
import Link from "next/link"
import { Minus, Plus, Snowflake, Store, Thermometer } from "lucide-react"
import { StorefrontProduct } from "../types"
import { formatGbpPence, ORIGIN_NAMES } from "../data"
import { useRayvvinStore } from "../context/RayvvinStoreContext"

export const ProduceCard: React.FC<{ product: StorefrontProduct }> = ({ product }) => {
  const { items, addItem, updateQty } = useRayvvinStore()
  const primaryVariant =
    product.variants.find((v) => v.pricePence > 0) || product.variants[0]
  const existingLine = primaryVariant
    ? items.find((i) => i.variantId === primaryVariant.id)
    : undefined

  return (
    <div className="group flex flex-col overflow-hidden rounded-[22px] border border-[#E6DFD3] bg-white shadow-card-warm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9BFA9] hover:shadow-editorial">
      {/* Lush Warm-Bone Photo Frame */}
      <div className="relative aspect-[4/4] w-full overflow-hidden bg-[#F4EFE6] sm:aspect-[5/4]">
        <Link
          href={`/products/${encodeURIComponent(product.handle)}`}
          className="block h-full w-full"
        >
          {product.thumbnail ? (
            <img
              src={product.thumbnail}
              alt={product.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
            />
          ) : (
            <img
              src="/rayvvin-editorial/editorial-spices-pantry.jpg"
              alt={product.title}
              loading="lazy"
              className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105"
            />
          )}
        </Link>

        {/* Subtle Top Editorial Badges */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-wrap gap-1.5">
          {product.storageType === "chilled" && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/92 px-2.5 py-1 text-[10px] font-bold text-sky-900 shadow-sm backdrop-blur-md">
              <Thermometer className="h-3 w-3 text-sky-600" /> Chilled
            </span>
          )}
          {product.storageType === "frozen" && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/92 px-2.5 py-1 text-[10px] font-bold text-indigo-900 shadow-sm backdrop-blur-md">
              <Snowflake className="h-3 w-3 text-indigo-600" /> Frozen
            </span>
          )}
          {product.dietaryTags.includes("Halal") && (
            <span className="rounded-full bg-[#0A2E28]/90 px-2.5 py-1 text-[10px] font-bold text-[#A7E6D0] backdrop-blur-md">
              Halal
            </span>
          )}
        </div>

        {/* Floating Pack Sizes Chip */}
        {product.variants.length > 1 && (
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full bg-[#FBF8F2]/92 px-2.5 py-0.5 text-[10px] font-bold text-[#0A2E28] shadow-sm backdrop-blur-md">
            {product.variants.length} pack sizes
          </span>
        )}
      </div>

      {/* Editorial Body */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <Link
          href={product.storeId ? `/stores/${product.storeId}` : "/stores"}
          className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#1F6E5C] hover:text-[#C9582B]"
        >
          <Store className="h-3 w-3 shrink-0" />
          <span className="truncate">{product.storeName}</span>
        </Link>

        <Link
          href={`/products/${encodeURIComponent(product.handle)}`}
          className="mt-1.5 line-clamp-2 font-editorial text-[15px] font-semibold leading-snug text-[#0A2E28] transition group-hover:text-[#C9582B] sm:text-base"
        >
          {product.title}
        </Link>

        <div className="mt-1 text-[11px] font-medium text-[#6B7E77]">
          {[
            product.packSize || (product.weightGrams ? `${product.weightGrams}g` : ""),
            ORIGIN_NAMES[product.originCountry] || "",
          ]
            .filter(Boolean)
            .join(" · ") || "UK Dispatched"}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#F0EAE0] pt-3.5">
          <div className="min-w-0">
            <div className="font-mono-price text-[15px] font-bold tracking-tight text-[#0A2E28] sm:text-base">
              {formatGbpPence(product.pricePence)}
            </div>
            {!product.inStock && (
              <span className="text-[10px] font-bold text-rose-600">Out of stock</span>
            )}
          </div>

          {product.inStock &&
            primaryVariant &&
            (existingLine ? (
              <div className="inline-flex shrink-0 items-center rounded-full bg-[#0A2E28] text-white shadow-sm">
                <button
                  onClick={() => updateQty(primaryVariant.id, existingLine.quantity - 1)}
                  className="px-2.5 py-1.5 transition hover:text-[#A7E6D0]"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="font-mono-price px-1 text-xs font-bold">
                  {existingLine.quantity}
                </span>
                <button
                  onClick={() => updateQty(primaryVariant.id, existingLine.quantity + 1)}
                  className="px-2.5 py-1.5 transition hover:text-[#A7E6D0]"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => addItem(product, primaryVariant, 1)}
                className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-full border border-[#DFD7C9] bg-[#F7F2E8] px-3.5 py-1.5 text-xs font-extrabold text-[#0A2E28] transition hover:border-[#0A2E28] hover:bg-[#0A2E28] hover:text-white"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add</span>
              </button>
            ))}
        </div>
      </div>
    </div>
  )
}
