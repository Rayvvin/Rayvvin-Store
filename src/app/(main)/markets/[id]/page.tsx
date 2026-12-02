import { redirect } from "next/navigation"

export default function LegacyMarketIdRedirect() {
  redirect("/stores")
}
