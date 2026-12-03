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
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-[#DEE6E1] bg-white transition duration-200 hover:-translate-y-0.5 hover:border-[#2C7865]/60 hover:shadow-elevated">
      <Link
        href={`/products/${encodeURIComponent(product.handle)}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1F4F1]"
      >
        {product.thumbnail ? (
          <img
            src={product.thumbnail}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs font-semibold text-[#8FA8A0]">
            Rayvvin UK Produce
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute left-2.5 top-2.5 flex flex-wrap gap-1.5">
          {product.storageType === "chilled" && (
            <span className="inline-flex items-center gap-1 rounded-full bg-sky-600/95 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-xs">
              <Thermometer className="h-3 w-3" /> Chilled 0–5°C
            </span>
          )}
          {product.storageType === "frozen" && (
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-600/95 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-xs">
              <Snowflake className="h-3 w-3" /> Frozen -18°C
            </span>
          )}
          {product.dietaryTags.includes("Halal") && (
            <span className="rounded-full bg-[#09322C]/90 px-2.5 py-0.5 text-[10px] font-bold text-[#9EE0C9]">
              Halal
            </span>
          )}
        </div>

        {product.variants.length > 1 && (
          <span className="absolute bottom-2.5 right-2.5 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold text-[#09322C] shadow-xs">
            {product.variants.length} pack sizes
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <Link
          href={product.storeId ? `/stores/${product.storeId}` : "/stores"}
          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2C7865] hover:underline"
        >
          <Store className="h-3 w-3 shrink-0" />
          <span className="truncate">{product.storeName}</span>
        </Link>

        <Link
          href={`/products/${encodeURIComponent(product.handle)}`}
          className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-[#09322C] group-hover:text-[#2C7865]"
        >
          {product.title}
        </Link>

        <div className="mt-1 text-[11px] text-[#566B65]">
          {[
            product.packSize || (product.weightGrams ? `${product.weightGrams}g` : ""),
            ORIGIN_NAMES[product.originCountry] || "",
          ]
            .filter(Boolean)
            .join(" · ") || "UK Dispatched"}
        </div>

        <div className="mt-auto flex items-center justify-between gap-1.5 pt-3">
          <div className="min-w-0">
            <div className="text-sm font-extrabold text-[#09322C] sm:text-base">
              {formatGbpPence(product.pricePence)}
            </div>
            {!product.inStock && (
              <span className="text-[10px] font-bold text-rose-600">Out of stock</span>
            )}
          </div>

          {product.inStock && primaryVariant && (
            existingLine ? (
              <div className="inline-flex shrink-0 items-center rounded-full bg-[#09322C] text-white">
                <button
                  onClick={() => updateQty(primaryVariant.id, existingLine.quantity - 1)}
                  className="px-2 py-1.5 hover:text-[#9EE0C9] sm:px-2.5"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="px-1 text-xs font-extrabold">{existingLine.quantity}</span>
                <button
                  onClick={() => updateQty(primaryVariant.id, existingLine.quantity + 1)}
                  className="px-2 py-1.5 hover:text-[#9EE0C9] sm:px-2.5"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => addItem(product, primaryVariant, 1)}
                className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-full bg-[#E7F4EF] px-3 py-1.5 text-xs font-extrabold text-[#09322C] transition hover:bg-[#09322C] hover:text-white sm:px-3.5"
              >
                <Plus className="h-3.5 w-3.5" /> Add
              </button>
            )
          )}
        </div>
      </div>
    </div>
  )
}
