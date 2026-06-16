import { Dialog, Transition } from "@headlessui/react"
import { StoreGetProductsParams } from "@medusajs/medusa"
import clsx from "clsx"
import {
  useCollections,
  useProductCategories,
  useProductTags,
  useProductTypes,
} from "medusa-react"
import React, { ChangeEvent, useState, Fragment } from "react"
import MultiRangeSlider from "@modules/home/components/multi-range-slider"
import StarRatingComponent from "react-star-rating-component"
import { faClose, faFilter } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

type RefinementListProps = {
  refinementList: StoreGetProductsParams
  setRefinementList: (refinementList: StoreGetProductsParams) => void
  categories?: any
}

const RefinementList = ({
  refinementList,
  setRefinementList,
}: RefinementListProps) => {
  const { collections } = useCollections()
  const { product_categories } = useProductCategories({ expand: "products" })
  const [openModal, setOpenModal] = useState(false)

  const handleCollectionChange = (
    e: ChangeEvent<HTMLInputElement>,
    id: string
  ) => {
    const { checked } = e.target
    const collectionIds = refinementList.collection_id || []
    const exists = collectionIds.includes(id)

    if (checked && !exists) {
      setRefinementList({
        ...refinementList,
        collection_id: [...collectionIds, id],
      })
      return
    }

    if (!checked && exists) {
      setRefinementList({
        ...refinementList,
        collection_id: collectionIds.filter((c) => c !== id),
      })
      return
    }
  }

  const handleCategoryChange = (
    e: ChangeEvent<HTMLInputElement>,
    id: string
  ) => {
    const { checked } = e.target
    const categoryIds = refinementList.category_id || []
    const exists = categoryIds.includes(id)

    if (checked && !exists) {
      setRefinementList({
        ...refinementList,
        category_id: [...categoryIds, id],
      })
      return
    }

    if (!checked && exists) {
      setRefinementList({
        ...refinementList,
        category_id: categoryIds.filter((c) => c !== id),
      })
      return
    }
  }

  return (
    <div className="w-full">
      {/* =========================================================================
          DESKTOP FILTER PANEL
          ========================================================================= */}
      <div className="w-full bg-white border border-neutral-100 rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.01)] hidden lg:flex flex-col space-y-6">
        {/* Search Header */}
        <div className="w-full">
          <form className="w-full">
            <div className="relative bg-[#F3F9FB] rounded-xl border border-neutral-100 focus-within:ring-2 focus-within:ring-[#3D8B7A]/20 transition-all">
              <div className="absolute inset-y-0 start-0 flex items-center ps-4 pointer-events-none">
                <svg
                  className="w-4 h-4 text-[#3D8B7A]"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 20 20"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                  />
                </svg>
              </div>
              <input
                type="search"
                className="block w-full p-3.5 ps-11 text-xs text-gray-900 border-0 rounded-xl bg-transparent focus:outline-none placeholder-gray-400"
                placeholder="Search products..."
                value={refinementList.q || ""}
                onChange={(e) => {
                  setRefinementList({
                    ...refinementList,
                    q: e.target.value,
                  })
                }}
              />
            </div>
          </form>
        </div>

        <div className="flex w-full justify-between items-center border-b border-neutral-100 pb-2">
          <span className="text-xs font-bold text-neutral-800 uppercase tracking-widest">Filter By</span>
          {(refinementList.q || refinementList.category_id || refinementList.collection_id) && (
            <button
              onClick={() => setRefinementList({})}
              className="text-[10px] font-bold text-emerald-600 hover:text-emerald-700 uppercase tracking-wider transition-colors"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Categories Section */}
        <div className="flex flex-col gap-y-3">
          <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Categories</span>
          <ul className="text-xs flex flex-col gap-y-2.5 px-1 max-h-48 overflow-y-auto scrollbar-thin">
            {product_categories?.map((c) => {
              const isChecked = refinementList.category_id?.includes(c.id)
              return (
                <li key={c.id}>
                  <label className="flex items-center justify-between gap-x-2 cursor-pointer group">
                    <div className="flex items-center gap-x-2.5">
                      <input
                        type="checkbox"
                        checked={isChecked || false}
                        onChange={(e) => handleCategoryChange(e, c.id)}
                        className="accent-[#3D8B7A] rounded border-neutral-300 text-[#3D8B7A] focus:ring-[#3D8B7A]"
                      />
                      <span className={clsx("transition-colors text-xs", {
                        "text-[#3D8B7A] font-semibold": isChecked,
                        "text-neutral-500 hover:text-neutral-900": !isChecked
                      })}>
                        {c.name}
                      </span>
                    </div>
                    {c.products && (
                      <span className={clsx("text-[9px] font-bold px-2 py-0.5 rounded-full", {
                        "bg-[#3D8B7A] text-white": isChecked,
                        "bg-[#E2EEEB] text-[#3D8B7A]": !isChecked
                      })}>
                        {c.products.length}
                      </span>
                    )}
                  </label>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Collections Section */}
        <div className="flex flex-col gap-y-3 border-t border-neutral-100 pt-5">
          <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Collections</span>
          <ul className="text-xs flex flex-col gap-y-2.5 px-1 max-h-48 overflow-y-auto scrollbar-thin">
            {collections?.map((c) => {
              const isChecked = refinementList.collection_id?.includes(c.id)
              return (
                <li key={c.id}>
                  <label className="flex items-center gap-x-2.5 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={isChecked || false}
                      onChange={(e) => handleCollectionChange(e, c.id)}
                      className="accent-[#3D8B7A] rounded border-neutral-300 text-[#3D8B7A] focus:ring-[#3D8B7A]"
                    />
                    <span className={clsx("transition-colors text-xs", {
                      "text-[#3D8B7A] font-semibold": isChecked,
                      "text-neutral-500 hover:text-neutral-900": !isChecked
                    })}>
                      {c.title}
                    </span>
                  </label>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Discounts Section */}
        <div className="flex flex-col gap-y-3 border-t border-neutral-100 pt-5">
          <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Discount</span>
          <ul className="text-xs flex flex-col gap-y-2.5 px-1">
            {[10, 20, 30, 40, 50].reverse()?.map((c) => (
              <li key={c}>
                <label className="flex justify-between items-center gap-x-2 cursor-pointer group text-neutral-500 hover:text-neutral-900">
                  <span className="text-xs">{c}% or more</span>
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#E2EEEB] text-[#3D8B7A]">
                    {c}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Ratings Section */}
        <div className="flex flex-col gap-y-3 border-t border-neutral-100 pt-5">
          <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Rating</span>
          <ul className="text-xs flex flex-col gap-y-2.5 px-1">
            {[1, 2, 3, 4, 5].reverse()?.map((c) => (
              <li key={c}>
                <label className="flex justify-start items-center gap-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="accent-[#3D8B7A] rounded border-neutral-300 text-[#3D8B7A]"
                  />
                  <StarRatingComponent
                    name={`rate-desktop-${c}`}
                    editing={false}
                    starCount={c}
                    value={3}
                    renderStarIcon={() => (
                      <i style={{ fontStyle: "normal", fontSize: "14px" }}>★</i>
                    )}
                    starColor={"#FFB447"}
                  />
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Price Section */}
        <div className="flex flex-col gap-y-3 border-t border-neutral-100 pt-5">
          <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Price</span>
          <div className="px-1 py-1">
            <MultiRangeSlider min={0} max={1000} />
          </div>
        </div>
      </div>

      {/* =========================================================================
          MOBILE FILTER PANEL (HORIZONTAL HEADER BAR)
          ========================================================================= */}
      <div className="w-full bg-white border border-neutral-100 rounded-2xl p-4 shadow-[0_4px_24px_rgba(0,0,0,0.01)] flex items-center justify-between gap-4 lg:hidden">
        <div className="flex-1">
          <form className="w-full">
            <div className="relative bg-[#F3F9FB] rounded-xl border border-neutral-100 focus-within:ring-2 focus-within:ring-[#3D8B7A]/20 transition-all">
              <div className="absolute inset-y-0 start-0 flex items-center ps-4 pointer-events-none">
                <svg
                  className="w-4 h-4 text-[#3D8B7A]"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 20 20"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                  />
                </svg>
              </div>
              <input
                type="search"
                className="block w-full p-3 ps-11 text-xs text-gray-900 border-0 rounded-xl bg-transparent focus:outline-none placeholder-gray-400"
                placeholder="Search storefront..."
                value={refinementList.q || ""}
                onChange={(e) => {
                  setRefinementList({
                    ...refinementList,
                    q: e.target.value,
                  })
                }}
              />
            </div>
          </form>
        </div>
        <button
          onClick={() => setOpenModal(true)}
          className="p-3 bg-[#3D8B7A] text-white rounded-xl hover:bg-[#2A6B5D] transition-colors flex items-center justify-center shadow-lg shadow-[#3D8B7A]/15 border border-[#3D8B7A]/20"
          type="button"
        >
          <FontAwesomeIcon icon={faFilter} className="text-sm" />
        </button>
      </div>

      {/* =========================================================================
          MOBILE SLIDE-UP DRAWER SHEET (PORTAL DIALOG)
          ========================================================================= */}
      <Transition.Root show={openModal} as={Fragment}>
        <Dialog as="div" className="relative z-[99999]" onClose={() => setOpenModal(false)}>
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-hidden z-[100000]">
            <div className="absolute inset-0 overflow-hidden">
              <div className="pointer-events-none fixed inset-x-0 bottom-0 flex max-h-full">
                <Transition.Child
                  as={Fragment}
                  enter="transition ease-out duration-300 transform"
                  enterFrom="translate-y-full"
                  enterTo="translate-y-0"
                  leave="transition ease-in duration-200 transform"
                  leaveFrom="translate-y-0"
                  leaveTo="translate-y-full"
                >
                  <Dialog.Panel className="pointer-events-auto w-full max-h-[85vh] bg-white rounded-t-3xl shadow-2xl flex flex-col overflow-hidden">
                    {/* Drawer Header */}
                    <div className="px-6 py-5 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/50">
                      <div className="flex flex-col">
                        <Dialog.Title className="text-sm font-black text-neutral-800 uppercase tracking-wider">Filters</Dialog.Title>
                        <span className="text-[10px] text-neutral-400 mt-0.5">Refine your product search</span>
                      </div>
                      <button
                        onClick={() => setOpenModal(false)}
                        className="p-2.5 rounded-full bg-white border border-neutral-100 hover:bg-neutral-50 transition-colors flex items-center justify-center text-neutral-500 hover:text-neutral-800 shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
                      >
                        <FontAwesomeIcon icon={faClose} className="text-sm" />
                      </button>
                    </div>

                    {/* Drawer Body - Scrollable */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
                      {/* Collections Grid */}
                      <div className="space-y-3">
                        <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Collections</span>
                        <ul className="grid grid-cols-2 gap-2.5">
                          {collections?.map((c) => {
                            const isChecked = refinementList.collection_id?.includes(c.id)
                            return (
                              <li key={c.id}>
                                <label className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-semibold transition-all duration-200 cursor-pointer ${
                                  isChecked 
                                    ? "border-[#3D8B7A] bg-[#3D8B7A]/5 text-[#3D8B7A]" 
                                    : "border-neutral-100 bg-white text-neutral-500 hover:bg-neutral-50"
                                }`}>
                                  <input
                                    type="checkbox"
                                    checked={isChecked || false}
                                    onChange={(e) => handleCollectionChange(e, c.id)}
                                    className="accent-[#3D8B7A] rounded border-neutral-300 text-[#3D8B7A] focus:ring-[#3D8B7A]"
                                  />
                                  <span className="truncate">{c.title}</span>
                                </label>
                              </li>
                            )
                          })}
                        </ul>
                      </div>

                      {/* Categories Grid */}
                      <div className="space-y-3 border-t border-neutral-100 pt-5">
                        <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Categories</span>
                        <ul className="grid grid-cols-2 gap-2.5">
                          {product_categories?.map((c) => {
                            const isChecked = refinementList.category_id?.includes(c.id)
                            return (
                              <li key={c.id}>
                                <label className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition-all duration-200 cursor-pointer ${
                                  isChecked 
                                    ? "border-[#3D8B7A] bg-[#3D8B7A]/5 text-[#3D8B7A]" 
                                    : "border-neutral-100 bg-white text-neutral-500 hover:bg-neutral-50"
                                }`}>
                                  <div className="flex items-center gap-2.5 truncate">
                                    <input
                                      type="checkbox"
                                      checked={isChecked || false}
                                      onChange={(e) => handleCategoryChange(e, c.id)}
                                      className="accent-[#3D8B7A] rounded border-neutral-300 text-[#3D8B7A] focus:ring-[#3D8B7A]"
                                    />
                                    <span className="truncate">{c.name}</span>
                                  </div>
                                  {c.products && (
                                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                                      isChecked 
                                        ? "bg-[#3D8B7A] text-white" 
                                        : "bg-[#E2EEEB] text-[#3D8B7A]"
                                    }`}>
                                      {c.products.length}
                                    </span>
                                  )}
                                </label>
                              </li>
                            )
                          })}
                        </ul>
                      </div>

                      {/* Discount Percentage */}
                      <div className="space-y-3 border-t border-neutral-100 pt-5">
                        <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Discount</span>
                        <ul className="flex flex-wrap gap-2">
                          {[10, 20, 30, 40, 50].reverse()?.map((c) => (
                            <li key={c}>
                              <label className="flex items-center gap-2 px-3.5 py-2 rounded-full border border-neutral-100 bg-neutral-50/50 text-xs text-neutral-500 hover:bg-neutral-50 font-bold cursor-pointer transition-all">
                                <span>{c}% or more</span>
                              </label>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Rating */}
                      <div className="space-y-3 border-t border-neutral-100 pt-5">
                        <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Rating</span>
                        <ul className="grid grid-cols-2 gap-3">
                          {[1, 2, 3, 4, 5].reverse()?.map((c) => (
                            <li key={c}>
                              <label className="flex items-center gap-2.5 p-3 rounded-xl border border-neutral-100 bg-white text-neutral-500 hover:bg-neutral-50 text-xs font-semibold cursor-pointer">
                                <input
                                  type="checkbox"
                                  className="accent-[#3D8B7A] rounded border-neutral-300 text-[#3D8B7A] focus:ring-[#3D8B7A]"
                                />
                                <StarRatingComponent
                                  name={`rate-mobile-${c}`}
                                  editing={false}
                                  starCount={c}
                                  value={3}
                                  renderStarIcon={() => (
                                    <i style={{ fontStyle: "normal", fontSize: "14px" }}>★</i>
                                  )}
                                  starColor={"#FFB447"}
                                />
                              </label>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Price Range Slider */}
                      <div className="space-y-3 border-t border-neutral-100 pt-5 pb-6">
                        <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Price Range</span>
                        <div className="px-2 py-1">
                          <MultiRangeSlider min={0} max={1000} />
                        </div>
                      </div>
                    </div>

                    {/* Drawer Footer Actions */}
                    <div className="px-6 py-5 border-t border-neutral-100 bg-neutral-50/50 flex gap-4">
                      <button
                        onClick={() => {
                          setRefinementList({})
                          setOpenModal(false)
                        }}
                        className="flex-1 py-3.5 text-xs font-bold text-neutral-500 bg-white border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors shadow-sm"
                      >
                        Clear All
                      </button>
                      <button
                        onClick={() => setOpenModal(false)}
                        className="flex-1 py-3.5 text-xs font-bold text-white bg-[#3D8B7A] rounded-xl hover:bg-[#2A6B5D] transition-colors shadow-lg shadow-[#3D8B7A]/15"
                      >
                        Apply Filters
                      </button>
                    </div>
                  </Dialog.Panel>
                </Transition.Child>
              </div>
            </div>
          </div>
        </Dialog>
      </Transition.Root>
    </div>
  )
}

export default RefinementList
