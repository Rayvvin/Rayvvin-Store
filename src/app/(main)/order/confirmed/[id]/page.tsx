import { Metadata } from "next"
import { OrderConfirmedView } from "@modules/rayvvin/pages/OrderConfirmedView"

export const metadata: Metadata = {
  title: "Order Confirmed",
}

export default function OrderConfirmedPage({ params }: { params: { id: string } }) {
  return <OrderConfirmedView orderId={params.id} />
}
