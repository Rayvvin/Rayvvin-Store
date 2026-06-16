"use client"

import React, { useState, useMemo } from "react"
import { FaSearch, FaChevronDown, FaGavel, FaUserCheck, FaCreditCard, FaShippingFast, FaUndo, FaShieldAlt, FaTrashAlt, FaExclamationTriangle, FaEdit, FaCheckDouble } from "react-icons/fa"

const TermsContent = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeSection, setActiveSection] = useState("intro")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const sections = useMemo(() => [
    {
      id: "intro",
      title: "1. Introduction",
      icon: FaGavel,
      content: (
        <div className="space-y-4 text-neutral-600 text-sm md:text-base leading-relaxed">
          <p>
            1.1. Rayvvin Limited operates an e-commerce platform that connects
            customers with vendors selling authentic African products, including
            groceries, clothing, African prints, and other approved items.
          </p>
          <p>
            1.2. This Agreement governs your use of our platform and your rights
            and responsibilities as a registered customer.
          </p>
          <p>
            1.3. By registering, you confirm that you have read, understood, and
            agreed to these terms.
          </p>
        </div>
      )
    },
    {
      id: "account",
      title: "2. Customer Registration & Account Management",
      icon: FaUserCheck,
      content: (
        <div className="space-y-4 text-neutral-600 text-sm md:text-base leading-relaxed">
          <p>
            2.1. To shop on our platform, you must create an account by providing
            accurate personal details, including your name, contact information,
            and delivery address.
          </p>
          <p>
            2.2. You are responsible for maintaining the confidentiality of your
            account credentials and must notify us immediately of any unauthorized
            access or security breaches.
          </p>
          <p>
            2.3. You may update your account details at any time through your
            customer dashboard.
          </p>
          <p>
            2.4. We reserve the right to suspend or terminate accounts found to be
            fraudulent, misleading, or violating these terms.
          </p>
        </div>
      )
    },
    {
      id: "payment",
      title: "3. Ordering & Payment",
      icon: FaCreditCard,
      content: (
        <div className="space-y-4 text-neutral-600 text-sm md:text-base leading-relaxed">
          <p>
            3.1. Customers can browse and purchase products listed by Vendors on
            our platform.
          </p>
          <p>
            3.2. Orders must be placed using the online checkout system, and full
            payment must be made at the time of purchase unless stated otherwise.
          </p>
          <p>
            3.3. We accept multiple payment methods, including credit/debit cards,
            mobile money, and other approved options.
          </p>
          <p>
            3.4. Prices are set by Vendors and may vary. Rayvvin Limited does not
            control Vendor pricing but ensures fair market practices.
          </p>
          <p>
            3.5. Orders are subject to acceptance and availability. If a Vendor
            cannot fulfill an order, you will be notified, and a refund may be
            processed where applicable.
          </p>
        </div>
      )
    },
    {
      id: "delivery",
      title: "4. Shipping & Delivery",
      icon: FaShippingFast,
      content: (
        <div className="space-y-4 text-neutral-600 text-sm md:text-base leading-relaxed">
          <p>
            4.1. Vendors are responsible for shipping and delivering products to
            customers based on the selected delivery option.
          </p>
          <p>
            4.2. Customers may choose between:
          </p>
          <ul className="list-disc list-inside space-y-2 pl-2">
            <li>Vendor-arranged shipping (where the Vendor uses their own logistics service).</li>
            <li>Rayvvin Limited’s shipping assistance (where available, subject to applicable shipping fees).</li>
          </ul>
          <p>
            4.3. Estimated delivery times will be provided at checkout, but delays
            may occur due to unforeseen circumstances.
          </p>
          <p>
            4.4. Customers must provide an accurate shipping address. Any issues
            arising from incorrect information will be the customer’s
            responsibility.
          </p>
        </div>
      )
    },
    {
      id: "disputes",
      title: "5. Returns, Refunds & Disputes",
      icon: FaUndo,
      content: (
        <div className="space-y-4 text-neutral-600 text-sm md:text-base leading-relaxed">
          <p>
            5.1. Customers may request a return or refund in accordance with our
            Return and Refund Policy.
          </p>
          <p>
            5.2. If a product is defective, misrepresented, damaged, or incorrect,
            you must report the issue within the specified return period.
          </p>
          <p>
            5.3. Refunds will be processed after the Vendor confirms the return
            conditions are met.
          </p>
          <p>
            5.4. Disputes between Customers and Vendors will be mediated by
            Rayvvin Limited if necessary, and our decision will be final in such
            cases.
          </p>
        </div>
      )
    },
    {
      id: "responsibilities",
      title: "6. Customer Responsibilities",
      icon: FaUserCheck,
      content: (
        <div className="space-y-4 text-neutral-600 text-sm md:text-base leading-relaxed">
          <p>
            6.1. Customers must use the platform lawfully and ethically,
            refraining from fraudulent activities or abusive behavior.
          </p>
          <p>
            6.2. Customers must not attempt to bypass the platform to transact
            directly with Vendors in a manner that violates this Agreement.
          </p>
          <p>
            6.3. Any misuse of discount codes, promotions, or referral programs
            may result in account suspension.
          </p>
          <p>
            6.4. Customers must not post false reviews or defamatory content about
            Vendors or products.
          </p>
        </div>
      )
    },
    {
      id: "promotions",
      title: "7. Promotions & Loyalty Programs",
      icon: FaCheckDouble,
      content: (
        <div className="space-y-4 text-neutral-600 text-sm md:text-base leading-relaxed">
          <p>
            7.1. Rayvvin Limited may offer promotions, discounts, and loyalty
            programs from time to time.
          </p>
          <p>
            7.2. Promotional offers are subject to specific terms and may be
            modified or withdrawn at any time.
          </p>
          <p>
            7.3. Discounts and promotional codes cannot be exchanged for cash or
            combined with other offers unless stated otherwise.
          </p>
        </div>
      )
    },
    {
      id: "privacy",
      title: "8. Data Privacy & Security",
      icon: FaShieldAlt,
      content: (
        <div className="space-y-4 text-neutral-600 text-sm md:text-base leading-relaxed">
          <p>
            8.1. By registering on our platform, you consent to our collection,
            use, and processing of your personal information as outlined in our
            Privacy Policy.
          </p>
          <p>
            8.2. We implement security measures to protect customer data, but you
            acknowledge that no system is entirely secure.
          </p>
          <p>
            8.3. We do not share your personal information with Vendors except for
            order fulfillment purposes.
          </p>
        </div>
      )
    },
    {
      id: "termination",
      title: "9. Account Termination",
      icon: FaTrashAlt,
      content: (
        <div className="space-y-4 text-neutral-600 text-sm md:text-base leading-relaxed">
          <p>
            9.1. Customers may deactivate their account at any time by submitting
            a request through their account settings.
          </p>
          <p>
            9.2. We reserve the right to terminate or suspend customer accounts
            that engage in fraudulent activities, violate any terms of this
            Agreement, or misuse the platform in any way.
          </p>
          <p>
            9.3. If an account is terminated for misconduct, the customer may be
            restricted from re-registering in the future.
          </p>
        </div>
      )
    },
    {
      id: "liability",
      title: "10. Liability & Disclaimers",
      icon: FaExclamationTriangle,
      content: (
        <div className="space-y-4 text-neutral-600 text-sm md:text-base leading-relaxed">
          <p>
            10.1. Rayvvin Limited is an intermediary platform and does not
            manufacture, own, or directly sell any products. Vendors are solely
            responsible for the quality, authenticity, and safety of their
            products.
          </p>
          <p>
            10.2. We are not liable for any damages, losses, or claims arising
            from customer transactions with Vendors.
          </p>
          <p>
            10.3. Customers use the platform at their own risk, and Rayvvin
            Limited is not responsible for third-party issues such as delivery
            delays, defective products, or Vendor misrepresentation.
          </p>
        </div>
      )
    },
    {
      id: "modifications",
      title: "11. Modifications to Terms",
      icon: FaEdit,
      content: (
        <div className="space-y-4 text-neutral-600 text-sm md:text-base leading-relaxed">
          <p>
            11.1. Rayvvin Limited reserves the right to update or modify these
            Terms and Conditions at any time.
          </p>
          <p>
            11.2. Customers will be notified of significant changes via email or
            platform notifications.
          </p>
          <p>
            11.3. Continued use of the platform after such updates constitutes
            acceptance of the revised Terms.
          </p>
        </div>
      )
    },
    {
      id: "acceptance",
      title: "12. Agreement & Acceptance",
      icon: FaCheckDouble,
      content: (
        <div className="space-y-4 text-neutral-600 text-sm md:text-base leading-relaxed">
          <p>
            By registering as a Customer on our platform, you acknowledge and
            agree to be legally bound by the terms stated above.
          </p>
          <p className="font-semibold text-neutral-800">
            Signed for and on behalf of Rayvvin Limited
          </p>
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
            Terms & Conditions
          </h1>
          <p className="text-xs md:text-sm text-neutral-500 max-w-md leading-relaxed">
            Please read these terms carefully before registering and shopping on our platform. Last Updated: March 15, 2025
          </p>

          {/* Search bar */}
          <div className="w-full max-w-md relative mt-4">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
              <FaSearch className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search terms..."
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
              Agreement Sections
            </h3>
            <nav className="flex flex-col gap-y-1">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`w-full text-left px-4 py-3 text-xs font-semibold rounded-xl transition-all duration-150 flex items-center gap-x-3 ${
                    activeSection === section.id
                      ? "bg-[#3D8B7A]/10 text-[#3D8B7A]"
                      : "text-neutral-500 hover:text-neutral-800 hover:bg-neutral-50"
                  }`}
                >
                  <section.icon className={`w-3.5 h-3.5 flex-shrink-0 ${activeSection === section.id ? "text-[#3D8B7A]" : "text-neutral-400"}`} />
                  <span className="line-clamp-1">{section.title.replace(/^\d+\.\s*/, "")}</span>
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
                <FaGavel className="text-[#3D8B7A]" />
                {sections.find((s) => s.id === activeSection)?.title || "Select Section"}
              </span>
              <FaChevronDown className={`w-3 h-3 text-neutral-400 transition-transform ${mobileMenuOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileMenuOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-neutral-200 rounded-xl shadow-lg z-50 p-2 flex flex-col gap-y-1 max-h-60 overflow-y-auto">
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

export default TermsContent
