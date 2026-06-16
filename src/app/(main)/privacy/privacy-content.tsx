"use client"

import React, { useState, useMemo } from "react"
import { FaSearch, FaChevronDown, FaLock, FaUserShield, FaRegFileAlt } from "react-icons/fa"

const PrivacyContent = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeSection, setActiveSection] = useState("intro")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const sections = useMemo(() => [
    {
      id: "intro",
      title: "Introduction",
      icon: FaRegFileAlt,
      content: (
        <div className="space-y-4">
          <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
            At Rayvvin, we are committed to protecting your privacy and ensuring
            the security of your personal information. This Privacy Policy
            outlines how we collect, use, and safeguard your data when you use our
            platform.
          </p>
          <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
            By using Rayvvin, you agree to the terms of this Privacy Policy. For
            any questions or concerns, please contact us at{" "}
            <a href="mailto:admin@rayvvin.com" className="text-[#3D8B7A] font-bold hover:underline">
              admin@rayvvin.com
            </a>.
          </p>
        </div>
      )
    },
    {
      id: "collect",
      title: "1. Information We Collect",
      icon: FaUserShield,
      content: (
        <div className="space-y-4">
          <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
            We collect information that helps us personalize and improve your experience on Rayvvin. This includes:
          </p>
          <ul className="list-none space-y-3 pl-1">
            {[
              "Personal details (e.g., name, email, phone number) provided during account creation or checkout.",
              "Payment information (processed securely through trusted payment gateways).",
              "Browsing and purchase history to improve your shopping experience.",
              "Location data to connect you with vendors in your region."
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-x-3 text-sm md:text-base text-neutral-600">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3D8B7A] mt-2.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    },
    {
      id: "use",
      title: "2. How We Use Your Information",
      icon: FaRegFileAlt,
      content: (
        <div className="space-y-4">
          <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
            Your data is used to provide a seamless buying experience. We utilize it for the following purposes:
          </p>
          <ul className="list-none space-y-3 pl-1">
            {[
              "To process orders and facilitate transactions.",
              "To personalize your shopping experience and recommend relevant products.",
              "To communicate with you about orders, promotions, and updates.",
              "To improve our platform and services based on user feedback and behavior."
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-x-3 text-sm md:text-base text-neutral-600">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3D8B7A] mt-2.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    },
    {
      id: "security",
      title: "3. Data Security",
      icon: FaLock,
      content: (
        <div className="space-y-4">
          <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
            Data security is a top priority at Rayvvin. We implement standard protocols to protect your info:
          </p>
          <ul className="list-none space-y-3 pl-1">
            {[
              "We use industry-standard encryption and security measures to protect your data.",
              "Your payment information is never stored on our servers."
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-x-3 text-sm md:text-base text-neutral-600">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3D8B7A] mt-2.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    },
    {
      id: "sharing",
      title: "4. Sharing Information",
      icon: FaUserShield,
      content: (
        <div className="space-y-4">
          <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
            We values your trust. Here is how we handle data sharing:
          </p>
          <ul className="list-none space-y-3 pl-1">
            {[
              "We do not sell or share your personal information with third parties for marketing purposes.",
              "Information may be shared with vendors solely for order fulfillment."
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-x-3 text-sm md:text-base text-neutral-600">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3D8B7A] mt-2.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    },
    {
      id: "rights",
      title: "5. Your Rights",
      icon: FaLock,
      content: (
        <div className="space-y-4">
          <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
            You maintain full rights over your data on our platform:
          </p>
          <ul className="list-none space-y-3 pl-1">
            {[
              "You have the right to access, update, or delete your personal information at any time.",
              "You can opt out of marketing communications by updating your preferences."
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-x-3 text-sm md:text-base text-neutral-600">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3D8B7A] mt-2.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    }
  ], [])

  const filteredSections = useMemo(() => {
    if (!searchQuery) return sections
    return sections.filter(
      (section) =>
        section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        section.id.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [searchQuery, sections])

  const scrollToSection = (id: string) => {
    setActiveSection(id)
    setMobileMenuOpen(false)
    const element = document.getElementById(id)
    if (element) {
      const yOffset = -100 
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: y, behavior: "smooth" })
    }
  }

  return (
    <div className="w-full bg-[#fcfcfc] min-h-screen pb-16">
      {/* Page Header banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#F0F7F6] via-white to-[#E2EFFD] py-12 md:py-16 border-b border-neutral-100">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#3D8B7A]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="content-container flex flex-col items-center text-center gap-y-4 relative z-10">
          <span className="text-[10px] text-[#3D8B7A] font-extrabold uppercase tracking-widest bg-[#3D8B7A]/10 px-3.5 py-1.5 rounded-full">
            Legal & Policy
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-neutral-900 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs md:text-sm text-neutral-500 max-w-md leading-relaxed">
            Learn more about how we collect, protect, and handle your personal data.
          </p>

          {/* Search bar */}
          <div className="w-full max-w-md relative mt-4">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
              <FaSearch className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search sections..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-neutral-200 focus:border-[#3D8B7A] focus:ring-1 focus:ring-[#3D8B7A]/20 bg-white shadow-sm transition-all focus:shadow-md text-xs md:text-sm focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="content-container mt-12 px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 items-start">
          
          {/* Left Navigation: Desktop sticky sidebar */}
          <aside className="hidden lg:block sticky top-28 bg-white border border-neutral-100 rounded-2xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.01)]">
            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest px-3 mb-4">
              Table of Contents
            </h3>
            <nav className="flex flex-col gap-y-1.5">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`w-full text-left px-4 py-3 text-xs md:text-sm font-semibold rounded-xl transition-all duration-150 flex items-center gap-x-3 ${
                    activeSection === section.id
                      ? "bg-[#3D8B7A]/10 text-[#3D8B7A]"
                      : "text-neutral-500 hover:text-neutral-800 hover:bg-neutral-50"
                  }`}
                >
                  <section.icon className={`w-3.5 h-3.5 ${activeSection === section.id ? "text-[#3D8B7A]" : "text-neutral-400"}`} />
                  <span className="line-clamp-1">{section.title}</span>
                </button>
              ))}
            </nav>
          </aside>

          {/* Left Navigation: Mobile floating selector */}
          <div className="lg:hidden w-full relative">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-full flex items-center justify-between px-4 py-3 bg-white border border-neutral-200 rounded-xl font-semibold text-neutral-700 text-sm shadow-sm"
            >
              <span className="flex items-center gap-x-2">
                <FaRegFileAlt className="text-[#3D8B7A]" />
                {sections.find((s) => s.id === activeSection)?.title || "Select Section"}
              </span>
              <FaChevronDown className={`w-3 h-3 text-neutral-400 transition-transform ${mobileMenuOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileMenuOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-neutral-200 rounded-xl shadow-lg z-50 p-2 flex flex-col gap-y-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className="w-full text-left px-3.5 py-2.5 text-xs font-bold text-neutral-700 hover:bg-neutral-50 rounded-lg"
                  >
                    {section.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Side: Document content cards */}
          <div className="space-y-6">
            {filteredSections.length > 0 ? (
              filteredSections.map((section) => (
                <div
                  key={section.id}
                  id={section.id}
                  className={`p-6 md:p-8 rounded-3xl border transition-all duration-300 bg-white ${
                    activeSection === section.id
                      ? "border-[#3D8B7A]/30 shadow-md shadow-[#3D8B7A]/5 bg-white"
                      : "border-neutral-100 shadow-[0_4px_24px_rgba(0,0,0,0.01)]"
                  }`}
                >
                  <h2 className="text-base md:text-lg font-extrabold text-neutral-900 mb-4 flex items-center gap-x-3 pb-3 border-b border-neutral-50">
                    <span className="text-[#3D8B7A]">
                      <section.icon className="w-4 h-4 md:w-5 h-5" />
                    </span>
                    {section.title}
                  </h2>
                  <div className="pl-0 md:pl-8">
                    {section.content}
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center text-neutral-400 border border-dashed border-neutral-200 rounded-3xl bg-white">
                <p className="text-sm">No sections match your search query.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}

export default PrivacyContent
