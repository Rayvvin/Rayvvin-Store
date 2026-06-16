"use client"

import clsx from "clsx"
import Image from "next/image"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const ImageGallery = ({ images }) => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [zoomStyle, setZoomStyle] = useState({ transformOrigin: "center center" })
  const [isZoomed, setIsZoomed] = useState(false)

  if (!images || images.length === 0) {
    return (
      <div className="w-full aspect-[29/34] bg-neutral-100 rounded-2xl flex items-center justify-center text-neutral-400">
        No images available
      </div>
    )
  }

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - left) / width) * 100
    const y = ((e.clientY - top) / height) * 100
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
    })
  }

  return (
    <div className="flex gap-x-5 items-start relative select-none">
      {/* Thumbnail column */}
      <div className="flex flex-col gap-y-3 sticky top-28 z-10">
        {images.map((image, index) => {
          return (
            <button
              key={image.id || index}
              className={clsx(
                "h-16 w-14 relative rounded-xl overflow-hidden border transition-all duration-300 hover:scale-105",
                {
                  "border-[#3D8B7A] ring-2 ring-[#3D8B7A]/20 shadow-[0_4px_12px_rgba(61,139,122,0.15)] scale-105": currentSlide === index,
                  "border-neutral-200 bg-neutral-50": currentSlide !== index,
                }
              )}
              onClick={() => setCurrentSlide(index)}
            >
              <span className="sr-only">Go to image {index + 1}</span>
              <Image
                src={image.url}
                className="absolute inset-0 object-cover"
                alt="Thumbnail"
                fill
                sizes="100vw"
                unoptimized
              />
            </button>
          )
        })}
      </div>

      {/* Main Image Viewport with Coordinate-Based Hover Zoom */}
      <div className="flex-1">
        <div
          className="relative aspect-[29/34] w-full overflow-hidden rounded-2xl bg-white border border-neutral-100/60 shadow-[0_4px_24px_rgba(0,0,0,0.01)] cursor-zoom-in"
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsZoomed(true)}
          onMouseLeave={() => setIsZoomed(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="w-full h-full"
            >
              <Image
                src={images[currentSlide]?.url}
                className={clsx(
                  "absolute inset-0 object-cover w-full h-full transition-transform duration-300 ease-out",
                  {
                    "scale-[1.6]": isZoomed,
                    "scale-100": !isZoomed,
                  }
                )}
                style={zoomStyle}
                alt={`Product image ${currentSlide + 1}`}
                fill
                sizes="100vw"
                priority
                unoptimized
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

export default ImageGallery
