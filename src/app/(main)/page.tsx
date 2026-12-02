import { Metadata } from "next"
import { HomeMarketplaceView } from "@modules/rayvvin/pages/HomeMarketplaceView"

export const metadata: Metadata = {
  title: "Rayvvin UK — Britain's African & Nigerian Produce Marketplace",
  description:
    "Order authentic African & Nigerian groceries, fresh greens, swallow flours, halal meats, and smoked fish from verified UK shops in £ GBP.",
}

export default function HomePage() {
  return <HomeMarketplaceView />
}
