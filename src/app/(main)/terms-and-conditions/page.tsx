import { Metadata } from "next"
import TermsContent from "./terms-content"

export const metadata: Metadata = {
  title: "Terms & Conditions | Rayvvin",
  description: "Customer terms and conditions governing shopping and account usage on our platform.",
}

export default function TermsAndConditions() {
  return <TermsContent />
}
