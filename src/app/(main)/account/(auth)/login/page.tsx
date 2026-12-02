import { Metadata } from "next"
import { ShopperAccountView } from "@modules/rayvvin/pages/ShopperAccountView"

export const metadata: Metadata = {
  title: "Sign In",
}

export default function AccountLoginPage() {
  return <ShopperAccountView />
}
