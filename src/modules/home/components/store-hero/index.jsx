"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const StoreHero = ({ store }) => {
  // Select a banner image based on the store name or default to a premium one
  const bannerImage = store?.metadata?.cover || "/rayvvin_pngs/banner8.jpg"

  return (
    <div className="relative w-full h-[220px] sm:h-[280px] md:h-[340px] overflow-hidden bg-neutral-900">
      {/* Background Image with blur-up or scale animation */}
      <motion.div 
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1.0, opacity: 0.7 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0"
      >
        <Image
          src={bannerImage}
          alt={store?.name || "Store Banner"}
          fill
          className="object-cover"
          priority
          unoptimized
        />
      </motion.div>

      {/* Modern gradient overlays for maximum contrast and depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#fcfcfc] via-neutral-950/10 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/20 via-transparent to-neutral-950/20" />

      {/* Subtle details overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-transparent to-neutral-950/30" />

      {/* Floating tag inside cover */}
      <div className="absolute bottom-[130px] right-6 md:bottom-[150px] md:right-8 z-10 hidden sm:block">
        <span className="backdrop-blur-md bg-white/10 border border-white/20 text-neutral-800 text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider">
          Verified Partner Store
        </span>
      </div>
    </div>
  )
}

export default StoreHero
