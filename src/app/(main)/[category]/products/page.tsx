import { CatalogueExplorerView } from "@modules/rayvvin/pages/CatalogueExplorerView"

export default function CategoryProductsPage({ params }: { params: { category: string } }) {
  return <CatalogueExplorerView initialCategorySlug={params.category} />
}
