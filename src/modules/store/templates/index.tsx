"use client"

import { StoreGetProductsParams } from "@medusajs/medusa"
import InfiniteProducts from "@modules/products/components/infinite-products"
import RefinementList from "@modules/store/components/refinement-list"
import { useState } from "react"
import CategoriesCarousel from "@modules/home/components/categories-carousel"
import { motion } from "framer-motion"

const StoreTemplate = () => {
  const [params, setParams] = useState<StoreGetProductsParams>({})

  return (
    <div className="bg-[#fcfcfc] min-h-screen pb-16">
      {/* Immersive Store Hero Banner Section */}
      <div className="bg-gradient-to-br from-[#F5FBF9] via-[#FFFFFF] to-[#EAF6F3] border-b border-neutral-100 py-12 px-6 sm:px-8 relative overflow-hidden">
        {/* Decorative backdrop mesh */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#3D8B7A]/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-neutral-200/20 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#3D8B7A]/10 border border-[#3D8B7A]/20 rounded-full text-[10px] font-bold text-[#3D8B7A] uppercase tracking-wider">
              <span>Rayvvin Verified Stores</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-neutral-800 tracking-tight leading-none">
              The Rayvvin <span className="text-[#3D8B7A]">Storefront</span>
            </h1>
            <p className="text-sm sm:text-base text-neutral-500 max-w-xl leading-relaxed">
              Discover authentic premium products directly from our network of verified local vendors and regional markets. Secure checkout, fast dispatch, and quality guaranteed.
            </p>
          </div>

          {/* Secure Trust Grid Badges */}
          <div className="grid grid-cols-2 gap-4 w-full sm:w-auto flex-shrink-0">
            <div className="bg-white/80 backdrop-blur-sm border border-neutral-100/60 p-4 rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.01)] flex flex-col justify-between min-w-[140px] sm:min-w-[150px]">
              <span className="text-xl sm:text-2xl font-black text-neutral-800">120+</span>
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mt-1">Verified Sellers</span>
            </div>
            <div className="bg-white/80 backdrop-blur-sm border border-neutral-100/60 p-4 rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.01)] flex flex-col justify-between min-w-[140px] sm:min-w-[150px]">
              <span className="text-xl sm:text-2xl font-black text-neutral-800">24h</span>
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mt-1">Avg. Dispatch</span>
            </div>
            <div className="bg-white/80 backdrop-blur-sm border border-neutral-100/60 p-4 rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.01)] flex flex-col justify-between min-w-[140px] sm:min-w-[150px]">
              <span className="text-xl sm:text-2xl font-black text-neutral-800">100%</span>
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mt-1">Secure Checkout</span>
            </div>
            <div className="bg-white/80 backdrop-blur-sm border border-neutral-100/60 p-4 rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.01)] flex flex-col justify-between min-w-[140px] sm:min-w-[150px]">
              <span className="text-xl sm:text-2xl font-black text-neutral-800">4.8★</span>
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mt-1">Customer Rating</span>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Horizontal Carousel Selector */}
      <CategoriesCarousel title={' '} />

      {/* Main Content Layout Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col lg:flex-row gap-8 items-start mt-4"
        >
          {/* Sleek, sticky left filter panel */}
          <div className="w-full lg:w-72 flex-shrink-0 lg:sticky lg:top-28">
            <RefinementList refinementList={params} setRefinementList={setParams} />
          </div>

          {/* Clean product list breathing on the main background */}
          <div className="w-full flex-grow">
            <InfiniteProducts params={params} />
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default StoreTemplate
