import { Metadata } from "next"
import { UkShopsDirectoryView } from "@modules/rayvvin/pages/UkShopsViews"

export const metadata: Metadata = {
  title: "UK Partner Shops",
  description: "Browse verified African & Nigerian produce shops across London, Manchester, Birmingham, Lincoln, and the UK.",
}

export default function StoresPage() {
  return <UkShopsDirectoryView />
}
