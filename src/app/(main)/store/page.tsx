import { Metadata } from "next"
import { CatalogueExplorerView } from "@modules/rayvvin/pages/CatalogueExplorerView"

export const metadata: Metadata = {
  title: "Shop UK Aisles",
}

export default function StorePage() {
  return <CatalogueExplorerView />
}
