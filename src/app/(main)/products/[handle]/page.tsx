import { Metadata } from "next"
import { ProductDetailView } from "@modules/rayvvin/pages/ProductDetailView"

export const metadata: Metadata = {
  title: "UK Produce Details",
}

export default function ProductPage({ params }: { params: { handle: string } }) {
  return <ProductDetailView handle={params.handle} />
}
