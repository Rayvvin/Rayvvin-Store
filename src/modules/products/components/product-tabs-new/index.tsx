"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { createClient } from "@supabase/supabase-js"
import { Avatar } from "@nextui-org/react"
import Link from "next/link"
import { BiChevronDown, BiSolidTruck, BiStore } from "react-icons/bi"
import FastDelivery from "@modules/common/icons/fast-delivery"

const supabaseUrl = process.env.NEXT_PUBLIC_VITE_BASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_ANON_KEY || process.env.NEXT_PUBLIC_VITE_ANON_KEY

// Initialize client safely to prevent server-side and build-time crashes if environment variables are missing
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null

const fetchProductAndStore = async (productId: string) => {
  if (!supabase) {
    console.warn("Supabase client is not initialized.")
    return null
  }
  try {
    const { data: productData, error: productError } = await supabase
      .from("product")
      .select("*")
      .eq("id", productId)
      .single()

    if (productError || !productData) {
      return null
    }

    const { data: storeData, error: storeError } = await supabase
      .from("store")
      .select("*")
      .eq("id", productData.store_id)
      .single()

    if (storeError) {
      return null
    }

    return { product: productData, store: storeData }
  } catch (err) {
    return null
  }
}

const ProductTabs = ({ product }: { product: any }) => {
  const [store, setStore] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<string | null>(null)

  useEffect(() => {
    const fetchStoreData = async () => {
      if (product?.id) {
        setLoading(true)
        const storeData = await fetchProductAndStore(product.id)
        setStore(storeData)
        // If store details are retrieved, default to the seller tab, otherwise default to delivery tab
        if (storeData && storeData.store) {
          setActiveTab("seller")
        } else {
          setActiveTab("delivery")
        }
        setLoading(false)
      } else {
        setLoading(false)
        setActiveTab("delivery")
      }
    }
    fetchStoreData()
  }, [product])

  const toggleTab = (tabName: string) => {
    setActiveTab(activeTab === tabName ? null : tabName)
  }

  const monthsSelling = store?.store
    ? Math.floor(
        (new Date().getTime() - new Date(store.store.created_at).getTime()) /
          (1000 * 60 * 60 * 24 * 30)
      )
    : "-"

  return (
    <div className="w-full bg-white border border-neutral-100 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.01)] overflow-hidden">
      {/* Accordion Row 1: Seller Info (shown only if store details exist) */}
      {loading ? (
        <div className="border-b border-neutral-100 p-6 animate-pulse space-y-3">
          <div className="h-4 bg-neutral-100 rounded w-1/3"></div>
          <div className="h-10 bg-neutral-50 rounded-xl"></div>
        </div>
      ) : store?.store ? (
        <div className="border-b border-neutral-100">
          <button
            onClick={() => toggleTab("seller")}
            className="w-full px-6 py-4 flex items-center justify-between font-bold text-neutral-800 hover:bg-neutral-50/50 transition-colors text-sm uppercase tracking-wider"
          >
            <div className="flex items-center gap-2">
              <BiStore className="text-lg text-[#3D8B7A]" />
              <span>Seller Information</span>
            </div>
            <motion.div
              animate={{ rotate: activeTab === "seller" ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <BiChevronDown className="text-xl text-neutral-400" />
            </motion.div>
          </button>

          <AnimatePresence initial={false}>
            {activeTab === "seller" && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-6 pt-2 text-xs text-neutral-600 space-y-4">
                  <Link href={`/stores/${store?.store?.id}`} className="block">
                    <div className="flex items-center gap-4 p-3 bg-neutral-50 rounded-xl hover:bg-neutral-100 transition-colors border border-neutral-100">
                      <Avatar
                        src={
                          store?.store?.logo ||
                          `/rayvvin_pngs/store_banners/${store?.store?.name?.toLowerCase()}.jpg`
                        }
                        size="sm"
                        className="border border-neutral-200"
                      />
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-neutral-800">
                          {store?.store?.name || "Rayvvin Partner"}
                        </span>
                        <span className="text-[10px] text-neutral-400 mt-0.5">
                          Months Selling: {monthsSelling}
                        </span>
                      </div>
                    </div>
                  </Link>

                  <div className="space-y-2">
                    <span className="font-bold text-neutral-800 uppercase tracking-widest text-[10px]">
                      Seller Performance
                    </span>
                    <ul className="space-y-1.5 list-disc pl-4 text-neutral-500">
                      <li>
                        Order Fulfillment Rate:{" "}
                        <span className="text-emerald-600 font-semibold">Excellent (98%+)</span>
                      </li>
                      <li>
                        Quality Score:{" "}
                        <span className="text-emerald-600 font-semibold">Excellent</span>
                      </li>
                      <li>
                        Customer Rating:{" "}
                        <span className="text-emerald-600 font-semibold">4.8 / 5.0</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : null}

      {/* Accordion Row 2: Delivery & Returns */}
      <div>
        <button
          onClick={() => toggleTab("delivery")}
          className="w-full px-6 py-4 flex items-center justify-between font-bold text-neutral-800 hover:bg-neutral-50/50 transition-colors text-sm uppercase tracking-wider"
        >
          <div className="flex items-center gap-2">
            <BiSolidTruck className="text-lg text-[#3D8B7A]" />
            <span>Delivery & Returns</span>
          </div>
          <motion.div
            animate={{ rotate: activeTab === "delivery" ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <BiChevronDown className="text-xl text-neutral-400" />
          </motion.div>
        </button>

        <AnimatePresence initial={false}>
          {activeTab === "delivery" && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-6 pt-2 text-xs text-neutral-600 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">
                    <FastDelivery color="#3D8B7A" size={18} />
                  </div>
                  <div>
                    <span className="font-bold text-neutral-800 text-sm">Door Delivery</span>
                    <p className="text-neutral-500 mt-1 leading-relaxed">
                      Estimated delivery time: **1 - 3 business days**. Place orders before **11 AM** for same-day dispatch.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-neutral-100">
                  <div className="mt-0.5">
                    <FastDelivery color="#3D8B7A" size={18} />
                  </div>
                  <div>
                    <span className="font-bold text-neutral-800 text-sm">Return Policy</span>
                    <p className="text-neutral-500 mt-1 leading-relaxed">
                      Guaranteed **48 Hours Return Policy**. Products must be returned in original condition.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default ProductTabs
