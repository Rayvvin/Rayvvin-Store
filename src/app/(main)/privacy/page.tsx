import { Metadata } from "next"
import PrivacyContent from "./privacy-content"

export const metadata: Metadata = {
  title: "Privacy Policy | Rayvvin",
  description: "Learn more about how we collect, protect, and handle your personal data.",
}

export default function Privacy() {
  return <PrivacyContent />
}
