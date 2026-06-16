"use client"

import { useAccount } from "@lib/context/account-context"
import UnderlineLink from "@modules/common/components/underline-link"
import Spinner from "@modules/common/icons/spinner"
import React, { useEffect } from "react"
import AccountNav from "../components/account-nav"
import { motion } from "framer-motion"

const AccountLayout: React.FC = ({ children }) => {
  const { customer, retrievingCustomer, checkSession } = useAccount()

  useEffect(() => {
    checkSession()
  }, [checkSession])

  if (retrievingCustomer || !customer) {
    return (
      <div className="flex items-center justify-center w-full min-h-[640px] h-full text-gray-900 bg-[#fcfcfc]">
        <Spinner size={36} />
      </div>
    )
  }

  return (
    <div className="flex-1 small:py-12 bg-[#fcfcfc] min-h-screen">
      <div className="flex-1 h-full max-w-7xl mx-auto flex flex-col">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 small:grid-cols-[240px_1fr] px-4 small:px-8 py-6 small:py-8 gap-6 md:gap-8"
        >
          {/* Sidebar Nav Widget */}
          <div className="bg-white border border-neutral-100 rounded-2xl py-6 shadow-[0_4px_24px_rgba(0,0,0,0.01)] h-fit">
            <AccountNav />
          </div>

          {/* Details Content Widget */}
          <div className="flex-grow bg-white border border-neutral-100 p-6 small:p-8 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.01)]">
            {children}
          </div>
        </motion.div>

        {/* Got Questions footer */}
        <div className="flex flex-col small:flex-row items-start small:items-center justify-between border-t border-neutral-100 mx-8 py-12 gap-y-4">
          <div>
            <h3 className="text-lg font-bold text-neutral-800 mb-1">Got questions?</h3>
            <span className="text-xs text-neutral-500">
              You can find frequently asked questions and answers on our customer service page.
            </span>
          </div>
          <div>
            <UnderlineLink href="/customer-service">
              Customer Service
            </UnderlineLink>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AccountLayout
