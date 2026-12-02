import { Metadata } from "next"
import { UkCheckoutView } from "@modules/rayvvin/pages/UkCheckoutView"

export const metadata: Metadata = {
  title: "UK Basket & Checkout",
}

export default function CartPage() {
  return <UkCheckoutView />
}
