import { Metadata } from "next"
import { UkShopfrontView } from "@modules/rayvvin/pages/UkShopsViews"

export const metadata: Metadata = {
  title: "UK Shopfront",
}

export default function ShopfrontPage({ params }: { params: { id: string } }) {
  return <UkShopfrontView storeId={params.id} />
}
