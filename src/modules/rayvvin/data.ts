import { createClient, SupabaseClient } from "@supabase/supabase-js"
import {
  AppliedPromo,
  StorefrontCategory,
  StorefrontProduct,
  StorefrontShop,
  StorefrontVariant,
} from "./types"

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_VITE_BASE_URL ||
  process.env.NEXT_PUBLIC_BASE_URL ||
  "https://qqhnbezrwcbdyidfudcs.supabase.co"

const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_VITE_ANON_KEY ||
  process.env.NEXT_PUBLIC_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFxaG5iZXpyd2NiZHlpZGZ1ZGNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzkxOTg0MTIsImV4cCI6MjA1NDc3NDQxMn0.CkpiVMx25MMW00o1KdTAV61PmDBHK3Xkly1EglpESoY"

export const MEDUSA_URL = (
  process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000"
).replace(/\/+$/, "")

let _sb: SupabaseClient | null = null
export function getStoreSupabase(): SupabaseClient {
  if (!_sb) {
    _sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  }
  return _sb
}

const gbpFormatter = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatGbpPence(pence: number | null | undefined): string {
  return gbpFormatter.format(Number(pence || 0) / 100)
}

export function formatUkPostcode(raw: string): string {
  const clean = String(raw || "").toUpperCase().replace(/[^A-Z0-9]/g, "")
  if (clean.length > 3) {
    return `${clean.slice(0, clean.length - 3)} ${clean.slice(-3)}`
  }
  return clean
}

export function safeStr(v: unknown): string {
  if (v == null) return ""
  if (typeof v === "string") {
    const t = v.trim()
    return t === "[object Object]" || t === "{}" ? "" : t
  }
  if (typeof v === "number" || typeof v === "boolean") return String(v)
  if (typeof v === "object") {
    const obj = v as Record<string, unknown>
    for (const k of ["name", "label", "title", "value", "city"]) {
      if (typeof obj[k] === "string" && (obj[k] as string).trim()) {
        return (obj[k] as string).trim()
      }
    }
  }
  return ""
}

export const UK_DELIVERY_OPTIONS = [
  {
    id: "uk_courier",
    label: "Royal Mail Tracked 24 / DPD Next Day",
    eta: "Next working day across the UK",
    feePence: 495,
    freeOverPence: 6000,
  },
  {
    id: "chilled_courier",
    label: "DPD Fresh Insulated Cold-Chain Box",
    eta: "Next day · chilled 0–5°C & frozen gel packs",
    feePence: 495,
    freeOverPence: 6000,
  },
  {
    id: "local_van",
    label: "Local Same-Day Shop Van",
    eta: "Same day in surrounding UK postcodes",
    feePence: 495,
    freeOverPence: 6000,
  },
  {
    id: "click_collect",
    label: "In-Store Click & Collect",
    eta: "Free · ready at the UK shop counter",
    feePence: 0,
    freeOverPence: 0,
  },
]

export const ORIGIN_NAMES: Record<string, string> = {
  NG: "Nigeria",
  GB: "United Kingdom",
  GH: "Ghana",
  CM: "Cameroon",
  KE: "Kenya",
  ZA: "South Africa",
  CI: "Côte d'Ivoire",
  SL: "Sierra Leone",
  UG: "Uganda",
  JM: "Jamaica",
}

export const SPECIALTY_LABELS: Record<string, string> = {
  african_groceries: "African & Nigerian Supermarket",
  fresh_produce: "Fresh Yams, Plantain & Greens",
  butcher_fish: "Halal Meats, Dried & Smoked Fish",
  swallow_grains: "Swallow Flours, Garri & Grains",
  spices_oils: "Palm Oil, Condiments & Spices",
  snacks_drinks: "Snacks, Bakery & Beverages",
  herbal_wellness: "Herbal Extracts & Natural Wellness",
  beauty_hair: "Afro Haircare & Cosmetics",
  heritage_fashion: "Ankara, Aso-Oke & Diaspora Fashion",
}

