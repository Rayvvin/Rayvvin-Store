import OrderOverview from "../components/order-overview-new"

const OrdersTemplate = () => {
  return (
    <div className="w-full px-4 md:px-6">
      <div className="mb-8 flex flex-col gap-y-2 pb-5 border-b border-neutral-100">
        <h1 className="text-xl md:text-2xl font-black text-neutral-800 tracking-tight">Order History</h1>
        <p className="text-xs md:text-sm text-neutral-500 leading-relaxed max-w-2xl">
          View your previous orders and their status. You can also create
          returns or exchanges for your orders if needed.
        </p>
      </div>
      <div>
        <OrderOverview />
      </div>
    </div>
  )
}

export default OrdersTemplate
