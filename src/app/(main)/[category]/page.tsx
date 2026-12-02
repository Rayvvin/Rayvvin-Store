import { CatalogueExplorerView } from "@modules/rayvvin/pages/CatalogueExplorerView"

export default function CategoryPage({ params }: { params: { category: string } }) {
  return <CatalogueExplorerView initialCategorySlug={params.category} />
}
