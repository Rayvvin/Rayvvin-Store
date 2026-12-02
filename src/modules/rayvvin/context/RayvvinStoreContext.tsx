"use client"

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { toast } from "sonner"
import { AppliedPromo, BasketItem, StorefrontProduct, StorefrontVariant } from "../types"
import { formatGbpPence, formatUkPostcode, getStoreSupabase, validateUkPromo } from "../data"

const BASKET_KEY = "rayvvin_uk_basket_v1"
const POSTCODE_KEY = "rayvvin_uk_postcode_v1"

interface ShopperAuthUser {
  id: string
  email: string
  firstName: string
  lastName: string
}

interface RayvvinStoreContextValue {
  items: BasketItem[]
  itemCount: number
  subtotalPence: number
  discountPence: number
  appliedPromo: AppliedPromo | null
  basketOpen: boolean
  setBasketOpen: (open: boolean) => void
  postcode: string
  setPostcode: (pc: string) => void
  postcodeModalOpen: boolean
  setPostcodeModalOpen: (open: boolean) => void
  addItem: (product: StorefrontProduct, variant?: StorefrontVariant, qty?: number) => void
  updateQty: (variantId: string, qty: number) => void
  removeItem: (variantId: string) => void
  clearBasket: () => void
  applyPromoCode: (code: string) => Promise<boolean>
  clearPromo: () => void
  shopper: ShopperAuthUser | null
  refreshShopper: () => Promise<void>
  signOutShopper: () => Promise<void>
}

const RayvvinStoreContext = createContext<RayvvinStoreContextValue | null>(null)

export const RayvvinStoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<BasketItem[]>([])
  const [appliedPromo, setAppliedPromo] = useState<AppliedPromo | null>(null)
  const [basketOpen, setBasketOpen] = useState(false)
  const [postcode, setPostcodeState] = useState("London SE15")
  const [postcodeModalOpen, setPostcodeModalOpen] = useState(false)
  const [shopper, setShopper] = useState<ShopperAuthUser | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(BASKET_KEY)
      if (saved) setItems(JSON.parse(saved))
      const pc = localStorage.getItem(POSTCODE_KEY)
      if (pc) setPostcodeState(pc)
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(BASKET_KEY, JSON.stringify(items))
    } catch {}
  }, [items])

  const setPostcode = useCallback((raw: string) => {
    const clean = raw.trim() ? formatUkPostcode(raw) : "United Kingdom"
    setPostcodeState(clean)
    try {
      localStorage.setItem(POSTCODE_KEY, clean)
    } catch {}
  }, [])

  const refreshShopper = useCallback(async () => {
    try {
      const sb = getStoreSupabase()
      const { data } = await sb.auth.getSession()
      const u = data?.session?.user
      if (!u) {
        setShopper(null)
        return
      }
      const meta = u.user_metadata || {}
      setShopper({
        id: u.id,
        email: u.email || "",
        firstName: String(meta.first_name || (u.email ? u.email.split("@")[0] : "Shopper")),
        lastName: String(meta.last_name || ""),
      })
    } catch {
      setShopper(null)
    }
  }, [])

  useEffect(() => {
    refreshShopper()
    const sb = getStoreSupabase()
    const { data: sub } = sb.auth.onAuthStateChange(() => {
      refreshShopper()
    })
    return () => sub?.subscription?.unsubscribe()
  }, [refreshShopper])

  const signOutShopper = useCallback(async () => {
    const sb = getStoreSupabase()
    await sb.auth.signOut()
    setShopper(null)
    toast.success("Signed out of Rayvvin UK.")
  }, [])

  const addItem = useCallback(
    (product: StorefrontProduct, variant?: StorefrontVariant, qty = 1) => {
      const target = variant || product.variants.find((v) => v.pricePence > 0) || product.variants[0]
      if (!target || target.pricePence <= 0) {
        toast.error("This item is currently unavailable.")
        return
      }
      setItems((prev) => {
        const idx = prev.findIndex((i) => i.variantId === target.id)
        if (idx >= 0) {
          const next = [...prev]
          next[idx] = { ...next[idx], quantity: next[idx].quantity + qty }
          return next
        }
        return [
          ...prev,
          {
            variantId: target.id,
            productId: product.id,
            handle: product.handle,
            title: product.title,
            variantTitle: target.title,
            thumbnail: product.thumbnail,
            storeId: product.storeId,
            storeName: product.storeName,
            storageType: product.storageType,
            unitPricePence: target.pricePence,
            quantity: qty,
          },
        ]
      })
      toast.success(`Added ${product.title} (${formatGbpPence(target.pricePence)}) to basket`)
    },
    []
  )

  const updateQty = useCallback((variantId: string, qty: number) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((i) => i.variantId !== variantId))
      return
    }
    setItems((prev) =>
      prev.map((i) => (i.variantId === variantId ? { ...i, quantity: qty } : i))
    )
  }, [])

  const removeItem = useCallback((variantId: string) => {
    setItems((prev) => prev.filter((i) => i.variantId !== variantId))
  }, [])

  const clearBasket = useCallback(() => {
    setItems([])
    setAppliedPromo(null)
  }, [])

  const applyPromoCode = useCallback(async (code: string) => {
    const res = await validateUkPromo(code)
    if (!res.valid || !res.promo) {
      toast.error(res.message || "Promo code is not valid.")
      return false
    }
    setAppliedPromo(res.promo)
    toast.success(`Applied promo ${res.promo.code}!`)
    return true
  }, [])

  const clearPromo = useCallback(() => setAppliedPromo(null), [])

  const itemCount = useMemo(() => items.reduce((s, i) => s + i.quantity, 0), [items])
  const subtotalPence = useMemo(
    () => items.reduce((s, i) => s + i.unitPricePence * i.quantity, 0),
    [items]
  )

  const discountPence = useMemo(() => {
    if (!appliedPromo || subtotalPence <= 0) return 0
    const eligibleSubtotal = appliedPromo.storeId
      ? items
          .filter((i) => i.storeId === appliedPromo.storeId)
          .reduce((s, i) => s + i.unitPricePence * i.quantity, 0)
      : subtotalPence
    if (eligibleSubtotal <= 0) return 0
    if (appliedPromo.type === "percentage") {
      return Math.round((eligibleSubtotal * appliedPromo.value) / 100)
    }
    return Math.min(eligibleSubtotal, appliedPromo.value)
  }, [appliedPromo, items, subtotalPence])

  return (
    <RayvvinStoreContext.Provider
      value={{
        items,
        itemCount,
        subtotalPence,
        discountPence,
        appliedPromo,
        basketOpen,
        setBasketOpen,
        postcode,
        setPostcode,
        postcodeModalOpen,
        setPostcodeModalOpen,
        addItem,
        updateQty,
        removeItem,
        clearBasket,
        applyPromoCode,
        clearPromo,
        shopper,
        refreshShopper,
        signOutShopper,
      }}
    >
      {children}
    </RayvvinStoreContext.Provider>
  )
}

export function useRayvvinStore() {
  const ctx = useContext(RayvvinStoreContext)
  if (!ctx) throw new Error("useRayvvinStore must be used inside RayvvinStoreProvider")
  return ctx
}
