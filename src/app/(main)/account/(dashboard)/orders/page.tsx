import { Metadata } from "next"
import { ShopperAccountView } from "@modules/rayvvin/pages/ShopperAccountView"

export const metadata: Metadata = {
  title: "My UK Orders",
}

export default function AccountOrdersPage() {
  return <ShopperAccountView />
}
