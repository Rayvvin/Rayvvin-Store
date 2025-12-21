import { useQuery } from "@tanstack/react-query"
import { createClient } from "@supabase/supabase-js"
import { PricedProduct } from "@medusajs/medusa/dist/types/pricing"

export const useRelatedProductIds = (product: PricedProduct) => {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_VITE_BASE_URL!,
    process.env.NEXT_PUBLIC_ANON_KEY!
  )

  return useQuery({
    queryKey: ["related-product-ids", product.id],
    queryFn: async () => {
      // Query documents table for the product_id to get doc_id
      const { data: docs, error: docError } = await supabase
        .from("documents")
        .select("id")
        .eq("product_id", product.id)

      if (docError) {
        console.error("Error fetching document:", docError)
        return []
      }

      if (!docs || docs.length === 0) {
        return []
      }

      const doc_id = docs[0].id

      // Invoke the hybrid-api via our server-side proxy to avoid CORS
      try {
        // Invoke the hybrid-api edge function
        // const { data, error } = await supabase.functions.invoke("hybrid-api", {
        //   body: { action: "recommend", doc_id: doc_id },
        // })

        // if (error) {
        //   console.error("Error invoking hybrid-api:", error)
        //   return []
        // }

        // if (!data || !data.docs) {
        //   return []
        // }
        // Allow the hook to provide the supabase function URL and function name.
        // Use a NEXT_PUBLIC override if present, otherwise default to the
        // known function URL.
        const DEFAULT_SUPABASE_FUNCTION_URL =
          (process.env.NEXT_PUBLIC_SUPABASE_FUNCTION_URL as string) ||
          "https://qqhnbezrwcbdyidfudcs.supabase.co/functions/v1/hybrid-api"

        const res = await fetch("/api/supabase-proxy", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "recommend",
            doc_id,
            // forward full function url so the proxy knows which function to call
            // supabaseFunctionUrl: DEFAULT_SUPABASE_FUNCTION_URL,
            // optionally also include functionName and base url if you prefer
            functionName: "hybrid-search-api",
            supabaseBaseUrl: "https://qqhnbezrwcbdyidfudcs.supabase.co",
          }),
        })

        if (!res.ok) {
          const text = await res.text().catch(() => "")
          console.error("hybrid-api proxy error:", res.status, text)
          return []
        }

        const json = await res.json().catch(() => null)
        // The proxied function might return an object with `data` or raw JSON.
        const payload = json ?? {}
        // console.log("hybrid-api proxy payload:", payload)

        // payload might already be an array of docs or an object with data.docs/docs
        const docs: any[] = Array.isArray(payload)
          ? payload
          : payload?.data?.docs ?? payload?.docs ?? null

        if (!docs || docs.length === 0) return []

        const extractProductId = (doc: any): string | null => {
          // common explicit fields
          if (doc.product_id) return String(doc.product_id)
          if (doc.productId) return String(doc.productId)
          if (typeof doc.id === "string" && doc.id.startsWith("prod_")) return doc.id

          // try various text-containing fields
          const candidates = [
            doc.content,
            doc.text,
            doc.metadata,
            doc.title,
            doc?.content?.[0]?.text,
          ]
          for (const c of candidates) {
            if (!c) continue
            const str = String(c)
            const m = str.match(/prod_[A-Za-z0-9_-]+/i)
            if (m) return m[0]
          }

          return null
        }

        const mainProductId = String(product.id)
        const rawProductIds = docs.map((d: any) => extractProductId(d)).filter(id => id !== mainProductId)
        // dedupe
        const productIds = Array.from(new Set(rawProductIds))
        console.log("Related product IDs from hybrid-api:", rawProductIds, productIds)
        return productIds
      } catch (err) {
        console.error("Error calling hybrid-api via proxy:", err)
        return []
      }
    },
  })
}
