import { CatalogueExplorerView } from "@modules/rayvvin/pages/CatalogueExplorerView"

export default function SubcategoryPage({ params }: { params: { category: string } }) {
  return <CatalogueExplorerView initialCategorySlug={params.category} />
}