function mapShopRow(row: any, productCount = 0): StorefrontShop {
  const m = row.metadata && typeof row.metadata === "object" ? row.metadata : {}
  const tr = safeStr(m.trading_status).toLowerCase()
  const tradingStatus: "open" | "busy" | "paused" =
    tr === "busy" ? "busy" : tr === "paused" ? "paused" : "open"
  const modes = Array.isArray(m.delivery_modes) && m.delivery_modes.length > 0
    ? m.delivery_modes.map((x: any) => String(x))
    : ["uk_courier", "click_collect"]

  return {
    id: String(row.id),
    name: safeStr(row.name) || "Rayvvin UK Shop",
    currencyCode: String(row.default_currency_code || "gbp").toLowerCase(),
    city: safeStr(m.city) || "United Kingdom",
    county: safeStr(m.county || m.province),
    postcode: safeStr(m.postcode || m.postal_code).toUpperCase(),
    address: safeStr(m.address),
    phone: safeStr(m.phone),
    tagline: safeStr(m.tagline) || "Authentic African & Nigerian produce in the UK",
    description: safeStr(m.description),
    specialty: safeStr(m.specialty) || "african_groceries",
    foodHygieneRating: safeStr(m.food_hygiene_rating) || "5",
    tradingStatus,
    isVerified: m.is_verified !== false,
    isFeatured: m.is_featured === true,
    logoUrl: safeStr(m.logo),
    bannerUrl: safeStr(m.banner || m.banner_url),
    deliveryModes: modes,
    openingHours:
      m.opening_hours && typeof m.opening_hours === "object"
        ? m.opening_hours
        : {
            mon: "09:00 - 19:00",
            tue: "09:00 - 19:00",
            wed: "09:00 - 19:00",
            thu: "09:00 - 19:00",
            fri: "09:00 - 20:00",
            sat: "09:00 - 20:00",
            sun: "11:00 - 17:00",
          },
    clickCollectLeadTime: safeStr(m.click_collect_lead_time) || "Ready within 2 hours",
    clickCollectInstructions: safeStr(m.click_collect_instructions),
    coldChainNote: safeStr(m.cold_chain_note),
    freeDeliveryThresholdGbp: Number(m.free_delivery_threshold_gbp || 60),
    productCount,
  }
}

