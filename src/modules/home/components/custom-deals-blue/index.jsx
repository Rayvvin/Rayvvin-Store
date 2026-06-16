"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

const CustomDealsBlue = () => {
  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-br from-[#0B2530] via-[#0E3546] to-[#05141D] text-white py-16 md:py-24">
      {/* Dynamic background light trails */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#3D8B7A]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#163f53]/30 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left text column */}
        <div className="lg:col-span-7 space-y-6">
          <span className="inline-block text-xs font-bold text-[#4CA6A4] tracking-widest uppercase mb-1 px-3 py-1 bg-[#4CA6A4]/10 rounded-full">
            Premium Experience
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Elevate Your Shopping with the Rayvvin App
          </h2>
          <p className="text-neutral-300 text-sm md:text-base max-w-lg leading-relaxed">
            Get instant push notifications for fresh grocery restocks, track your orders in real-time, and experience lightning-fast checkout with our native mobile app.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <Link 
              href="#" 
              className="flex items-center gap-3 bg-white hover:bg-neutral-100 text-neutral-900 px-6 py-3 rounded-2xl font-bold shadow-lg transition-all duration-300"
            >
              <svg className="w-6 h-6 fill-current text-black" viewBox="0 0 24 24">
                <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 22c-1.34.05-1.77-.77-3.29-.77-1.53 0-2 .74-3.27.79-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.22.67-2.94 1.52-.64.74-1.2 1.88-1.05 3 .95.07 2.1-.53 3-1.46z"/>
              </svg>
              <div className="text-left leading-tight">
                <span className="block text-[10px] font-normal text-neutral-500">Download on the</span>
                App Store
              </div>
            </Link>
            <Link 
              href="#" 
              className="flex items-center gap-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white px-6 py-3 rounded-2xl font-bold shadow-lg transition-all duration-300"
            >
              <svg className="w-6 h-6 fill-current text-[#4CA6A4]" viewBox="0 0 24 24">
                <path d="M3 5.27v13.46c0 .82.67 1.49 1.49 1.49.27 0 .54-.07.78-.22l12.87-7.72c.54-.32.54-1.12 0-1.44L5.27 3.12c-.24-.15-.51-.22-.78-.22C3.67 2.9 3 3.57 3 4.39v.88zm13.12 6.73L5.05 16.89V7.11l11.07 4.89z"/>
              </svg>
              <div className="text-left leading-tight">
                <span className="block text-[10px] font-normal text-neutral-400">Get it on</span>
                Google Play
              </div>
            </Link>
          </div>
        </div>

        {/* Right mockup column */}
        <div className="lg:col-span-5 relative flex justify-center items-center h-[300px] md:h-[400px]">
          {/* Glass card showcasing app screen */}
          <div className="relative w-[240px] h-[340px] md:w-[280px] md:h-[380px] rounded-[36px] bg-neutral-950/80 border-[8px] border-neutral-800 shadow-2xl overflow-hidden flex flex-col">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-neutral-800 rounded-b-2xl z-20" />
            
            {/* App screen mockup content */}
            <div className="relative flex-1 bg-neutral-900 p-4 pt-10 flex flex-col justify-between">
              {/* Header */}
              <div className="flex justify-between items-center">
                <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center">
                  <span className="text-xs font-bold text-[#4CA6A4]">R</span>
                </div>
                <div className="w-16 h-3 rounded bg-neutral-800" />
                <div className="w-4 h-4 rounded bg-neutral-800" />
              </div>
              
              {/* Promo Image inside mockup */}
              <div className="my-3 flex-1 rounded-2xl bg-gradient-to-br from-[#3D8B7A] to-[#2c7865] p-3 flex flex-col justify-between overflow-hidden relative">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#FFB447]/20 rounded-full blur-xl" />
                <span className="text-[10px] font-bold tracking-wider uppercase text-[#FFB447]">Fresh Pick</span>
                <div>
                  <h4 className="text-sm font-extrabold leading-tight text-white">Organic Fruits & Veggies</h4>
                  <p className="text-[9px] text-white/80 mt-1">Free Delivery on £30+</p>
                </div>
                <div className="w-full h-12 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 p-2 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-[7px] text-white/60">Total Savings</span>
                    <span className="text-xs font-bold text-white">£12.50</span>
                  </div>
                  <span className="text-[9px] bg-white text-neutral-900 font-bold px-2 py-1 rounded-lg">Claim</span>
                </div>
              </div>
              
              {/* Mini cards */}
              <div className="grid grid-cols-2 gap-2">
                <div className="h-10 rounded-xl bg-neutral-800 p-2 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-neutral-700" />
                  <div className="flex-1 space-y-1">
                    <div className="w-8 h-1.5 rounded bg-neutral-600" />
                    <div className="w-6 h-1 rounded bg-neutral-700" />
                  </div>
                </div>
                <div className="h-10 rounded-xl bg-neutral-800 p-2 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[#FFB447]/20 flex items-center justify-center text-[#FFB447] text-[10px]">★</div>
                  <div className="flex-1 space-y-1">
                    <div className="w-10 h-1.5 rounded bg-neutral-600" />
                    <div className="w-4 h-1 rounded bg-neutral-700" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CustomDealsBlue
