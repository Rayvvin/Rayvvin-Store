import { Dialog, Transition } from "@headlessui/react"
import React, { useState, useEffect, Fragment, useMemo } from "react"
import { useRouter } from "next/navigation"
import { StoreGetProductsParams } from "@medusajs/medusa"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faBars,
  faClose,
  faSearch,
} from "@fortawesome/free-solid-svg-icons"
import InfiniteProducts from "@modules/products/components/infinite-products"
import { useHybridSearch } from "@lib/hooks/use-hybrid-search"

const FullSearchDropdown = () => {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const { push } = useRouter()

  const { data: searchProductIds } = useHybridSearch(query)

  const params: StoreGetProductsParams = useMemo(() => {
    const params: StoreGetProductsParams = {}

    if (searchProductIds && searchProductIds.length > 0) {
      params.id = searchProductIds
    } else if (query.trim()) {
      // Fallback to regular search if no hybrid results
      params.q = query.trim()
    }

    return params
  }, [query, searchProductIds])

  useEffect(() => {
    if (query.trim() && !open) {
      setOpen(true)
    }
  }, [query])

  return (
    <div className="h-full w-full">
      <div className="relative flex items-center justify-end sm:justify-start cursor-pointer w-full">
        <span className="px-4 sm:hidden" onClick={() => setOpen(true)}>
          <FontAwesomeIcon icon={faSearch} color="#344F16" />
        </span>
        <div className="w-full justify-center items-center mb-4 hidden sm:flex">
          <div
            className="max-w-md mx-auto w-9/12 rounded-md cursor-text"
            onClick={() => setOpen(true)}
          >
            <div className="relative bg-[#F3F9FB] rounded-lg">
              <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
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
                id="default-search"
                className="block w-full p-4 ps-10 text-sm text-gray-900 border-0 rounded-lg bg-[#F3F9FB] focus:outline-none pointer-events-none"
                placeholder="Search..."
                value={query}
                readOnly
              />
              <button
                type="button"
                className="text-white absolute end-2.5 bottom-2.5 bg-transparent font-medium rounded-lg text-sm px-4 py-2"
              >
                <FontAwesomeIcon icon={faBars} color="#344F16" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <Transition.Root show={open} as={Fragment}>
        <Dialog as="div" className="relative z-[9999]" onClose={() => setOpen(false)}>
          <Transition.Child
            as={Fragment}
            enter="transition ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-white/80 backdrop-blur-3xl" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto z-[10000]">
            <div className="flex min-h-full items-start justify-center p-6 md:p-12">
              <Transition.Child
                as={Fragment}
                enter="transition ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="transition ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-5xl mx-auto flex flex-col bg-transparent">
                  {/* Search Input Area */}
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-6 mb-8 w-full bg-transparent">
                    <div className="flex-1 max-w-2xl">
                      <div className="relative bg-[#F3F9FB] rounded-xl border border-neutral-200/50 focus-within:ring-2 focus-within:ring-[#3D8B7A]/20 transition-all">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-4 pointer-events-none">
                          <svg
                            className="w-5 h-5 text-[#3D8B7A]"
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
                          className="block w-full p-4 ps-12 text-base text-gray-900 border-0 rounded-xl bg-transparent focus:outline-none placeholder-gray-400"
                          placeholder="Search products, categories, or stores..."
                          value={query}
                          onChange={(e) => setQuery(e.target.value)}
                          autoFocus
                        />
                      </div>
                    </div>
                    <button
                      className="ms-4 md:ms-6 p-3 rounded-full hover:bg-neutral-100 transition-colors flex items-center justify-center border border-neutral-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
                      onClick={() => {
                        setOpen(false)
                        setQuery("")
                      }}
                    >
                      <FontAwesomeIcon icon={faClose} color="#344F16" className="text-xl" />
                    </button>
                  </div>

                  {/* Results List */}
                  <div className="flex-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-neutral-200 bg-transparent">
                    {query.trim() ? (
                      <div>
                        <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-6">
                          Search results for &quot;{query}&quot;
                        </h3>
                        <InfiniteProducts params={params} setOpen={setOpen} />
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center py-16 text-center bg-transparent">
                        <div className="w-16 h-16 bg-[#F3F9FB] rounded-2xl flex items-center justify-center mb-4 text-[#3D8B7A]">
                          <FontAwesomeIcon icon={faSearch} className="text-2xl" />
                        </div>
                        <h4 className="text-base font-bold text-neutral-800">Start typing to search</h4>
                        <p className="text-xs text-neutral-400 mt-1 max-w-xs">
                          Find premium local products, verified regional stores, and top quality items.
                        </p>
                      </div>
                    )}
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition.Root>
    </div>
  )
}

export default FullSearchDropdown