export async function fetchMarketplaceSnapshot(): Promise<{
  shops: StorefrontShop[]
  categories: StorefrontCategory[]
  products: StorefrontProduct[]
}> {
  const sb = getStoreSupabase()
  const [stRes, catRes, prodRes, linkRes, varRes] = await Promise.all([
    sb.from("store").select("*").order("created_at", { ascending: false }),
    sb.from("product_category").select("id, name, handle").order("name"),
    sb
      .from("product")
      .select("*")
      .eq("status", "published")
      .is("deleted_at", null)
      .order("created_at", { ascending: false })
      .limit(240),
    sb.from("product_category_product").select("product_id, product_category_id"),
    sb
      .from("product_variant")
      .select("id, title, product_id, sku, inventory_quantity, allow_backorder")
      .is("deleted_at", null)
      .limit(1200),
  ])

  const pRows = prodRes.data || []
  const pIds = new Set(pRows.map((p: any) => String(p.id)))
  const activeVars = (varRes.data || []).filter((v: any) => pIds.has(String(v.product_id)))
  const vIds = activeVars.map((v: any) => String(v.id))

  const priceByVar = new Map<string, { amount: number; currency: string }>()
  if (vIds.length > 0) {
    const { data: joins } = await sb
      .from("product_variant_money_amount")
      .select("variant_id, money_amount_id")
      .in("variant_id", vIds.slice(0, 800))
      .is("deleted_at", null)

    const maIds = Array.from(
      new Set((joins || []).map((j: any) => j.money_amount_id).filter(Boolean))
    )
    if (maIds.length > 0) {
      const { data: mas } = await sb
        .from("money_amount")
        .select("id, amount, currency_code")
        .in("id", maIds.slice(0, 800))
        .is("deleted_at", null)
      const maMap = new Map((mas || []).map((m: any) => [String(m.id), m]))
      for (const j of joins || []) {
        const vid = String(j.variant_id)
        const ma: any = maMap.get(String(j.money_amount_id))
        if (!ma) continue
        const isGbp = String(ma.currency_code || "").toLowerCase() === "gbp"
        if (isGbp || !priceByVar.has(vid)) {
          priceByVar.set(vid, {
            amount: Number(ma.amount || 0),
            currency: String(ma.currency_code || "gbp").toLowerCase(),
          })
        }
      }
    }
  }

  const varsByProd = new Map<string, StorefrontVariant[]>()
  for (const v of activeVars) {
    const pid = String(v.product_id)
    const pr = priceByVar.get(String(v.id))
    const list = varsByProd.get(pid) || []
    list.push({
      id: String(v.id),
      title: safeStr(v.title) || "Standard Pack",
      sku: safeStr(v.sku),
      inventoryQuantity: Number(v.inventory_quantity || 0),
      allowBackorder: v.allow_backorder === true,
      pricePence: pr?.amount || 0,
      currencyCode: pr?.currency || "gbp",
    })
    varsByProd.set(pid, list)
  }

  const rawCats = (catRes.data || []) as Array<{ id: string; name: string; handle: string }>
  const catMap = new Map(rawCats.map((c) => [String(c.id), c]))
  const catsByProd = new Map<string, Array<{ id: string; name: string; handle: string }>>()
  const catCounts = new Map<string, number>()

  for (const link of linkRes.data || []) {
    const pid = String(link.product_id)
    if (!pIds.has(pid)) continue
    const c = catMap.get(String(link.product_category_id))
    if (!c) continue
    const arr = catsByProd.get(pid) || []
    arr.push(c)
    catsByProd.set(pid, arr)
    catCounts.set(c.id, (catCounts.get(c.id) || 0) + 1)
  }

  const countByStore = new Map<string, number>()
  for (const p of pRows) {
    if (p.store_id) {
      countByStore.set(String(p.store_id), (countByStore.get(String(p.store_id)) || 0) + 1)
    }
  }

  const shops: StorefrontShop[] = (stRes.data || []).map((s: any) =>
    mapShopRow(s, countByStore.get(String(s.id)) || 0)
  )
  const shopMap = new Map(shops.map((s) => [s.id, s]))

  const products: StorefrontProduct[] = pRows
    .map((p: any) => {
      const pid = String(p.id)
      const meta = p.metadata && typeof p.metadata === "object" ? p.metadata : {}
      const st = p.store_id ? shopMap.get(String(p.store_id)) : undefined
      const variants = varsByProd.get(pid) || []
      const primaryPrice = variants.find((v) => v.pricePence > 0)?.pricePence || 0
      const rawStorage = safeStr(meta.storage_type).toLowerCase()
      const storageType: "ambient" | "chilled" | "frozen" =
        rawStorage === "chilled"
          ? "chilled"
          : rawStorage === "frozen"
          ? "frozen"
          : "ambient"

      return {
        id: pid,
        handle: safeStr(p.handle) || pid,
        title: safeStr(p.title) || "African Produce",
        subtitle: safeStr(p.subtitle),
        description: safeStr(p.description),
        thumbnail: safeStr(p.thumbnail),
        gallery: safeStr(p.thumbnail) ? [safeStr(p.thumbnail)] : [],
        storeId: st?.id || safeStr(p.store_id),
        storeName: st?.name || "Rayvvin UK Grocer",
        storeLocation: [st?.city, st?.postcode].filter(Boolean).join(" · ") || "United Kingdom",
        originCountry: safeStr(p.origin_country).toUpperCase() || "NG",
        weightGrams: p.weight ? Number(p.weight) : null,
        storageType,
        packSize: safeStr(meta.pack_size),
        brand: safeStr(meta.brand),
        allergens: safeStr(meta.allergens),
        shelfLife: safeStr(meta.shelf_life),
        dietaryTags: Array.isArray(meta.dietary_tags)
          ? meta.dietary_tags.map((t: any) => String(t))
          : [],
        categories: catsByProd.get(pid) || [],
        variants,
        pricePence: primaryPrice,
        inStock: variants.some((v) => v.allowBackorder || v.inventoryQuantity > 0),
      }
    })
    .filter((p) => p.pricePence > 0)

  const categories: StorefrontCategory[] = rawCats.map((c) => ({
    id: c.id,
    name: c.name,
    handle: c.handle,
    productCount: catCounts.get(c.id) || 0,
  }))

  return { shops, categories, products }
}

