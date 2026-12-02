import { Metadata } from "next"
import { CatalogueExplorerView } from "@modules/rayvvin/pages/CatalogueExplorerView"

export const metadata: Metadata = {
  title: "UK Produce Aisles",
  description: "Explore authentic African groceries and fresh produce delivered across the UK in £ GBP.",
}

export default function ProductsPage() {
  return <CatalogueExplorerView />
}
