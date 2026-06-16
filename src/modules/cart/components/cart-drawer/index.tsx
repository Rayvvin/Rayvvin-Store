"use client"

import { faClose, faShoppingCart, faTrashCan, faMinus, faPlus } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCartDropdown } from "@lib/context/cart-dropdown-context"
import { useStore } from "@lib/context/store-context"
import useEnrichedLineItems from "@lib/hooks/use-enrich-line-items"
import Thumbnail from "@modules/products/components/thumbnail"
import { formatAmount, useCart } from "medusa-react"
import Link from "next/link"
import React, { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Button from "@modules/common/components/button"

const CartDrawer = () => {
  const { state, close } = useCartDropdown()
  const { cart, totalItems } = useCart()
  const items = useEnrichedLineItems()
  const { deleteItem, updateItem } = useStore()

  // Prevent scroll when drawer is open
  useEffect(() => {
    if (state) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [state])

  return (
    <AnimatePresence>
      {state && (
        <>
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-[100] cursor-pointer"
          />

          {/* Drawer Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-screen w-full sm:w-[460px] bg-white shadow-2xl z-[101] flex flex-col border-l border-neutral-100"
          >
            {/* Header */}
            <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
              <div className="flex items-center gap-x-2">
                <FontAwesomeIcon icon={faShoppingCart} className="text-[#3D8B7A] text-lg" />
                <h2 className="text-lg font-bold text-neutral-800">Your Cart</h2>
                <span className="bg-[#3D8B7A]/10 text-[#3D8B7A] text-xs font-semibold px-2 py-0.5 rounded-full">
                  {totalItems}
                </span>
              </div>
              
              <button 
                onClick={close}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-neutral-50 transition-colors"
              >
                <FontAwesomeIcon icon={faClose} className="text-neutral-500 hover:text-neutral-800" />
              </button>
            </div>

            {/* Scrollable Items list */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6 no-scrollbar">
              {cart && items?.length ? (
                items
                  .sort((a, b) => (a.created_at > b.created_at ? -1 : 1))
                  .map((item) => (
                    <div 
                      key={item.id}
                      className="flex gap-x-4 pb-6 border-b border-neutral-50 last:border-0 last:pb-0"
                    >
                      {/* Image Thumbnail */}
                      <div className="w-20 h-24 bg-neutral-50 rounded-xl overflow-hidden flex-shrink-0 border border-neutral-100">
                        <Thumbnail thumbnail={item.thumbnail} size="full" />
                      </div>

                      {/* Details */}
                      <div className="flex flex-col justify-between flex-grow">
                        <div>
                          <div className="flex justify-between items-start gap-x-2">
                            <h3 className="text-sm font-bold text-neutral-800 line-clamp-1">
                              <Link href={`/products/${item.variant.product.handle}`} onClick={close}>
                                {item.title}
                              </Link>
                            </h3>
                            <span className="text-sm font-semibold text-neutral-800 whitespace-nowrap">
                              {formatAmount({
                                amount: (item.unit_price || 0) * item.quantity,
                                region: cart.region,
                                includeTaxes: false,
                              })}
                            </span>
                          </div>
                          <span className="text-[11px] text-neutral-400 mt-0.5 block">
                            {item.variant.title}
                          </span>
                        </div>

                        {/* Action Bar (Quantity + Remove) */}
                        <div className="flex items-center justify-between mt-4">
                          {/* Sleek Quantity Selector */}
                          <div className="flex items-center border border-neutral-100 rounded-lg bg-neutral-50/50 p-1">
                            <button
                              disabled={item.quantity <= 1}
                              onClick={() => updateItem({ lineId: item.id, quantity: item.quantity - 1 })}
                              className="w-6 h-6 rounded flex items-center justify-center hover:bg-white transition-colors disabled:opacity-30 disabled:pointer-events-none"
                            >
                              <FontAwesomeIcon icon={faMinus} className="text-[10px] text-neutral-500" />
                            </button>
                            <span className="text-xs font-semibold px-3 text-neutral-700 min-w-[20px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateItem({ lineId: item.id, quantity: item.quantity + 1 })}
                              className="w-6 h-6 rounded flex items-center justify-center hover:bg-white transition-colors"
                            >
                              <FontAwesomeIcon icon={faPlus} className="text-[10px] text-neutral-500" />
                            </button>
                          </div>

                          {/* Delete Item */}
                          <button 
                            onClick={() => deleteItem(item.id)}
                            className="text-neutral-400 hover:text-rose-500 transition-colors flex items-center gap-x-1 py-1 px-2 rounded-md hover:bg-rose-50"
                          >
                            <FontAwesomeIcon icon={faTrashCan} className="text-xs" />
                            <span className="text-[11px] font-semibold">Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center gap-y-4 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#3D8B7A]/5 flex items-center justify-center text-[#3D8B7A]">
                    <FontAwesomeIcon icon={faShoppingCart} size="xl" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-neutral-800">Your cart is empty</h3>
                    <p className="text-xs text-neutral-400 mt-1 max-w-[220px]">
                      Add items to your cart to see them here.
                    </p>
                  </div>
                  <Link href="/store" onClick={close} className="w-full max-w-[200px] mt-2">
                    <Button className="w-full rounded-xl" style={{ backgroundColor: "#3D8B7A" }}>
                      Explore Products
                    </Button>
                  </Link>
                </div>
              )}
            </div>

            {/* Footer */}
            {cart && items?.length ? (
              <div className="p-6 border-t border-neutral-100 space-y-4 bg-neutral-50/50">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-sm font-semibold text-neutral-800">
                    <span>Subtotal</span>
                    <span className="text-base font-bold">
                      {formatAmount({
                        amount: cart.subtotal || 0,
                        region: cart.region,
                        includeTaxes: false,
                      })}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-400">
                    Shipping & taxes calculated at checkout.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-x-3 pt-2">
                  <Link href="/cart" onClick={close} className="w-full">
                    <button className="w-full py-3 px-4 rounded-xl border border-neutral-200 text-neutral-700 bg-white hover:bg-neutral-50 transition-colors text-sm font-semibold">
                      View Bag
                    </button>
                  </Link>
                  <Link href="/checkout" onClick={close} className="w-full">
                    <button className="w-full py-3 px-4 rounded-xl text-white bg-[#3D8B7A] hover:bg-[#327365] transition-colors text-sm font-semibold shadow-md shadow-[#3D8B7A]/10">
                      Checkout
                    </button>
                  </Link>
                </div>
              </div>
            ) : null}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default CartDrawer
