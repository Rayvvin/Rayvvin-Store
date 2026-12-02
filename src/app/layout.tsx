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
      <body className="min-h-screen bg-[#FAF9F6] text-[#09322C] antialiased">
        <RayvvinStoreProvider>
          {children}
          <Toaster richColors position="bottom-right" />
        </RayvvinStoreProvider>
      </body>
    </html>
  )
}
