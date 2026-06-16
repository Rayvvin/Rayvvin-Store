const { createClient } = require("@supabase/supabase-js")

const supabaseUrl = "https://qqhnbezrwcbdyidfudcs.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFxaG5iZXpyd2NiZHlpZGZ1ZGNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzkxOTg0MTIsImV4cCI6MjA1NDc3NDQxMn0.CkpiVMx25MMW00o1KdTAV61PmDBHK3Xkly1EglpESoY"

console.log("URL:", supabaseUrl)
console.log("KEY length:", supabaseKey.length)

const supabase = createClient(supabaseUrl, supabaseKey)

async function run() {
  try {
    const { data, error } = await supabase.from("product").select("*").limit(2)
    console.log("Product error:", error)
    console.log("Product data count:", data ? data.length : 0)
    if (data && data.length > 0) {
      console.log("First product details:", {
        id: data[0].id,
        store_id: data[0].store_id,
        title: data[0].title
      })
      const storeId = data[0].store_id
      if (storeId) {
        const { data: storeData, error: storeError } = await supabase.from("store").select("*").eq("id", storeId).single()
        console.log("Store error:", storeError)
        console.log("Store data:", storeData)
      } else {
        console.log("First product has no store_id")
      }
    }
  } catch (err) {
    console.error("Catch error:", err)
  }
}
run()
