"use client"
import dynamic from "next/dynamic"
import React, { useEffect, useRef, useState } from "react"
import { ProductProvider } from "@lib/context/product-context"
import { useIntersection } from "@lib/hooks/use-in-view"
import ProductInfo from "@modules/products/templates/product-info"
// import ProductTabs from "@modules/products/components/product-tabs"
import ProductTabs from "@modules/products/components/product-tabs-new"
import ProductTabsMain from "@modules/products/components/product-tabs-new-main"
import RelatedProducts from "@modules/products/components/related-products"
// import ImageGallery from "@modules/products/components/image-gallary"
import ImageGallery from "@modules/products/components/image-gallary-new"
import MobileActions from "@modules/products/components/mobile-actions"
import ProductOnboardingCta from "@modules/products/components/product-onboarding-cta"
import { PricedProduct } from "@medusajs/medusa/dist/types/pricing"
import Hero from "@modules/home/components/hero"
import { motion } from "framer-motion"
// const ImageGallery = dynamic( () => import( "@modules/products/components/image-gallary-rayvvin" ), { ssr: false } );

type ProductTemplateProps = {
  product: PricedProduct
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({ product }) => {
  const [isOnboarding, setIsOnboarding] = useState<boolean>(false)

  const info = useRef<HTMLDivElement>(null)

  const inView = useIntersection(info, "0px")

  useEffect(() => {
    const onboarding = window.sessionStorage.getItem("onboarding")
    setIsOnboarding(onboarding === "true")
  }, [])

  return (
    <ProductProvider product={product}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="content-container px-6 py-8"
      >
        {/* Main Product Layout: 2-Column Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          {/* Left Column: Image Gallery (lg:col-span-7) */}
          <div className="lg:col-span-7 w-full">
            <ImageGallery images={product?.images || []} />
          </div>

          {/* Right Column: Sticky Product Info (lg:col-span-5) */}
          <div className="lg:col-span-5 w-full lg:sticky lg:top-28 flex flex-col gap-y-8 animate-fadeIn" ref={info}>
            {isOnboarding && <ProductOnboardingCta />}
            
            <div className="bg-white border border-neutral-100 rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.01)]">
              <ProductInfo product={product} />
            </div>

            {/* Seller and Delivery Information in unified accordion */}
            <ProductTabs product={product} />
          </div>
        </div>

        {/* Specifications and Reviews tabs full-width below */}
        <div className="border-t border-neutral-100 pt-12">
          <ProductTabsMain product={product} />
        </div>

        {/* Related Products Section */}
        <div className="my-16 py-4">
          <RelatedProducts product={product} />
        </div>
      </motion.div>
      <MobileActions product={product} show={!inView} />
    </ProductProvider>
  )
}

export default ProductTemplate
