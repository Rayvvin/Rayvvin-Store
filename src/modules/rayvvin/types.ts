export interface StorefrontCategory {
  id: string
  name: string
  handle: string
  productCount: number
}

export interface StorefrontShop {
  id: string
  name: string
  currencyCode: string
  city: string
  county: string
  postcode: string
  address: string
  phone: string
  tagline: string
  description: string
  specialty: string
  foodHygieneRating: string
  tradingStatus: "open" | "busy" | "paused"
  isVerified: boolean
  isFeatured: boolean
  logoUrl: string
  bannerUrl: string
  deliveryModes: string[]
  openingHours: Record<string, string>
  clickCollectLeadTime: string
  clickCollectInstructions: string
  coldChainNote: string
  freeDeliveryThresholdGbp: number
  productCount: number
}

export interface StorefrontVariant {
  id: string
  title: string
  sku: string
  inventoryQuantity: number
  allowBackorder: boolean
  pricePence: number
  currencyCode: string
}

export interface StorefrontProduct {
  id: string
  handle: string
  title: string
  subtitle: string
  description: string
  thumbnail: string
  gallery: string[]
  storeId: string
  storeName: string
  storeLocation: string
  originCountry: string
  weightGrams: number | null
  storageType: "ambient" | "chilled" | "frozen"
  packSize: string
  brand: string
  allergens: string
  shelfLife: string
  dietaryTags: string[]
  categories: Array<{ id: string; name: string; handle: string }>
  variants: StorefrontVariant[]
  pricePence: number
  inStock: boolean
}

export interface BasketItem {
  variantId: string
  productId: string
  handle: string
  title: string
  variantTitle: string
  thumbnail: string
  storeId: string
  storeName: string
  storageType: "ambient" | "chilled" | "frozen"
  unitPricePence: number
  quantity: number
}

export interface AppliedPromo {
  code: string
  type: "percentage" | "fixed"
  value: number
  description: string
  storeId: string | null
}
