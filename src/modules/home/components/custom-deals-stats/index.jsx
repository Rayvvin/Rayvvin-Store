"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const CustomDealsStats = () => {
  const stats = [
    { value: "230+", label: "Trusted Sellers", description: "Vetted local & international vendors", color: "text-[#3D8B7A]" },
    { value: "300k+", label: "Happy Shoppers", description: "Active customers across the UK", color: "text-[#FFB447]" },
    { value: "99.9%", label: "Satisfaction Rate", description: "From verified order reviews", color: "text-[#4CA6A4]" },
    { value: "24/7", label: "Dedicated Support", description: "Always here when you need help", color: "text-rose-400" },
  ]

  return (
    <div className="relative w-full overflow-hidden bg-neutral-900 py-16 md:py-24">
      {/* Background glow effects */}
      <div className="absolute -right-20 -top-20 w-96 h-96 bg-[#3D8B7A]/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-[#FFB447]/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/3 text-left space-y-4">
          <span className="inline-block text-xs font-bold text-[#FFB447] tracking-widest uppercase mb-1 px-3 py-1 bg-[#FFB447]/10 rounded-full">
            Our Marketplace
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Rayvvin in Numbers
          </h2>
          <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
            We connect thousands of buyers with premium vendors to deliver the best quality groceries and fashion across regions.
          </p>
        </div>
        
        <div className="lg:w-2/3 w-full grid grid-cols-1 sm:grid-cols-2 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-neutral-800/50 backdrop-blur-md border border-neutral-700/50 p-6 rounded-2xl flex flex-col justify-between hover:border-neutral-600 transition-all duration-300 group"
            >
              <div>
                <span className={`text-4xl font-black ${stat.color} block mb-1 group-hover:scale-105 transition-transform origin-left duration-300`}>
                  {stat.value}
                </span>
                <h3 className="text-lg font-bold text-white mb-2">{stat.label}</h3>
                <p className="text-xs text-neutral-400 leading-normal">{stat.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CustomDealsStats
