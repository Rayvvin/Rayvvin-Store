"use client"
import FeaturedProducts from "@modules/home/components/featured-products"
import FlashDealProducts from "@modules/home/components/flash-deals-products"
import ExploreProducts from "@modules/home/components/explore-products"
import FeaturedRegions from "@modules/home/components/featured-regions"
import FeaturedStates from "@modules/home/components/featured-states"
import FeaturedStatesMarkets from "@modules/home/components/featured-states-markets"
import ProductCarousel from "@modules/home/components/product-carousel"
import RecentProductsCarousel from "@modules/home/components/recent-products-carousel"
import DiscountCarousel from "@modules/home/components/discount-carousel"
import CategoriesCarousel from "@modules/home/components/categories-carousel"
import ServicesCarousel from "@modules/home/components/services-carousel"
import BrandsCarousel from "@modules/home/components/brands-carousel"
import { motion } from "framer-motion"
import Hero from "@modules/home/components/hero"
import CustomHero from "@modules/home/components/custom-hero"
import CustomIntro from "@modules/home/components/custom-intro"
import { Metadata } from "next"
import useStoresProducts from "@lib/hooks/use-stores-products"
import { useEffect, useState } from "react"
import useStoreCategories from "@lib/hooks/use-store-categories"
import CategoriesHero from "@modules/home/components/categories-hero"
import CustomDeals from "@modules/home/components/custom-deals"
import CustomDealsBlue from "@modules/home/components/custom-deals-blue"
import MarketplaceGrid from "@modules/home/components/marketplace-grid"
import FeaturedStores from "../featured-stores"
import RecommendedProducts from "@modules/home/components/recommended-products"
import clsx from "clsx"
import Image from "next/image"
import Link from "next/link"
import {
  faCoffee,
  faUser,
  faShoppingCart,
  faBars,
} from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import CustomDealsSubscribe from "@modules/home/components/custom-deals-subscribe"
import CustomDealsStats from "@modules/home/components/custom-deals-stats"
import { useProductCategories } from "medusa-react"
const HomePage = (props) => {
  const { category } = props
  const { stores, products, categories, loading, error } = useStoresProducts()
  return (
    <div className="bg-[#fcfcfc] min-h-screen pb-16">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="lg:container mx-auto box-border xl:px-32 lg:px-24 md:px-4 pt-8"
      >
        {/* Bento Grid Header */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12 px-2 lg:px-0">
          {/* Main Hero Slider (2/3 width) */}
          <div className="lg:col-span-2 overflow-hidden rounded-2xl border border-neutral-100 bg-white">
            <CustomHero
              images={(() => {
                const heroImages = [
                  { url: "/rayvvin_pngs/banner8.jpg", category: "fashion" },
                  { url: "/rayvvin_pngs/banner9.jpg", category: "fashion" },
                  { url: "/rayvvin_pngs/Ad banner.png", category: "groceries" },
                  { url: "/rayvvin_pngs/banner11.jpg", category: "fashion" },
                  { url: "/rayvvin_pngs/Ad banner2.png", category: "general" },
                  { url: "/rayvvin_pngs/banner3.jpg", category: "groceries" },
                  { url: "/rayvvin_pngs/banner5.png", category: "groceries" },
                  { url: "/rayvvin_pngs/banner6.png", category: "groceries" },
                ]
                return category
                  ? heroImages.filter(
                      ({ category: imgCategory }) =>
                        imgCategory.toLowerCase() === category?.handle.toLowerCase() || imgCategory.toLowerCase() === "general"
                    ).map(({ url }) => url)
                  : heroImages.map(({ url }) => url)
              })()}
              sx="!mt-0 !px-0 rounded-2xl overflow-hidden"
            />
          </div>
          {/* Sidebar Bento Cards (1/3 width) */}
          <div className="flex flex-col gap-6">
            {/* Groceries Card */}
            <Link 
              href="/groceries" 
              className="group flex-1 relative overflow-hidden rounded-2xl bg-[#EAF5F2] border border-[#d6ebe5] p-6 flex flex-col justify-between min-h-[180px] transition-all duration-300 hover:shadow-[0_8px_24px_rgba(61,139,122,0.06)]"
            >
              <div>
                <span className="inline-block text-[10px] font-bold text-[#3D8B7A] tracking-wider uppercase mb-1">
                  Weekly Special
                </span>
                <h3 className="text-xl font-bold text-neutral-800 leading-tight">
                  Trending Groceries
                </h3>
                <p className="text-xs text-neutral-600 mt-2 max-w-[200px]">
                  Fresh essentials delivered directly to your door in the UK.
                </p>
              </div>
              <div className="mt-4 flex items-center text-[#3D8B7A] text-xs font-semibold gap-1 group-hover:underline">
                Shop Groceries →
              </div>
            </Link>
            {/* Fashion Card */}
            <Link 
              href="/store" 
              className="group flex-1 relative overflow-hidden rounded-2xl bg-[#FAF5EE] border border-[#f2e7d7] p-6 flex flex-col justify-between min-h-[180px] transition-all duration-300 hover:shadow-[0_8px_24px_rgba(224,154,85,0.06)]"
            >
              <div>
                <span className="inline-block text-[10px] font-bold text-[#E09A55] tracking-wider uppercase mb-1">
                  New Arrivals
                </span>
                <h3 className="text-xl font-bold text-neutral-800 leading-tight">
                  Rayvvin Fashion
                </h3>
                <p className="text-xs text-neutral-600 mt-2 max-w-[200px]">
                  Explore curated premium styles with worldwide shipping.
                </p>
              </div>
              <div className="mt-4 flex items-center text-[#E09A55] text-xs font-semibold gap-1 group-hover:underline">
                Browse Collection →
              </div>
            </Link>
          </div>
        </div>
        
        {/* Categories Section - Clean & Spaced */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 px-2 lg:px-0"
        >
          <CategoriesCarousel
            title="Shop Groceries by categories"
            categories={category}
          />
        </motion.div>
        {/* Flash Deals Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 px-2 lg:px-0"
        >
          <FlashDealProducts
            products={products}
            categories={category}
          />
        </motion.div>
        {/* Secondary Promo Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12 mb-12 rounded-2xl overflow-hidden border border-neutral-100 px-2 lg:px-0"
        >
          <CustomHero
            images={(() => {
              const heroImages = [
                { url: "/rayvvin_pngs/banner10.jpg", category: "fashion" },
                { url: "/rayvvin_pngs/Component 2.png", category: "general" },
                { url: "/rayvvin_pngs/banner12.jpg", category: "fashion" },
                { url: "/rayvvin_pngs/banner13.jpg", category: "fashion" },
                { url: "/rayvvin_pngs/banner4.jpg", category: "general" },
                { url: "/rayvvin_pngs/banner7.png", category: "groceries" },
              ]
              return category
                ? heroImages.filter(
                    ({ category: imgCategory }) =>
                      imgCategory.toLowerCase() === category?.handle.toLowerCase() || imgCategory.toLowerCase() === "general"
                  ).map(({ url }) => url)
                : heroImages.map(({ url }) => url)
            })()}
            sx="!mt-0 !px-0 rounded-2xl overflow-hidden"
          />
        </motion.div>
        {/* Explore Products Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 px-2 lg:px-0"
        >
          <ExploreProducts
            products={products}
            categories={category}
          />
        </motion.div>
        
        {/* Services & Safe Shopping Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 px-2 lg:px-0"
        >
          <ServicesCarousel
            title="Safe Shopping & Delivery Services"
            categories={category}
            products={products}
          />
        </motion.div>
      </motion.div>
      
      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-16"
      >
        <CustomDealsStats />
      </motion.div>
      {/* Newsletter Subscription Widget */}
      {/* <div className="lg:container mx-auto box-border xl:px-32 lg:px-24 md:px-4 mt-8">
        <CustomDealsSubscribe />
      </div> */}
      {/* Recently Viewed Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="lg:container mx-auto box-border xl:px-32 lg:px-24 md:px-4 mt-16 mb-16 px-2 lg:px-0"
      >
        <RecentProductsCarousel
          title="Recently Viewed"
          categories={category}
          products={products}
        />
      </motion.div>
      {/* Footer Banner Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <CustomDealsBlue />
      </motion.div>
    </div>
  )
}
export default HomePage