export async function fetchProductGalleryUrls(productId: string): Promise<string[]> {
  const sb = getStoreSupabase()
  const { data: joins } = await sb
    .from("product_images")
    .select("image_id")
    .eq("product_id", productId)
  const ids = (joins || []).map((j: any) => j.image_id).filter(Boolean)
  if (!ids.length) return []
  const { data: imgs } = await sb
    .from("image")
    .select("url")
    .in("id", ids)
    .is("deleted_at", null)
  return (imgs || []).map((i: any) => safeStr(i.url)).filter(Boolean)
}

export async function validateUkPromo(code: string): Promise<{
  valid: boolean
  promo?: AppliedPromo
  message?: string
}> {
  try {
    const res = await fetch(`${MEDUSA_URL}/store/uk-checkout/validate-promo`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    })
    const json = await res.json().catch(() => null)
    if (res.ok && json?.valid && json?.promo) {
      return {
        valid: true,
        promo: {
          code: json.promo.code,
          type: json.promo.type,
          value: Number(json.promo.value || 0),
          description: json.promo.description || "",
          storeId: json.promo.store_id || null,
        },
      }
    }
    return { valid: false, message: json?.message || "Invalid promo code." }
  } catch {
    return { valid: false, message: "Could not validate promo code right now." }
  }
}

export async function submitUkCheckout(payload: {
  email: string
  firstName: string
  lastName: string
  phone: string
  address1: string
  address2: string
  city: string
  county: string
  postcode: string
  deliveryMode: string
  deliveryNote: string
  promoCode?: string
  items: Array<{ variant_id: string; quantity: number }>
}) {
  const res = await fetch(`${MEDUSA_URL}/store/uk-checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
  const json = await res.json().catch(() => null)
  if (!res.ok || !json?.success) {
    throw new Error(json?.message || `Checkout failed (HTTP ${res.status})`)
  }
  return json
}

export async function createUkCryptoSession(payload: {
  email: string
  firstName: string
  lastName: string
  phone: string
  address1: string
  address2: string
  city: string
  county: string
  postcode: string
  currency: string
  items: Array<{ variant_id: string; quantity: number }>
}) {
  const res = await fetch(`${MEDUSA_URL}/store/uk-checkout/crypto-session`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
  const json = await res.json().catch(() => null)
  if (!res.ok || !json?.success) {
    throw new Error(json?.message || `Crypto session failed (HTTP ${res.status})`)
  }
  return json as {
    success: boolean
    cart_id: string
    invoice_id: string
    invoice_url?: string | null
    currency: string
    pay_address: string
    pay_amount: string
    qr_code: string
  }
}

export async function switchCryptoNetwork(cartId: string, currency: string) {
  const res = await fetch(`${MEDUSA_URL}/store/coinpayments/address`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ cart_id: cartId, currency }),
  })
  const json = await res.json().catch(() => null)
  if (!res.ok || !json?.success) {
    throw new Error(json?.message || `Could not switch coin network (HTTP ${res.status})`)
  }
  const details = json.payment_session?.data?.payment_details || {}
  return {
    pay_address: details.payAddress || details.address || "",
    pay_amount: String(details.payAmount || details.amount || ""),
    qr_code: details.qrCode || "",
  }
}

export async function checkUkCryptoOrderStatus(cartId: string) {
  const res = await fetch(
    `${MEDUSA_URL}/store/uk-checkout/crypto-status/${encodeURIComponent(cartId)}`
  )
  const json = await res.json().catch(() => null)
  if (!res.ok || !json) return { confirmed: false }
  return json as { confirmed: boolean; order_id?: string; display_id?: number }
}

export async function fetchMyUkOrders() {
  const sb = getStoreSupabase()
  const { data } = await sb.auth.getSession()
  const token = data?.session?.access_token
  if (!token) return []
  const res = await fetch(`${MEDUSA_URL}/store/uk-checkout/my-orders`, {
    headers: { "sb-access-token": token },
  })
  const json = await res.json().catch(() => null)
  if (!res.ok) return []
  return json?.orders || []
}
