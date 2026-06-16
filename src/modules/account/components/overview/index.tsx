import { Customer, Order } from "@medusajs/medusa"
import ChevronDown from "@modules/common/icons/chevron-down"
import MapPin from "@modules/common/icons/map-pin"
import Package from "@modules/common/icons/package"
import User from "@modules/common/icons/user"
import { Avatar } from "@nextui-org/react"
import { formatAmount } from "medusa-react"
import Link from "next/link"
import { Doughnut } from "react-chartjs-2"
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js"
import UserIcon from "@modules/common/icons/user"
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import clsx from "clsx"
import Thumbnail from "@modules/products/components/thumbnail"
import { useAccount } from "@lib/context/account-context"
import X from "@modules/common/icons/x"

ChartJS.register(ArcElement, Tooltip, Legend)

type OverviewProps = {
  orders?: Order[]
  customer?: Omit<Customer, "password_hash">
}

const Overview = ({ orders, customer }: OverviewProps) => {
  const { handleLogout } = useAccount()
  const data = {
    datasets: [
      {
        data: [
          getProfileCompletion(customer),
          100 - getProfileCompletion(customer),
        ],
        backgroundColor: ["#3D8B7A", "#F4F4F4"],
        borderWidth: 0,
      },
    ],
  }

  const options = {
    cutout: "85%",
    plugins: {
      tooltip: { enabled: false },
      legend: { display: false },
    },
  }

  const completion = getProfileCompletion(customer)

  return (
    <div className="space-y-10">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-neutral-800 tracking-tight">
            Hello, {customer?.first_name}!
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Signed in as: <span className="font-semibold text-neutral-600">{customer?.email}</span>
          </p>
        </div>
      </div>

      {/* Profile Detail Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* User Card Info */}
        <div className="bg-white border border-neutral-100 rounded-2xl p-6 flex flex-col justify-between gap-y-4 shadow-[0_4px_24px_rgba(0,0,0,0.01)]">
          <div className="flex items-center gap-x-4">
            <Avatar 
              src="/rayvvin_pngs/Avatar2.png" 
              className="w-12 h-12 border border-neutral-100 bg-neutral-50 rounded-full" 
            />
            <div>
              <h3 className="text-base font-bold text-neutral-800">
                {`${customer?.first_name} ${customer?.last_name}`}
              </h3>
              <span className="text-[10px] bg-neutral-100 text-neutral-500 font-bold tracking-wider px-2 py-0.5 rounded uppercase mt-0.5 inline-block">
                Buyer Account
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {customer?.phone && (
              <span className="inline-flex items-center gap-x-1.5 text-xs font-semibold px-3 py-1.5 bg-neutral-50 text-neutral-600 border border-neutral-100 rounded-full">
                <FontAwesomeIcon icon={faPhone} className="text-[#3D8B7A] text-[10px]" />
                {customer.phone}
              </span>
            )}
            <span className="inline-flex items-center gap-x-1.5 text-xs font-semibold px-3 py-1.5 bg-neutral-50 text-neutral-600 border border-neutral-100 rounded-full max-w-full overflow-hidden text-ellipsis whitespace-nowrap">
              <FontAwesomeIcon icon={faEnvelope} className="text-[#3D8B7A] text-[10px]" />
              {customer?.email}
            </span>
          </div>
        </div>

        {/* Profile Completion Chart */}
        <div className="bg-white border border-neutral-100 rounded-2xl p-6 flex items-center justify-between shadow-[0_4px_24px_rgba(0,0,0,0.01)]">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-neutral-800">Profile Completion</h3>
            <p className="text-xs text-neutral-400">
              Keep your profile details updated.
            </p>
          </div>
          
          <div className="flex items-center gap-x-4">
            <div className="relative w-16 h-16 flex items-center justify-center">
              <Doughnut data={data} options={options} />
              <div className="absolute inset-0 flex items-center justify-center text-[#3D8B7A]">
                <UserIcon size={16} />
              </div>
            </div>
            <div>
              <span className="text-2xl font-black text-neutral-800 leading-none block">
                {completion}%
              </span>
              <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block mt-0.5">
                Completed
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
          <h3 className="text-base font-bold text-neutral-800">
            Recent Orders
          </h3>
          <Link href="/account/orders" className="text-xs font-bold text-[#3D8B7A] hover:underline">
            View all orders
          </Link>
        </div>

        <div className="space-y-4">
          {orders && orders.length > 0 ? (
            orders.slice(0, 3).map((order) => {
              const primaryItem = order.items[0]
              const extraCount = order.items.length - 1
              
              return (
                <div 
                  key={order.id}
                  className="bg-white border border-neutral-100 rounded-2xl p-5 hover:border-neutral-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.02)] transition-all duration-300 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6"
                >
                  <div className="flex items-center gap-x-4">
                    {/* Primary Image Thumbnail */}
                    <div className="relative w-16 h-20 bg-neutral-50 rounded-xl overflow-hidden border border-neutral-100 flex-shrink-0">
                      <Thumbnail
                        thumbnail={primaryItem.thumbnail}
                        images={[]}
                        size="full"
                      />
                      {extraCount > 0 && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-xs font-bold">
                          +{extraCount}
                        </div>
                      )}
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-neutral-800 max-w-xs line-clamp-1">
                        {primaryItem.title}
                      </h4>
                      <p className="text-[11px] text-neutral-400 mt-1">
                        Order #{order.display_id} • {new Date(order.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {/* Order Metadata and Status */}
                  <div className="flex flex-wrap items-center justify-between md:justify-end gap-x-8 gap-y-4 border-t md:border-t-0 border-neutral-50 pt-4 md:pt-0">
                    <div className="text-left md:text-right">
                      <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block">
                        Total Amount
                      </span>
                      <span className="text-sm font-extrabold text-neutral-800 block mt-0.5">
                        {formatAmount({
                          amount: order.total,
                          region: order.region,
                          includeTaxes: false,
                        })}
                      </span>
                    </div>

                    <div className="text-left md:text-right">
                      <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block mb-1">
                        Status
                      </span>
                      <span
                        className={clsx(
                          "inline-flex text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider border",
                          {
                            "bg-emerald-50 text-emerald-700 border-emerald-100":
                              order.fulfillment_status === "fulfilled",
                            "bg-amber-50 text-amber-700 border-amber-100":
                              order.fulfillment_status === "not_fulfilled" || order.fulfillment_status === "partially_fulfilled",
                          }
                        )}
                      >
                        {order.fulfillment_status.replace("_", " ")}
                      </span>
                    </div>

                    <Link 
                      href={`/order/details/${order.id}`}
                      className="w-8 h-8 rounded-full border border-neutral-100 flex items-center justify-center text-neutral-400 hover:text-[#3D8B7A] hover:border-[#3D8B7A] transition-colors"
                    >
                      <ChevronDown className="-rotate-90" />
                    </Link>
                  </div>
                </div>
              )
            })
          ) : (
            <div className="bg-neutral-50 rounded-2xl py-12 px-6 text-center text-neutral-500 border border-neutral-100 flex flex-col items-center gap-y-2">
              <Package size={28} className="text-neutral-300" />
              <p className="text-xs font-semibold">No recent orders</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const getProfileCompletion = (customer?: Omit<Customer, "password_hash">) => {
  let count = 0
  if (!customer) return 0
  if (customer.email) count++
  if (customer.first_name && customer.last_name) count++
  if (customer.phone) count++
  if (customer.billing_address) count++
  return (count / 4) * 100
}

export default Overview
