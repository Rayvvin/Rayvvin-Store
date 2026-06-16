"use client"

import { useFeaturedProductsQuery } from "@lib/hooks/use-layout-data"
import { BiPackage, BiCategory, BiTrendingUp, BiTrophy } from "react-icons/bi"
import { useEffect, useState, useMemo } from "react"
import Image from "next/image"
import InfoCard from "./infoCard"
import StarRatingComponent from "react-star-rating-component"

const InfoCards = (props) => {
  const { data } = useFeaturedProductsQuery({ limit: 4 })
  const { store, storeCategories } = props

  // Curated theme colors for the metrics/icons
  const colors = useMemo(() => ["#3D8B7A", "#4A90E2", "#E28B00", "#9013FE"], [])

  // Store Metrics
  const metrics = useMemo(() => {
    return {
      title: "Store Metrics",
      fields: [
        {
          id: "Avg. Delivery Time",
          name: "Avg. Del. Time",
          icon: BiPackage,
          value: "Within 24 Hours",
        },
        {
          id: "Categories",
          name: "Categories",
          icon: BiCategory,
          value: storeCategories && storeCategories.length > 0
            ? storeCategories.map((ct) => ct.name).slice(0, 3).join(", ")
            : "General Shop",
        },
        {
          id: "Top-Selling Products",
          name: "Top-Selling",
          icon: BiTrendingUp,
          value: "Popular Items Available",
        },
        {
          id: "Satisfaction Rate",
          name: "Satisfaction Rate",
          icon: BiTrophy,
          value: (
            <div className="flex items-center justify-center md:justify-start mt-0.5 text-amber-400">
              <StarRatingComponent
                name="rate2"
                editing={false}
                starCount={5}
                value={4}
                renderStarIcon={() => <span className="text-sm">★</span>}
                starColor={"#FFB447"}
              />
            </div>
          ),
        },
      ],
    }
  }, [storeCategories])

  const storeLogo = store?.logo || `/rayvvin_pngs/store_banners/${store?.name?.toLowerCase() || "default"}.jpg`

  return (
    <div className="w-full relative z-20">
      <div className="content-container px-4 md:px-8">
        
        {/* Header Profile Section */}
        <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 sm:gap-6 mb-8 text-center sm:text-left">
          
          {/* Overlapping Logo */}
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full border-4 border-white bg-white shadow-md overflow-hidden flex-shrink-0">
            <Image
              src={storeLogo}
              alt={store?.name || "Store Logo"}
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          {/* Store Info Details */}
          <div className="flex flex-col gap-y-1 pb-2">
            <h1 className="text-xl md:text-3xl font-black text-neutral-800 tracking-tight leading-none">
              {store?.name || "Rayvvin Partner"}
            </h1>
            <p className="text-xs md:text-sm text-neutral-500 font-semibold">
              {store?.metadata?.market?.state || "Rayvvin Verified"} • {store?.metadata?.market?.market_name || "Merchant"}
            </p>
          </div>

        </div>

        {/* Metrics Grid */}
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.fields.map((metric, idx) => (
            <li key={metric.id}>
              <InfoCard region={metric} color={colors[idx % colors.length]} />
            </li>
          ))}
        </ul>

      </div>
    </div>
  )
}

export default InfoCards
