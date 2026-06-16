import { useAccount } from "@lib/context/account-context"
import ChevronDown from "@modules/common/icons/chevron-down"
import MapPin from "@modules/common/icons/map-pin"
import Package from "@modules/common/icons/package"
import User from "@modules/common/icons/user"
import clsx from "clsx"
import Link from "next/link"
import { usePathname } from "next/navigation"

const AccountNav = () => {
  const route = usePathname()
  const { handleLogout } = useAccount()

  return (
    <div className="px-4">
      {/* Mobile nav indicator */}
      <div className="small:hidden">
        {route !== "/account" && (
          <Link
            href="/account"
            className="flex items-center gap-x-2 text-sm font-semibold text-[#3D8B7A] py-2"
          >
            <ChevronDown className="transform rotate-90" />
            <span>Back to Dashboard</span>
          </Link>
        )}
      </div>

      {/* Desktop Dashboard sidebar list */}
      <div className="hidden small:block">
        <div className="space-y-6">
          <div className="px-4">
            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">
              Settings
            </h3>
          </div>
          
          <div className="text-sm">
            <ul className="flex flex-col gap-y-1.5 w-full">
              <li className="w-full">
                <AccountNavLink href="/account" route={route!}>
                  <User size={18} color={route === "/account" ? "#3D8B7A" : "#737373"} />
                  Overview
                </AccountNavLink>
              </li>
              <li className="w-full">
                <AccountNavLink href="/account/profile" route={route!}>
                  <User size={18} color={route === "/account/profile" ? "#3D8B7A" : "#737373"} />
                  My Profile
                </AccountNavLink>
              </li>
              <li className="w-full">
                <AccountNavLink href="/account/addresses" route={route!}>
                  <MapPin size={18} color={route === "/account/addresses" ? "#3D8B7A" : "#737373"} />
                  Address Book
                </AccountNavLink>
              </li>
              <li className="w-full">
                <AccountNavLink href="/account/orders" route={route!}>
                  <Package size={18} color={route === "/account/orders" ? "#3D8B7A" : "#737373"} />
                  My Orders
                </AccountNavLink>
              </li>
              <li className="w-full pt-4 border-t border-neutral-50">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full px-4 py-3 rounded-xl inline-flex items-center whitespace-nowrap gap-x-3 text-sm font-semibold text-neutral-400 hover:text-rose-500 hover:bg-rose-50/50 transition-colors text-left"
                >
                  <span className="text-sm font-semibold">Log out</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

type AccountNavLinkProps = {
  href: string
  route: string
  children: React.ReactNode
}

const AccountNavLink = ({ href, route, children }: AccountNavLinkProps) => {
  const active = route === href
  return (
    <Link
      href={href}
      className={clsx(
        "px-4 py-3 rounded-xl w-full inline-flex items-center whitespace-nowrap gap-x-3 text-sm font-semibold transition-all duration-250",
        {
          "text-[#3D8B7A] bg-[#3D8B7A]/8": active,
          "text-neutral-500 hover:text-neutral-800 hover:bg-neutral-50": !active,
        }
      )}
    >
      {children}
    </Link>
  )
}

export default AccountNav
