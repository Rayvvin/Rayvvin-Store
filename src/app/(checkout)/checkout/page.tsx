import { Metadata } from "next"
import { StorefrontHeader } from "@modules/rayvvin/components/StorefrontHeader"
import { StorefrontFooter } from "@modules/rayvvin/components/StorefrontFooter"
import { UkCheckoutView } from "@modules/rayvvin/pages/UkCheckoutView"

export const metadata: Metadata = {
  title: "Protected UK Checkout (£ GBP)",
}

export default function CheckoutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] pb-16 md:pb-0">
      <StorefrontHeader />
      <main className="flex-1">
        <UkCheckoutView />
      </main>
      <StorefrontFooter />
    </div>
  )
}
