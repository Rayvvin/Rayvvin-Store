"use client"

import { motion } from "framer-motion"
import { BiSolidTruck, BiSolidLockAlt, BiStore, BiSupport } from "react-icons/bi"

const ServicesCarousel = ({ title }) => {
  const services = [
    {
      icon: BiSolidTruck,
      title: "Express Delivery",
      description: "Fast, temperature-controlled home delivery directly to your doorstep across the UK.",
      bg: "bg-[#EAF5F2]",
      border: "border-[#d6ebe5]",
      iconColor: "text-[#3D8B7A]",
      glow: "hover:shadow-[0_12px_30px_rgba(61,139,122,0.08)]",
    },
    {
      icon: BiSolidLockAlt,
      title: "Secure Payments",
      description: "Fully encrypted transaction gateways (Paystack, PayPal, Stripe) with 100% security.",
      bg: "bg-[#FAF5EE]",
      border: "border-[#f2e7d7]",
      iconColor: "text-[#E09A55]",
      glow: "hover:shadow-[0_12px_30px_rgba(224,154,85,0.08)]",
    },
    {
      icon: BiStore,
      title: "Verified Stores",
      description: "Vetted local and regional partner stores ensuring authentic groceries & premium fashion.",
      bg: "bg-blue-50/50",
      border: "border-blue-100",
      iconColor: "text-blue-500",
      glow: "hover:shadow-[0_12px_30px_rgba(59,130,246,0.08)]",
    },
    {
      icon: BiSupport,
      title: "24/7 Service Desk",
      description: "Our dedicated support team is always available to help with track-and-trace & orders.",
      bg: "bg-rose-50/50",
      border: "border-rose-100",
      iconColor: "text-rose-500",
      glow: "hover:shadow-[0_12px_30px_rgba(244,63,94,0.08)]",
    },
  ]

  return (
    <div className="py-12">
      {/* Section Header */}
      <div className="mb-10 text-left">
        <span className="inline-block text-[10px] font-bold text-[#3D8B7A] tracking-wider uppercase mb-2 px-3 py-1 bg-[#3D8B7A]/10 rounded-full">
          Our Services
        </span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-neutral-800 tracking-tight leading-tight">
          {title || "Safe Shopping & Delivery Services"}
        </h2>
        <p className="text-xs text-neutral-500 mt-2 max-w-lg">
          Rayvvin guarantees freshness, security, and dedicated service at every step of your shopping journey.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, index) => {
          const IconComponent = service.icon
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group flex flex-col justify-between p-6 rounded-2xl bg-white border border-neutral-100 transition-all duration-300 ${service.glow} hover:-translate-y-1`}
            >
              <div>
                {/* Icon wrapper */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${service.bg} border ${service.border} transition-colors duration-300`}>
                  <IconComponent className={`text-2xl ${service.iconColor} group-hover:scale-110 transition-transform duration-300`} />
                </div>
                
                {/* Content */}
                <h3 className="text-lg font-bold text-neutral-800 mb-2 group-hover:text-neutral-900 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
              
              {/* Decorative accent bottom link/indicator */}
              <div className="mt-6 flex items-center text-xs font-semibold text-[#3D8B7A] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Learn More →
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default ServicesCarousel
