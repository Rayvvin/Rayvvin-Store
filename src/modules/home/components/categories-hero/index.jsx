"use client"

import { Splide, SplideSlide } from "splide-nextjs/react-splide"
import "splide-nextjs/splide/dist/css/themes/splide-default.min.css"
import Link from "next/link"
import Image from "next/image"
import { categories, slides } from "./data"

const CategoriesHero = () => {
  // Use local banner images or placeholder gradients if paths are dummy
  const banners = [
    "/rayvvin_pngs/banner8.jpg",
    "/rayvvin_pngs/banner9.jpg",
    "/rayvvin_pngs/banner11.jpg",
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8 px-6 lg:px-0 mt-6">
      {/* Categories Menu (Left Sidebar) */}
      <div className="hidden lg:block bg-white border border-neutral-100 rounded-2xl p-5 shadow-[0_4px_24px_rgba(0,0,0,0.01)] h-full">
        <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400 mb-4 px-2">
          Featured Categories
        </h3>
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li key={cat.id}>
              <Link 
                href="/store"
                className="flex items-center justify-between px-3 py-2.5 rounded-xl text-neutral-700 hover:bg-neutral-50 hover:text-[#3D8B7A] transition-all font-semibold text-sm group"
              >
                <span>{cat.name}</span>
                <span className="text-neutral-300 group-hover:text-[#3D8B7A] transition-colors">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Main Splide Slider (Right Panel) */}
      <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-neutral-100 bg-white">
        <Splide
          options={{
            type: "loop",
            perPage: 1,
            autoplay: true,
            pauseOnHover: true,
            arrows: false,
            pagination: true,
            speed: 800,
          }}
          aria-label="Categories Banner"
        >
          {slides.map((slide, idx) => (
            <SplideSlide key={idx}>
              <div className="relative w-full h-[320px] md:h-[400px] bg-neutral-900 flex items-center p-8 md:p-16 text-white">
                {/* Background image */}
                <div className="absolute inset-0 opacity-60">
                  <Image
                    src={banners[idx % banners.length]}
                    alt={slide.title}
                    fill
                    className="object-cover"
                  />
                </div>
                
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />
                
                {/* Banner Content */}
                <div className="relative z-10 max-w-md space-y-4">
                  <span className="inline-block text-xs font-bold text-[#FFB447] tracking-widest uppercase px-3 py-1 bg-[#FFB447]/10 rounded-full">
                    Exclusive Deals
                  </span>
                  <h2 className="text-3xl md:text-5xl font-black leading-tight tracking-tight">
                    {slide.title}
                  </h2>
                  <p className="text-neutral-300 text-sm md:text-base font-medium">
                    Upgrade your style & essentials. Free shipping in the UK.
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/store"
                      className="inline-block bg-[#3D8B7A] hover:bg-[#327365] text-white font-bold px-6 py-3 rounded-xl transition-all duration-300 shadow-lg shadow-[#3D8B7A]/25"
                    >
                      {slide.subtitle}
                    </Link>
                  </div>
                </div>
              </div>
            </SplideSlide>
          ))}
        </Splide>
      </div>
    </div>
  )
}

export default CategoriesHero
