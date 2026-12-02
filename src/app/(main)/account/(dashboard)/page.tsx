import { Metadata } from "next"
import { ShopperAccountView } from "@modules/rayvvin/pages/ShopperAccountView"

export const metadata: Metadata = {
  title: "My UK Account & Orders",
}

export default function AccountPage() {
  return <ShopperAccountView />
}
