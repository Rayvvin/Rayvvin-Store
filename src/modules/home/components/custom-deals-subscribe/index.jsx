"use client"

import { useState } from "react"
import { motion } from "framer-motion"

const CustomDealsSubscribe = () => {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState("idle") // idle, loading, success, error

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email) return
    setStatus("loading")
    setTimeout(() => {
      setStatus("success")
      setEmail("")
    }, 1200)
  }

  return (
    <div className="relative w-full overflow-hidden  bg-neutral-900 border border-neutral-800 p-8 md:p-12 lg:p-16 my-12 shadow-[0_12px_40px_rgba(0,0,0,0.25)]">
      {/* Background glow effects */}
      <div className="absolute -left-20 -top-20 w-80 h-80 bg-[#3D8B7A]/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#FFB447]/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <span className="inline-block text-xs font-bold text-[#3D8B7A] tracking-widest uppercase mb-3 px-3 py-1 bg-[#3D8B7A]/10 rounded-full">
            Newsletter
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Unlock exclusive offers, weekly recipes & trends
          </h2>
          <p className="mt-4 text-neutral-400 text-sm md:text-base max-w-md">
            Join the Rayvvin community and get 10% off your first grocery order, plus handpicked fashion collections straight to your inbox.
          </p>
        </div>
        
        <div className="w-full lg:pl-8">
          {status === "success" ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-emerald-500/10 border border-emerald-500/30 p-6 rounded-2xl text-center"
            >
              <h3 className="text-lg font-bold text-emerald-400">Welcome to Rayvvin!</h3>
              <p className="text-sm text-neutral-300 mt-2">
                Thank you for subscribing. Check your inbox for your 10% discount code.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubscribe} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-grow bg-neutral-800/80 border border-neutral-700 rounded-xl px-5 py-4 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#3D8B7A] focus:border-transparent transition-all"
                  required
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="bg-[#3D8B7A] hover:bg-[#327365] disabled:bg-neutral-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-[#3D8B7A]/20 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {status === "loading" ? "Subscribing..." : "Subscribe"}
                </button>
              </div>
              <p className="text-xs text-neutral-500 text-center sm:text-left">
                By subscribing, you agree to our privacy policy and terms. We never spam.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default CustomDealsSubscribe
