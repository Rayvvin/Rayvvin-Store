import { OrderConfirmedView } from "@modules/rayvvin/pages/OrderConfirmedView"

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
  return <OrderConfirmedView orderId={params.id} />
}
