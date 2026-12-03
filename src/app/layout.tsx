import { Metadata } from "next"
import { Toaster } from "sonner"
import { RayvvinStoreProvider } from "@modules/rayvvin/context/RayvvinStoreContext"
import "styles/globals.css"

export const metadata: Metadata = {
  title: {
    default: "Rayvvin UK — Britain's African & Nigerian Produce Marketplace",
    template: "%s | Rayvvin UK",
  },
  description:
    "Shop fresh yams, swallow flours, palm oil, smoked fish, spices, and diaspora essentials from trusted UK African grocery shops in £ GBP.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-GB">
      <body className="min-h-screen bg-[#FBF8F2] text-[#0A2E28] antialiased selection:bg-[#C9582B]/20 selection:text-[#0A2E28]">
        <RayvvinStoreProvider>
          {children}
          <Toaster richColors position="bottom-right" />
        </RayvvinStoreProvider>
      </body>
    </html>
  )
}
