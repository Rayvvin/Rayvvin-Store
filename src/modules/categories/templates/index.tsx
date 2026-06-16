"use client"

import { StoreGetProductsParams } from "@medusajs/medusa"
import InfiniteProducts from "@modules/products/components/infinite-products"
import RefinementList from "@modules/store/components/refinement-list"
import { useCart } from "medusa-react"
import React, { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"

type CategoryTemplateProps = {
  category: {
    handle: string
    name: string
    id: string
    description?: string
    metadata?: {
      thumbnail?: any
    }
    category_children?: {
      name: string
      handle: string
      id: string
      metadata?: {
        thumbnail?: any
      }
    }[]
  }
  parent?: {
    handle: string
    name: string
  }
}

const CategoryTemplate: React.FC<CategoryTemplateProps> = ({
  category,
  parent,
}) => {
  const { cart } = useCart()
  const [params, setParams] = useState<StoreGetProductsParams>({
    category_id: category.category_children?.map((c) => c.id).concat([category.id]),
  })

  return (
    <div className="bg-[#fcfcfc] min-h-screen pb-16">
      {/* Category Immersive Hero Header Section */}
      <div className="bg-gradient-to-br from-[#F5FBF9] via-[#FFFFFF] to-[#EAF6F3] border-b border-neutral-100 py-12 px-6 sm:px-8 relative overflow-hidden">
        {/* Abstract vector blobs */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#3D8B7A]/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-neutral-200/20 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-4 max-w-2xl">
            {/* Breadcrumbs navigation */}
            <div className="flex items-center gap-x-2 text-[10px] sm:text-xs text-neutral-400 font-bold uppercase tracking-wider">
              <Link href="/" className="hover:text-neutral-600 transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/store" className="hover:text-neutral-600 transition-colors">
                Store
              </Link>
              {parent && (
                <>
                  <span>/</span>
                  <Link href={`/${parent.handle}`} className="hover:text-neutral-600 transition-colors">
                    {parent.name}
                  </Link>
                </>
              )}
              <span>/</span>
              <span className="text-[#3D8B7A]">{category.name}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-neutral-800 tracking-tight leading-none">
              {category.name}
            </h1>
            {category.description && (
              <p className="text-sm text-neutral-500 leading-relaxed max-w-xl">
                {category.description}
              </p>
            )}

            {/* Subcategory Pills Grid */}
            {category.category_children && category.category_children.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-4">
                {category.category_children.map((c) => (
                  <Link
                    key={c.id}
                    href={`/${c.handle}`}
                    className="px-4 py-2 bg-white border border-neutral-100 hover:border-[#3D8B7A]/30 hover:bg-[#3D8B7A]/5 hover:text-[#3D8B7A] rounded-full text-xs font-semibold text-neutral-600 transition-all duration-300 shadow-[0_2px_8px_rgba(0,0,0,0.01)] hover:shadow-[0_4px_12px_rgba(61,139,122,0.08)] transform hover:-translate-y-0.5"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Category Graphic Thumbnail (if available) */}
          {category.metadata?.thumbnail && (
            <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-white shadow-[0_8px_30px_rgba(0,0,0,0.08)] bg-white flex-shrink-0 group pointer-events-none">
              <Image
                src={category.metadata.thumbnail}
                alt={category.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                unoptimized
              />
            </div>
          )}
        </div>
      </div>

      {/* Product List Grid + Refinements (Sticky Layout) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col lg:flex-row gap-8 items-start"
        >
          {/* Sticky left filters panel card */}
          <div className="w-full lg:w-72 flex-shrink-0 lg:sticky lg:top-28">
            <RefinementList refinementList={params} setRefinementList={setParams} />
          </div>

          {/* Products grid breathing directly on background */}
          <div className="w-full flex-grow">
            <InfiniteProducts
              params={params}
              parent_category={parent}
              category={category}
            />
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default CategoryTemplate
