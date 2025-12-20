import { useQuery } from "@tanstack/react-query"

export const useHybridSearch = (query: string) => {
  return useQuery({
    queryKey: ["hybrid-search", query],
    queryFn: async () => {
      if (!query.trim()) {
        return []
      }

      const response = await fetch("/api/supabase-proxy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          functionName: "hybrid-search-api",
          supabaseBaseUrl: "https://qqhnbezrwcbdyidfudcs.supabase.co",
          action: "hybrid_search",
          query: query.trim(),
          match_count: 10,
          rrf_k: 60,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to perform hybrid search")
      }

      const data = await response.json()

      if (!data || !data.docs) {
        return []
      }

      // Extract product_ids from the docs
      const productIds = data.docs
        .map((doc: any) => doc.product_id)
        .filter(Boolean)
      console.log("Hybrid search product IDs:", productIds)
      return productIds
    },
    enabled: !!query.trim(), // Only run query if query is not empty
  })
}
