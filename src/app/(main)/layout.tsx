import { StorefrontHeader } from "@modules/rayvvin/components/StorefrontHeader"
import { StorefrontFooter } from "@modules/rayvvin/components/StorefrontFooter"

export default function PageLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] pb-16 md:pb-0">
      <StorefrontHeader />
      <main className="flex-1">{children}</main>
      <StorefrontFooter />
    </div>
  )
}
